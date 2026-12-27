//! Count the spots of a solved Preflop Lab game.
//!
//! Throwaway research code for the map "the preflop trainer" (ticket "Count
//! the spots of a real solved game"). It lives on a branch that is never
//! merged. Run from the repository root:
//!
//!   cargo run --release -p solver --example spot_count -- \
//!       --config research/preflop-trainer/spot-count/coinpoker-nl50-6max-100bb.json \
//!       --save /somewhere/outside/the/repo/game.gtop \
//!       --out research/preflop-trainer/spot-count/out/coinpoker-nl50
//!
//! and, to count a game that is already solved and saved:
//!
//!   cargo run --release -p solver --example spot_count -- --load game.gtop --out DIR
//!
//! It builds the game as the server does (`pf_build`), solves it on the
//! processor with the server's own loop (`try_iterate`, the app's check plan,
//! gaps measured as the app reports them) and then walks every decision
//! point of the tree. What it counts, and by which of the app's rules:
//!
//! - how far a spot can be trusted: `lineStatus` in web/js/preflop_reach.js
//!   (a step the range takes under 1 time in 1,000, or a line under 1 hand
//!   in 1,000,000, is not solved; under 1 in 10,000 is rough);
//! - the kind of situation: `contexts` in web/js/hand_leaks.js;
//! - close decisions: `close_call` as `deal_decision` uses it
//!   (crates/solver/src/preflop/deal.rs).
//!
//! Those three are private to the page or the crate, so they are written out
//! again here. `--dump-views` writes sampled spots as the server's own node
//! view, and research/preflop-trainer/spot-count/check_against_page.mjs runs
//! the page's real functions over them.

use std::collections::hash_map::DefaultHasher;
use std::collections::HashSet;
use std::fmt::Write as _;
use std::hash::{Hash, Hasher};
use std::io::Write as _;
use std::sync::Arc;
use std::time::Instant;

use solver::check_plan::CheckPlan;
use solver::preflop::{
    equity::{class_label, class_prob, EquityTable, NUM_CLASSES},
    estimate_tree, PreflopConfig, PreflopSolver,
};

/// `KIND_ACTION` in preflop/mod.rs (private there).
const KIND_ACTION: u8 = 0;

// web/js/preflop_reach.js
const RARE_STEP: f64 = 1e-3;
const SELDOM_LINE: f64 = 1e-4;
const UNSOLVED_LINE: f64 = 1e-6;

// crates/solver/src/preflop/deal.rs
const CLOSE_BB: f64 = 0.15;
const CLOSE_POT: f64 = 0.05;
const RARE: f32 = 1e-3;

/// A hand is "brought" to a spot with more than a trace of its combos (over
/// 1 in 1,000), or with at least one of the floors after it: 1%, 5% (the
/// share from which the app calls an action played), 25%, half.
const TRACE: f32 = 1e-3;
const PLAYED: f32 = 0.05;
const FLOORS: [f32; 4] = [0.01, PLAYED, 0.25, 0.5];
/// What proving one hand in one spot costs, from the map's ticket "Which
/// learning methods fit the preflop trainer": about five spaced right
/// answers at 10 seconds each (139 hours for 10,000 pairs).
const SECONDS_PER_PAIR: f64 = 50.0;
/// A wrong answer that gives up less than this is a small mistake to the
/// app, one that gives up more a big one (`gradeOf` in web/js/practice_deck.js).
const BIG_BB: f64 = 1.0;
/// An action the solve takes this often with the very cards is no mistake
/// (`MIXED` in web/js/hand_check.js): with two such actions a hand has more
/// than one right answer in the spot.
const MIXED: f32 = 0.05;
/// A loss under this many bb counts as nothing (`NOISE_BB` in web/js/hand_check.js).
const NOISE_BB: f64 = 0.05;

const LEVELS: [&str; 3] = ["trusted", "rough", "not solved"];
/// `tag.pre` of `contexts`, and My Hands' words for it.
const KINDS: [(&str, &str); 7] = [
    ("first", "folded to you"),
    ("limpers", "behind limpers"),
    ("open", "against an open"),
    ("limped", "you limped and were raised"),
    ("threebet", "your open was 3-bet"),
    ("cold", "against an open and a 3-bet"),
    ("fourbet", "facing a 4-bet or more"),
];

struct Args {
    config: Option<String>,
    load: Option<String>,
    save: Option<String>,
    out: Option<String>,
    iterations: u32,
    target_gap: f64,
    checkpoint: u32,
    estimate: bool,
    values: String,
    dump_views: Option<String>,
    dump_every: usize,
    /// Sampled trusted and rough spots as PRACTICE's decision, hand by hand.
    dump_grades: Option<String>,
    /// Every trusted spot, hand by hand, with the keys that say which spots
    /// differ only by the other seats' calls and folds.
    dump_spots: Option<String>,
    all_spots: bool,
    /// With `--load`: go on solving up to `--iterations` before counting.
    resume: bool,
    /// Print one spot hand by hand (action indices, comma separated; "root" for the first decision) and stop.
    show: Option<String>,
}

fn args() -> Args {
    let mut a = Args {
        config: None,
        load: None,
        save: None,
        out: None,
        // what the Preflop Lab's SOLVE asks for (web/js/preflop_lab.js)
        iterations: 3000,
        target_gap: 0.005,
        checkpoint: 250,
        estimate: false,
        values: "reached".into(),
        dump_views: None,
        dump_every: 0,
        dump_grades: None,
        dump_spots: None,
        all_spots: false,
        resume: false,
        show: None,
    };
    let mut it = std::env::args().skip(1);
    while let Some(flag) = it.next() {
        let mut value = || it.next().unwrap_or_else(|| panic!("{flag} needs a value"));
        match flag.as_str() {
            "--config" => a.config = Some(value()),
            "--load" => a.load = Some(value()),
            "--save" => a.save = Some(value()),
            "--out" => a.out = Some(value()),
            "--iterations" => a.iterations = value().parse().expect("--iterations N"),
            "--target-gap" => a.target_gap = value().parse().expect("--target-gap bb"),
            "--checkpoint" => a.checkpoint = value().parse().expect("--checkpoint N"),
            "--values" => a.values = value(),
            "--dump-views" => a.dump_views = Some(value()),
            "--dump-every" => a.dump_every = value().parse().expect("--dump-every N"),
            "--dump-grades" => a.dump_grades = Some(value()),
            "--dump-spots" => a.dump_spots = Some(value()),
            "--estimate" => a.estimate = true,
            "--all-spots" => a.all_spots = true,
            "--resume" => a.resume = true,
            "--show" => a.show = Some(value()),
            other => panic!("unknown argument {other}"),
        }
    }
    a
}

fn read_config(path: &str) -> PreflopConfig {
    let text = std::fs::read_to_string(path).unwrap_or_else(|e| panic!("{path}: {e}"));
    let value: serde_json::Value = serde_json::from_str(&text).expect("config is not JSON");
    // make_config.mjs writes {scenario, config}; a bare config is taken too
    let cfg = value.get("config").cloned().unwrap_or(value);
    serde_json::from_value(cfg).expect("not a preflop game config")
}

struct Check {
    iteration: u32,
    seconds: f64,
    gap_total: f64,
    gaps: Vec<f64>,
    evs: Vec<f64>,
}

/// The server's solve on the processor (`pf_solve` without a card): one round
/// after another, accuracy measured when the app's plan says so, ended by the
/// target or the round limit and left priced as a finished solve is.
fn solve(s: &mut PreflopSolver, a: &Args, log: &mut Vec<Check>) -> f64 {
    let started = Instant::now();
    let max = a.iterations.max(1);
    let mut plan = CheckPlan::preflop(s.iteration, a.target_gap, true);
    let measure = |s: &mut PreflopSolver, log: &mut Vec<Check>, plan: &mut CheckPlan| {
        s.leaf_measure_begin();
        let (gaps, evs) = s.gaps_and_evs();
        s.leaf_measure_end();
        let total: f64 = gaps.iter().sum();
        plan.measured(s.iteration, total);
        println!(
            "check  round {:>5}  {:>8.0} s  gap {:.5} bb  per seat {:?}",
            s.iteration,
            started.elapsed().as_secs_f64(),
            total,
            gaps.iter()
                .map(|g| (g * 1e4).round() / 1e4)
                .collect::<Vec<_>>()
        );
        std::io::stdout().flush().ok();
        log.push(Check {
            iteration: s.iteration,
            seconds: started.elapsed().as_secs_f64(),
            gap_total: total,
            gaps,
            evs,
        });
        total
    };
    if s.iteration >= max {
        measure(s, log, &mut plan);
    }
    while s.iteration < max {
        let t = Instant::now();
        s.iterate();
        let done = s.iteration;
        if done <= 5 || done.is_multiple_of(25) {
            println!(
                "round {:>5}  {:>8.0} s  ({:.2} s this round)",
                done,
                started.elapsed().as_secs_f64(),
                t.elapsed().as_secs_f64()
            );
            std::io::stdout().flush().ok();
        }
        if plan.due(done) || done >= max {
            let total = measure(s, log, &mut plan);
            if total < a.target_gap || done >= max {
                break;
            }
        }
        if let Some(path) = &a.save {
            if a.checkpoint > 0 && done.is_multiple_of(a.checkpoint) {
                s.save_game(path).expect("checkpoint");
                println!("saved round {done} to {path}");
            }
        }
    }
    s.leaf_settle(false);
    if let Some(path) = &a.save {
        s.save_game(path).expect("save");
        println!("saved round {} to {path}", s.iteration);
    }
    started.elapsed().as_secs_f64()
}

#[derive(Clone, Copy)]
struct Step {
    seat: u8,
    /// b'f' fold, b'x' check, b'c' call, b'r' raise, b'j' all-in raise
    kind: u8,
    /// How often the range arriving at that decision took the step.
    freq: f32,
}

struct Spot {
    node: u32,
    /// The spot one step up the line and the action taken there.
    parent: u32,
    act: u8,
    seat: u8,
    kind: u8,
    level: u8,
    chance: f64,
    /// The least likely step of the line (1 at the first decision).
    rarest: f32,
    raises: u8,
    /// Seat of the last raise the seat faces (255: none).
    vs: u8,
    n_actions: u8,
    pot: f32,
    /// Hands brought with more than a trace of their combos, and with each
    /// of `FLOORS`.
    hands: [u8; 5],
    /// Of the hands brought (trace): two or more actions at 5%+ (more than
    /// one right answer), and one right answer that is a fold.
    mixed: u8,
    folds: u8,
    /// Close decisions among the hands brought with a trace and with 5%
    /// (-1: values not worked out for this spot).
    close: [i16; 2],
    /// Of the hands brought (trace), as PRACTICE would grade the answers:
    /// hands with one right answer, with two or more, and with every answer right.
    right: [i16; 3],
    /// The hands with one right answer by what the cheapest wrong answer
    /// gives up: under 0.15 bb, under 0.5, under 1, 1 bb or more, and those
    /// whose wrong answers have no price.
    cheap: [i16; 5],
    /// The solve never put a strategy here (the averages are all equal).
    blank: bool,
    /// The line with every raise size taken as one, with the other seats'
    /// calls and folds left out, and with both.
    sig_size: u64,
    sig_callers: u64,
    sig_family: u64,
}

fn h64<T: Hash>(t: &T) -> u64 {
    let mut h = DefaultHasher::new();
    t.hash(&mut h);
    h.finish()
}

fn step_kind(kind: &str) -> u8 {
    match kind {
        "fold" => b'f',
        "check" => b'x',
        "call" => b'c',
        "raise" => b'r',
        "jam" => b'j',
        other => panic!("unknown action kind {other}"),
    }
}

fn is_raise(kind: u8) -> bool {
    kind == b'r' || kind == b'j'
}

/// `contexts` of web/js/hand_leaks.js for the decision at the end of
/// `steps`: (kind, raises so far, seat of the last raise).
fn context(steps: &[Step], hero: u8) -> (u8, u8, u8) {
    let (mut level, mut raiser, mut limpers) = (0u8, 255u8, 0u32);
    let (mut called, mut raised) = (false, false);
    for s in steps {
        let raise = is_raise(s.kind);
        if s.seat == hero {
            if raise {
                raised = true;
            } else if s.kind == b'c' || s.kind == b'x' {
                called = true;
            }
        }
        if raise {
            level += 1;
            raiser = s.seat;
        } else if s.kind == b'c' && level == 0 {
            limpers += 1;
        }
    }
    let kind = match level {
        0 => {
            if limpers > 0 {
                1
            } else {
                0
            }
        }
        1 => {
            if called {
                3
            } else {
                2
            }
        }
        2 => {
            if raised {
                4
            } else {
                5
            }
        }
        _ => 6,
    };
    (kind, level, raiser)
}

/// `level` of web/js/preflop_reach.js: 0 trusted, 1 rough, 2 not solved.
fn trust(steps: &[Step], chance: f64) -> u8 {
    if steps.is_empty() {
        return 0;
    }
    if steps.iter().any(|s| (s.freq as f64) < RARE_STEP) || chance < UNSOLVED_LINE {
        2
    } else if chance < SELDOM_LINE {
        1
    } else {
        0
    }
}

struct Walk<'a> {
    s: &'a PreflopSolver,
    spots: Vec<Spot>,
    steps: Vec<Step>,
    reaches: Vec<Vec<f32>>,
}

/// `action_freqs` of preflop/mod.rs: how often the arriving range takes each action.
fn action_freqs(sigma: &[f32], reach: &[f32], na: usize) -> Vec<f32> {
    let mut tot = 0f64;
    let mut freqs = vec![0f64; na];
    for h in 0..NUM_CLASSES {
        let w = reach[h] as f64;
        tot += w;
        for (a, f) in freqs.iter_mut().enumerate() {
            *f += w * sigma[a * NUM_CLASSES + h] as f64;
        }
    }
    freqs
        .iter()
        .map(|f| if tot > 1e-12 { (f / tot) as f32 } else { 0.0 })
        .collect()
}

/// `branch_probability` of `node_view`.
fn chance_of(reaches: &[Vec<f32>]) -> f64 {
    reaches
        .iter()
        .map(|r| r.iter().map(|&w| w as f64).sum::<f64>())
        .product()
}

/// The share of each class's combos still in the range (`reach` of `node_view`).
fn held(reach: &[f32]) -> Vec<f32> {
    (0..NUM_CLASSES)
        .map(|h| (reach[h] / class_prob(h)).min(1.0))
        .collect()
}

impl Walk<'_> {
    fn visit(&mut self, node: usize, parent: u32, act: u8) {
        let s = self.s;
        let nd = &s.nodes[node];
        if nd.kind != KIND_ACTION {
            return;
        }
        let actor = nd.actor as usize;
        let na = nd.actions.len();
        let sigma = s.average_strategy(node);
        let freqs = action_freqs(&sigma, &self.reaches[actor], na);
        let chance = chance_of(&self.reaches);
        let (kind, raises, vs) = context(&self.steps, nd.actor);
        let share = held(&self.reaches[actor]);
        let fold = nd.actions.iter().position(|x| x.kind == "fold");
        let (mut hands, mut mixed, mut folds) = ([0u8; 5], 0u8, 0u8);
        for h in 0..NUM_CLASSES {
            if share[h] > TRACE {
                hands[0] += 1;
                let taken = (0..na)
                    .filter(|a| sigma[a * NUM_CLASSES + h] >= MIXED)
                    .count();
                let most = (0..na)
                    .max_by(|&x, &y| {
                        sigma[x * NUM_CLASSES + h].total_cmp(&sigma[y * NUM_CLASSES + h])
                    })
                    .unwrap();
                if taken >= 2 {
                    mixed += 1;
                } else if fold == Some(most) {
                    folds += 1;
                }
            }
            for (i, floor) in FLOORS.iter().enumerate() {
                if share[h] >= *floor {
                    hands[i + 1] += 1;
                }
            }
        }
        let even = 1.0 / na as f32;
        let hero = nd.actor;
        let merged = |k: u8| if k == b'j' { b'r' } else { k };
        let sig_size: Vec<(u8, u8)> = self
            .steps
            .iter()
            .map(|x| (x.seat, merged(x.kind)))
            .collect();
        let sig_callers: Vec<(u8, u8)> = self
            .steps
            .iter()
            .filter(|x| is_raise(x.kind) || x.seat == hero)
            .map(|x| (x.seat, x.kind))
            .collect();
        let sig_family: Vec<(u8, u8)> = sig_callers.iter().map(|&(p, k)| (p, merged(k))).collect();
        let me = self.spots.len() as u32;
        self.spots.push(Spot {
            node: node as u32,
            parent,
            act,
            seat: hero,
            kind,
            level: trust(&self.steps, chance),
            chance,
            rarest: self.steps.iter().map(|x| x.freq).fold(1.0, f32::min),
            raises,
            vs,
            n_actions: na as u8,
            pot: nd.pot as f32,
            hands,
            mixed,
            folds,
            close: [-1, -1],
            right: [-1, -1, -1],
            cheap: [-1; 5],
            blank: na > 1 && sigma.iter().all(|v| *v == even),
            sig_size: h64(&(hero, sig_size)),
            sig_callers: h64(&(hero, sig_callers)),
            sig_family: h64(&(hero, sig_family)),
        });
        for a in 0..na {
            let before = self.reaches[actor].clone();
            for h in 0..NUM_CLASSES {
                self.reaches[actor][h] *= sigma[a * NUM_CLASSES + h];
            }
            self.steps.push(Step {
                seat: hero,
                kind: step_kind(&nd.actions[a].kind),
                freq: freqs[a],
            });
            self.visit(s.child(node, a), me, a as u8);
            self.steps.pop();
            self.reaches[actor] = before;
        }
    }
}

fn path_of(spots: &[Spot], i: usize) -> Vec<usize> {
    let mut path = Vec::new();
    let mut at = i;
    while spots[at].parent != u32::MAX {
        path.push(spots[at].act as usize);
        at = spots[at].parent as usize;
    }
    path.reverse();
    path
}

/// The line in words: "UTG fold, HJ raise 2, CO call 2".
fn line_of(s: &PreflopSolver, path: &[usize]) -> String {
    let mut node = 0usize;
    let mut out = Vec::new();
    for &a in path {
        let nd = &s.nodes[node];
        let act = &nd.actions[a];
        let pos = &s.cfg.positions[nd.actor as usize];
        out.push(match act.kind.as_str() {
            "fold" | "check" => format!("{pos} {}", act.kind),
            _ => format!("{pos} {} {}", act.kind, act.to),
        });
        node = s.child(node, a);
    }
    out.join(", ")
}

/// A number as the page reads it: the server writes an f32 with the fewest
/// digits that give it back, and the page reads those digits as a double.
fn js(v: f32) -> f64 {
    v.to_string().parse().unwrap()
}

/// How many answers PRACTICE would grade as right for hand `h` at a spot
/// (`graded` and `gradeOf` in web/js/practice_deck.js, `mixOf`, `inTheMix`,
/// `lossOf` and `counted` in web/js/hand_check.js, for a decision before the
/// flop). `cheapest` takes the least a wrong answer with a price gives up.
fn right_answers(
    nd: &solver::preflop::PNode,
    sigma: &[f32],
    freqs: &[f32],
    evs: &[Option<f32>],
    held: f32,
    h: usize,
    cheapest: &mut f64,
) -> usize {
    let na = nd.actions.len();
    // the solve's mix counts only for cards it brings here (`mixOf`)
    let mixes = js(held) >= 0.005;
    let in_mix = |a: usize| mixes && js(sigma[a * NUM_CLASSES + h]) >= js(MIXED);
    let solved = |a: usize| js(freqs[a]) >= RARE_STEP;
    let ev = |a: usize| evs[a * NUM_CLASSES + h].map(js);
    (0..na)
        .filter(|&a| {
            // `off`: nothing behind it is solved, so it has no price
            if nd.actions[a].kind != "fold" && !solved(a) && !in_mix(a) {
                return false;
            }
            let Some(mine) = ev(a) else {
                return true; // no value: the page counts no loss
            };
            // `lossOf`: against the best action the range takes, or this one
            let mut best = mine;
            for b in 0..na {
                if let Some(v) = ev(b) {
                    if b == a || solved(b) {
                        best = best.max(v);
                    }
                }
            }
            let loss = (best - mine).max(0.0);
            let fine = in_mix(a) || loss < NOISE_BB;
            if !fine {
                *cheapest = cheapest.min(loss);
            }
            fine
        })
        .count()
}

/// Close decisions at a spot, as `deal_decision` picks close hands, among the
/// hands brought with a trace and with 5% of their combos; and how many of
/// the hands brought (trace) have one right answer, two or more, or nothing
/// but right answers, as PRACTICE grades an answer before the flop (`graded`
/// and `gradeOf` in web/js/practice_deck.js): right when the solve takes it
/// with those cards 5% of the time or more, or when it gives up under
/// 0.05 bb against the best action the range takes 1 time in 1,000 or more.
/// An action the range hardly takes has no price and is never right, a fold
/// always has one.
fn graded_hands(
    s: &PreflopSolver,
    path: &[usize],
) -> Result<([i16; 2], [i16; 3], [i16; 5]), String> {
    let (at, reaches) = s.walk(path)?;
    let nd = &s.nodes[at];
    let na = nd.actions.len();
    let actor = nd.actor as usize;
    let sigma = s.average_strategy(at);
    let freqs = action_freqs(&sigma, &reaches[actor], na);
    let evs = s.action_values(path)?;
    let gap = CLOSE_BB.max(CLOSE_POT * nd.pot);
    let share = held(&reaches[actor]);
    let (mut close, mut right, mut cheap) = ([0i16; 2], [0i16; 3], [0i16; 5]);
    for h in 0..NUM_CLASSES {
        if share[h] <= TRACE {
            continue;
        }
        // `close_call` of crates/solver/src/deal.rs
        let mut worth: Vec<f64> = (0..na)
            .filter(|&a| freqs[a] >= RARE)
            .filter_map(|a| evs[a * NUM_CLASSES + h].map(f64::from))
            .collect();
        worth.sort_by(|a, b| b.total_cmp(a));
        if worth.len() > 1 && worth[0] - worth[1] <= gap {
            close[0] += 1;
            if share[h] >= PLAYED {
                close[1] += 1;
            }
        }
        // the least a wrong answer with a price gives up
        let mut cheapest = f64::INFINITY;
        // the answers PRACTICE would call right
        let ok = right_answers(nd, &sigma, &freqs, &evs, share[h], h, &mut cheapest);
        if ok >= 2 {
            right[1] += 1;
            if ok == na {
                right[2] += 1;
            }
        } else if ok == 1 {
            right[0] += 1;
            let bucket = if cheapest < CLOSE_BB {
                0
            } else if cheapest < 0.5 {
                1
            } else if cheapest < BIG_BB {
                2
            } else if cheapest.is_finite() {
                3
            } else {
                4
            };
            cheap[bucket] += 1;
        }
    }
    Ok((close, right, cheap))
}

/// A spot as the server hands a decision to PRACTICE (`preflop` in
/// crates/server/src/practice.rs), for every hand brought there, with this
/// file's count of right answers beside it.
fn grade_rows(s: &PreflopSolver, path: &[usize]) -> serde_json::Value {
    let (at, reaches) = s.walk(path).expect("path");
    let nd = &s.nodes[at];
    let na = nd.actions.len();
    let actor = nd.actor as usize;
    let sigma = s.average_strategy(at);
    let freqs = action_freqs(&sigma, &reaches[actor], na);
    let evs = s.action_values(path).expect("values");
    let share = held(&reaches[actor]);
    let hands: Vec<serde_json::Value> = (0..NUM_CLASSES)
        .filter(|&h| share[h] > TRACE)
        .map(|h| {
            let mut cheapest = f64::INFINITY;
            serde_json::json!({
                "hand": class_label(h),
                "held": share[h],
                "mine": (0..na).map(|a| sigma[a * NUM_CLASSES + h]).collect::<Vec<_>>(),
                "evs": (0..na).map(|a| evs[a * NUM_CLASSES + h]).collect::<Vec<_>>(),
                "right": right_answers(nd, &sigma, &freqs, &evs, share[h], h, &mut cheapest),
            })
        })
        .collect();
    serde_json::json!({
        "path": path,
        "street": "pre",
        "pot": nd.pot,
        "actions": nd.actions.iter().map(|x| serde_json::json!({"label": x.label, "kind": x.kind, "to": x.to})).collect::<Vec<_>>(),
        "freqs": freqs,
        "hands": hands,
    })
}

/// One spot, hand by hand: how much of the hand arrives, what the solve does
/// with it, what each action is worth and whether the app calls it close.
fn show(s: &PreflopSolver, path: &[usize]) {
    let (at, reaches) = s.walk(path).expect("path");
    let nd = &s.nodes[at];
    let na = nd.actions.len();
    let actor = nd.actor as usize;
    let sigma = s.average_strategy(at);
    let freqs = action_freqs(&sigma, &reaches[actor], na);
    let evs = s.action_values(path).expect("values");
    let gap = CLOSE_BB.max(CLOSE_POT * nd.pot);
    let share = held(&reaches[actor]);
    println!(
        "{} to act after: {}",
        s.cfg.positions[actor],
        line_of(s, path)
    );
    println!(
        "pot {} bb, once in {:.0} hands, close within {gap:.3} bb",
        nd.pot,
        1.0 / chance_of(&reaches)
    );
    for (a, act) in nd.actions.iter().enumerate() {
        println!(
            "  action {a}: {} {} (the range takes it {:.2}%)",
            act.kind,
            act.to,
            100.0 * freqs[a]
        );
    }
    println!("hand   arrives   does (%)                 worth (bb)               best-second");
    for h in 0..NUM_CLASSES {
        let does: Vec<String> = (0..na)
            .map(|a| format!("{:5.1}", 100.0 * sigma[a * NUM_CLASSES + h]))
            .collect();
        let worth: Vec<String> = (0..na)
            .map(|a| evs[a * NUM_CLASSES + h].map_or("    -".into(), |v| format!("{v:7.3}")))
            .collect();
        let mut solved: Vec<f64> = (0..na)
            .filter(|&a| freqs[a] >= RARE)
            .filter_map(|a| evs[a * NUM_CLASSES + h].map(f64::from))
            .collect();
        solved.sort_by(|a, b| b.total_cmp(a));
        let diff = if solved.len() > 1 {
            solved[0] - solved[1]
        } else {
            f64::NAN
        };
        println!(
            "{:<5} {:7.3}   {}   {}   {:6.3}{}",
            class_label(h),
            share[h],
            does.join(" "),
            worth.join(" "),
            diff,
            if diff <= gap { "  close" } else { "" }
        );
    }
}

/// The numbers of this file against the server's own node view.
fn check_views(s: &PreflopSolver, spots: &[Spot], picks: &[usize]) -> f64 {
    let mut worst = 0f64;
    for &i in picks {
        let sp = &spots[i];
        let path = path_of(spots, i);
        let view = s.node_view(&path).expect("node view");
        assert_eq!(view.kind, "action");
        assert_eq!(view.actor, Some(sp.seat as usize));
        let rel = (view.branch_probability - sp.chance).abs() / view.branch_probability.max(1e-300);
        worst = worst.max(rel);
        assert!(
            rel < 1e-9,
            "chance differs at {path:?}: {} vs {}",
            view.branch_probability,
            sp.chance
        );
        // the level as the page works it out from the view
        let steps: Vec<Step> = view
            .history
            .iter()
            .filter_map(|h| h.chosen.map(|c| (h, c)))
            .map(|(h, c)| Step {
                seat: s
                    .cfg
                    .positions
                    .iter()
                    .position(|p| *p == h.actor_pos)
                    .unwrap() as u8,
                kind: step_kind(&h.actions[c].kind),
                freq: h.actions[c].freq,
            })
            .collect();
        assert_eq!(
            trust(&steps, view.branch_probability),
            sp.level,
            "level differs at {path:?}"
        );
        assert_eq!(
            context(&steps, sp.seat).0,
            sp.kind,
            "kind differs at {path:?}"
        );
        let rarest = steps.iter().map(|x| x.freq).fold(1.0, f32::min);
        assert_eq!(rarest, sp.rarest, "step frequencies differ at {path:?}");
        let reach = view.reach.expect("reach");
        let n = (0..NUM_CLASSES).filter(|&h| reach[h] > TRACE).count() as u8;
        assert_eq!(n, sp.hands[0], "hands differ at {path:?}");
    }
    worst
}

fn pct(part: f64, whole: f64) -> String {
    if whole <= 0.0 {
        return "-".into();
    }
    let p = 100.0 * part / whole;
    if p >= 1.0 || p == 0.0 {
        format!("{p:.1}%")
    } else {
        format!("{p:.3}%")
    }
}

/// Hours to prove so many pairs, at `SECONDS_PER_PAIR`.
fn hours(pairs: u64) -> String {
    num((pairs as f64 * SECONDS_PER_PAIR / 3600.0).round() as u64)
}

fn num(n: u64) -> String {
    let s = n.to_string();
    let mut out = String::new();
    for (i, c) in s.chars().enumerate() {
        if i > 0 && (s.len() - i).is_multiple_of(3) {
            out.push(',');
        }
        out.push(c);
    }
    out
}

fn per_thousand(x: f64) -> String {
    let v = x * 1000.0;
    if v == 0.0 {
        return "0".into();
    }
    if v >= 100.0 {
        num(v.round() as u64)
    } else if v >= 10.0 {
        format!("{v:.1}")
    } else if v >= 1.0 {
        format!("{v:.2}")
    } else if v >= 0.01 {
        format!("{v:.3}")
    } else {
        format!("{v:.1e}")
    }
}

fn distinct(spots: &[&Spot], key: impl Fn(&Spot) -> u64) -> u64 {
    spots.iter().map(|s| key(s)).collect::<HashSet<_>>().len() as u64
}

fn main() {
    let a = args();
    let eq = Arc::new(EquityTable::standard());
    let mut log: Vec<Check> = Vec::new();
    let mut solve_seconds = 0f64;
    let mut s = if let Some(path) = &a.load {
        let t = Instant::now();
        let s = PreflopSolver::load_game(path, eq).expect("load");
        println!(
            "loaded {path}: round {}, {:.0} MB on disk, {:.1} s to load",
            s.iteration,
            std::fs::metadata(path).map_or(0.0, |m| m.len() as f64 / 1e6),
            t.elapsed().as_secs_f64()
        );
        s
    } else {
        let cfg = read_config(a.config.as_deref().expect("--config FILE or --load FILE"));
        let est = estimate_tree(&cfg).expect("estimate");
        println!(
            "tree: {} nodes, {} decision points, arenas {:.0} MB{}",
            num(est.nodes),
            num(est.action_nodes),
            est.arena_len as f64 * 8.0 / 1e6,
            if est.truncated {
                " (TRUNCATED: over this machine's limit)"
            } else {
                ""
            }
        );
        if a.estimate {
            return;
        }
        let t = Instant::now();
        let mut s = PreflopSolver::new(cfg, eq).expect("build");
        // what a fresh build of the app uses (`PfBuildOptions::model`)
        s.set_multiway_equity_model("coupled_deck_v1")
            .expect("multiway model");
        println!(
            "built in {:.1} s, model {}",
            t.elapsed().as_secs_f64(),
            s.multiway_equity_model()
        );
        s
    };
    if !s.realization_note.is_empty() {
        println!("NOTE: {}", s.realization_note);
    }
    if a.load.is_none() || a.resume {
        solve_seconds = solve(&mut s, &a, &mut log);
    } else {
        // a loaded game: its accuracy as the app would show it
        s.leaf_measure_begin();
        let (gaps, evs) = s.gaps_and_evs();
        s.leaf_measure_end();
        let total: f64 = gaps.iter().sum();
        println!("gap {total:.5} bb at round {}", s.iteration);
        log.push(Check {
            iteration: s.iteration,
            seconds: 0.0,
            gap_total: total,
            gaps,
            evs,
        });
    }
    let s = s;
    if let Some(text) = &a.show {
        let path: Vec<usize> = text
            .split(',')
            .filter(|x| !x.trim().is_empty() && x.trim() != "root")
            .map(|x| x.trim().parse().expect("--show takes action indices"))
            .collect();
        show(&s, &path);
        return;
    }
    let n = s.n;
    let pos = s.cfg.positions.clone();

    // ---- walk every decision point
    let t = Instant::now();
    let (_, root) = s.walk(&[]).expect("root");
    let mut w = Walk {
        s: &s,
        spots: Vec::new(),
        steps: Vec::new(),
        reaches: root,
    };
    w.visit(0, u32::MAX, 0);
    let mut spots = w.spots;
    println!(
        "walked {} decision points in {:.1} s",
        num(spots.len() as u64),
        t.elapsed().as_secs_f64()
    );

    // ---- the same numbers from the server's node view, on a sample
    let step = (spots.len() / 3000).max(1);
    let mut picks: Vec<usize> = (0..spots.len()).step_by(step).collect();
    picks.extend((0..spots.len()).filter(|&i| spots[i].level < 2).take(3000));
    let worst = check_views(&s, &spots, &picks);
    println!(
        "checked {} spots against node_view (largest relative difference in chance {worst:.1e})",
        picks.len()
    );

    // ---- close decisions
    let t = Instant::now();
    let wanted: Vec<usize> = (0..spots.len())
        .filter(|&i| match a.values.as_str() {
            "none" => false,
            "all" => true,
            _ => spots[i].level < 2,
        })
        .collect();
    for (k, &i) in wanted.iter().enumerate() {
        let path = path_of(&spots, i);
        let (close, right, cheap) = graded_hands(&s, &path).expect("action values");
        spots[i].close = close;
        spots[i].right = right;
        spots[i].cheap = cheap;
        if (k + 1).is_multiple_of(500) {
            println!(
                "  values at {} of {} spots, {:.0} s",
                k + 1,
                wanted.len(),
                t.elapsed().as_secs_f64()
            );
            std::io::stdout().flush().ok();
        }
    }
    println!(
        "worked out close decisions at {} spots in {:.1} s",
        num(wanted.len() as u64),
        t.elapsed().as_secs_f64()
    );

    // ---- tables
    let mut md = String::new();
    let all: Vec<&Spot> = spots.iter().collect();
    let total_chance: f64 = all.iter().map(|x| x.chance).sum();
    let at =
        |level: u8| -> Vec<&Spot> { all.iter().copied().filter(|x| x.level == level).collect() };

    writeln!(
        md,
        "### 1 and 2. Decision points by seat and by how far they can be trusted\n"
    )
    .unwrap();
    writeln!(
        md,
        "| Seat | In the tree | Trusted | Rough | Not solved | Never visited |"
    )
    .unwrap();
    writeln!(md, "| --- | ---: | ---: | ---: | ---: | ---: |").unwrap();
    for seat in 0..=n {
        let of: Vec<&Spot> = all
            .iter()
            .copied()
            .filter(|x| seat == n || x.seat as usize == seat)
            .collect();
        let c = |level: u8| of.iter().filter(|x| x.level == level).count() as u64;
        writeln!(
            md,
            "| {} | {} | {} | {} | {} | {} |",
            if seat == n { "All seats" } else { &pos[seat] },
            num(of.len() as u64),
            num(c(0)),
            num(c(1)),
            num(c(2)),
            num(of.iter().filter(|x| x.blank).count() as u64)
        )
        .unwrap();
    }
    writeln!(md).unwrap();
    writeln!(
        md,
        "Decisions a hand brings, by trust (the sum over spots of how often each comes up):\n"
    )
    .unwrap();
    writeln!(md, "| | Decisions per 1,000 hands | Share |").unwrap();
    writeln!(md, "| --- | ---: | ---: |").unwrap();
    for level in 0..3u8 {
        let c: f64 = at(level).iter().map(|x| x.chance).sum();
        writeln!(
            md,
            "| {} | {} | {} |",
            LEVELS[level as usize],
            per_thousand(c),
            pct(c, total_chance)
        )
        .unwrap();
    }
    writeln!(md, "| All | {} | 100% |\n", per_thousand(total_chance)).unwrap();

    writeln!(md, "### 3 and 4. By kind of situation (My Hands' kinds)\n").unwrap();
    writeln!(md, "| Kind | In the tree | Trusted | Rough | Not solved | Decisions per 1,000 hands | of them at trusted spots |").unwrap();
    writeln!(md, "| --- | ---: | ---: | ---: | ---: | ---: | ---: |").unwrap();
    for (k, (_, words)) in KINDS.iter().enumerate() {
        let of: Vec<&Spot> = all
            .iter()
            .copied()
            .filter(|x| x.kind as usize == k)
            .collect();
        if of.is_empty() {
            continue; // a game without limps has no such spots
        }
        let c = |level: u8| of.iter().filter(|x| x.level == level).count() as u64;
        let often: f64 = of.iter().map(|x| x.chance).sum();
        let trusted: f64 = of.iter().filter(|x| x.level == 0).map(|x| x.chance).sum();
        writeln!(
            md,
            "| {} | {} | {} | {} | {} | {} | {} |",
            words,
            num(of.len() as u64),
            num(c(0)),
            num(c(1)),
            num(c(2)),
            per_thousand(often),
            pct(trusted, often)
        )
        .unwrap();
    }
    writeln!(md).unwrap();

    for (title, levels) in [
        ("Trusted spots", vec![0u8]),
        ("Trusted and rough spots", vec![0u8, 1]),
    ] {
        writeln!(
            md,
            "{title} by seat and kind (spots, and decisions per 1,000 hands in brackets):\n"
        )
        .unwrap();
        write!(md, "| Seat |").unwrap();
        for (_, words) in KINDS {
            write!(md, " {words} |").unwrap();
        }
        writeln!(md, " All |").unwrap();
        writeln!(md, "| --- |{} ---: |", " ---: |".repeat(KINDS.len())).unwrap();
        for seat in 0..=n {
            write!(
                md,
                "| {} |",
                if seat == n { "All seats" } else { &pos[seat] }
            )
            .unwrap();
            for k in 0..=KINDS.len() {
                let of: Vec<&Spot> = all
                    .iter()
                    .copied()
                    .filter(|x| levels.contains(&x.level))
                    .filter(|x| seat == n || x.seat as usize == seat)
                    .filter(|x| k == KINDS.len() || x.kind as usize == k)
                    .collect();
                let often: f64 = of.iter().map(|x| x.chance).sum();
                if of.is_empty() {
                    write!(md, " - |").unwrap();
                } else {
                    write!(md, " {} ({}) |", num(of.len() as u64), per_thousand(often)).unwrap();
                }
            }
            writeln!(md).unwrap();
        }
        writeln!(md).unwrap();
    }

    writeln!(
        md,
        "How many spots differ only by who called in between, or by the size of a raise:\n"
    )
    .unwrap();
    writeln!(md, "| Kind | Spots | Counting every raise size as one | Leaving out who called or folded in between | Both: seat, who raised, own earlier actions |").unwrap();
    writeln!(md, "| --- | ---: | ---: | ---: | ---: |").unwrap();
    for (title, levels) in [
        ("trusted", vec![0u8]),
        ("trusted and rough", vec![0u8, 1]),
        ("whole tree", vec![0u8, 1, 2]),
    ] {
        writeln!(md, "| **{title}** | | | | |").unwrap();
        for k in 0..=KINDS.len() {
            let of: Vec<&Spot> = all
                .iter()
                .copied()
                .filter(|x| levels.contains(&x.level))
                .filter(|x| k == KINDS.len() || x.kind as usize == k)
                .collect();
            if of.is_empty() {
                continue;
            }
            writeln!(
                md,
                "| {} | {} | {} | {} | {} |",
                if k == KINDS.len() {
                    "all kinds"
                } else {
                    KINDS[k].1
                },
                num(of.len() as u64),
                num(distinct(&of, |x| x.sig_size)),
                num(distinct(&of, |x| x.sig_callers)),
                num(distinct(&of, |x| x.sig_family))
            )
            .unwrap();
        }
    }
    writeln!(md).unwrap();

    for (title, levels) in [("trusted", vec![0u8]), ("trusted or rough", vec![0u8, 1])] {
        let of: Vec<&Spot> = all
            .iter()
            .copied()
            .filter(|x| levels.contains(&x.level))
            .collect();
        writeln!(
            md,
            "Seat and kind together (an area, as the map uses the word) with at least one {title} spot: {}; with the seat of the last raise as well: {}.",
            num(distinct(&of, |x| h64(&(x.seat, x.kind)))),
            num(distinct(&of, |x| h64(&(x.seat, x.kind, x.vs))))
        )
        .unwrap();
    }
    writeln!(md).unwrap();

    writeln!(md, "### 5 and 6. Hands in a spot, and hand-in-spot pairs\n").unwrap();
    writeln!(md, "A hand counts for a spot when the solve brings more than 1 in 1,000 of its combos there (\"a trace\"). The columns after it raise that floor: 1%, 5%, 25% and half of the hand's combos.\n").unwrap();
    writeln!(md, "| Trust | Spots | Pairs: more than a trace | 1% or more | 5% or more | 25% or more | half or more | Hands per spot (trace) | Hours to prove them (trace) | Hours (5% or more) |").unwrap();
    writeln!(
        md,
        "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
    )
    .unwrap();
    for level in 0..=3u8 {
        let of: Vec<&Spot> = if level == 3 { all.clone() } else { at(level) };
        let sum = |f: &dyn Fn(&Spot) -> u64| of.iter().map(|x| f(x)).sum::<u64>();
        let pairs = sum(&|x| x.hands[0] as u64);
        writeln!(
            md,
            "| {} | {} | {} | {} | {} | {} | {} | {:.1} | {} | {} |",
            if level == 3 {
                "All"
            } else {
                LEVELS[level as usize]
            },
            num(of.len() as u64),
            num(pairs),
            num(sum(&|x| x.hands[1] as u64)),
            num(sum(&|x| x.hands[2] as u64)),
            num(sum(&|x| x.hands[3] as u64)),
            num(sum(&|x| x.hands[4] as u64)),
            pairs as f64 / of.len().max(1) as f64,
            hours(pairs),
            hours(sum(&|x| x.hands[2] as u64))
        )
        .unwrap();
    }
    writeln!(md, "\nHours are at 50 seconds a pair: about five spaced right answers of 10 seconds each, the figure of the ticket on learning methods (139 hours for 10,000 pairs).\n").unwrap();

    writeln!(md, "What the pairs (more than a trace) ask of a player. \"The solve does\": one action 5% of the time or more with that hand (a fold, or something else), or two or more. \"PRACTICE accepts\": how many answers it would grade as right, by its own rule (the solve takes the action with those cards 5% of the time or more, or it gives up under 0.05 bb). \"Close\" is the app's test for CLOSE ONES: the two best actions within 0.15 bb, or 5% of the pot.\n").unwrap();
    let asks = |md: &mut String, name: &str, of: &[&Spot]| {
        let sum = |f: &dyn Fn(&Spot) -> u64| of.iter().map(|x| f(x)).sum::<u64>();
        let pairs = sum(&|x| x.hands[0] as u64);
        let valued = of.iter().all(|x| x.close[0] >= 0);
        let v = |f: &dyn Fn(&Spot) -> u64| if valued { num(sum(f)) } else { "-".into() };
        writeln!(
            md,
            "| {} | {} | {} | {:.1} | {} | {} | {} | {} | {} | {} | {} | {} |",
            name,
            num(of.len() as u64),
            num(pairs),
            pairs as f64 / of.len().max(1) as f64,
            num(sum(&|x| x.folds as u64)),
            num(sum(&|x| (x.hands[0] - x.mixed - x.folds) as u64)),
            num(sum(&|x| x.mixed as u64)),
            v(&|x| x.right[0].max(0) as u64),
            v(&|x| x.right[1].max(0) as u64),
            v(&|x| x.right[2].max(0) as u64),
            v(&|x| x.close[0].max(0) as u64),
            v(&|x| x.close[1].max(0) as u64)
        )
        .unwrap();
    };
    let head = |md: &mut String, first: &str| {
        writeln!(md, "| {first} | Spots | Pairs | Hands per spot | The solve does: only fold | only one other action | two or more | PRACTICE accepts: one answer | two or more | of those, every answer | Close | Close (hands with 5%) |").unwrap();
        writeln!(
            md,
            "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
        )
        .unwrap();
    };
    head(&mut md, "Trust");
    for level in 0..=3u8 {
        let of: Vec<&Spot> = if level == 3 { all.clone() } else { at(level) };
        asks(
            &mut md,
            if level == 3 {
                "All"
            } else {
                LEVELS[level as usize]
            },
            &of,
        );
    }
    writeln!(md).unwrap();

    for (title, levels) in [
        ("Trusted spots", vec![0u8]),
        ("Trusted and rough spots", vec![0u8, 1]),
    ] {
        writeln!(md, "{title}, by kind:\n").unwrap();
        head(&mut md, "Kind");
        for k in 0..=KINDS.len() {
            let of: Vec<&Spot> = all
                .iter()
                .copied()
                .filter(|x| levels.contains(&x.level))
                .filter(|x| k == KINDS.len() || x.kind as usize == k)
                .collect();
            if of.is_empty() {
                continue;
            }
            asks(
                &mut md,
                if k == KINDS.len() {
                    "all kinds"
                } else {
                    KINDS[k].1
                },
                &of,
            );
        }
        writeln!(md).unwrap();
    }

    writeln!(md, "How obvious the pairs with one right answer are: what the cheapest wrong answer gives up (the app calls a loss under 1 bb a small mistake and one of 1 bb or more a big one; \"no price\" means every other action is one the range hardly takes, which the app does not price).\n").unwrap();
    for (title, levels) in [
        ("Trusted spots", vec![0u8]),
        ("Trusted and rough spots", vec![0u8, 1]),
    ] {
        writeln!(md, "{title}:\n").unwrap();
        writeln!(md, "| Kind | Pairs with one right answer | Under 0.15 bb | 0.15 to 0.5 bb | 0.5 to 1 bb | 1 bb or more | No price |").unwrap();
        writeln!(md, "| --- | ---: | ---: | ---: | ---: | ---: | ---: |").unwrap();
        for k in 0..=KINDS.len() {
            let of: Vec<&Spot> = all
                .iter()
                .copied()
                .filter(|x| levels.contains(&x.level))
                .filter(|x| k == KINDS.len() || x.kind as usize == k)
                .collect();
            if of.is_empty() {
                continue;
            }
            let sum = |f: &dyn Fn(&Spot) -> u64| of.iter().map(|x| f(x)).sum::<u64>();
            writeln!(
                md,
                "| {} | {} | {} | {} | {} | {} | {} |",
                if k == KINDS.len() {
                    "all kinds"
                } else {
                    KINDS[k].1
                },
                num(sum(&|x| x.right[0].max(0) as u64)),
                num(sum(&|x| x.cheap[0].max(0) as u64)),
                num(sum(&|x| x.cheap[1].max(0) as u64)),
                num(sum(&|x| x.cheap[2].max(0) as u64)),
                num(sum(&|x| x.cheap[3].max(0) as u64)),
                num(sum(&|x| x.cheap[4].max(0) as u64))
            )
            .unwrap();
        }
        writeln!(md).unwrap();
    }

    writeln!(md, "Trusted spots, by seat:\n").unwrap();
    head(&mut md, "Seat");
    for seat in 0..n {
        let of: Vec<&Spot> = at(0)
            .into_iter()
            .filter(|x| x.seat as usize == seat)
            .collect();
        asks(&mut md, &pos[seat], &of);
    }
    writeln!(md).unwrap();

    writeln!(md, "### How few spots carry the decisions\n").unwrap();
    writeln!(md, "Spots in order of how often they come up; how many it takes to hold a share of all the decisions a hand brings, how many hand-in-spot pairs (trace) those spots have, and how many of the pairs are left without the hands the solve only folds.\n").unwrap();
    writeln!(md, "| Share of all decisions | Spots | Pairs (trace) | Hours to prove them | Pairs without the only-fold hands | Hours | The rarest of the spots comes up once in |").unwrap();
    writeln!(md, "| ---: | ---: | ---: | ---: | ---: | ---: | ---: |").unwrap();
    let mut order: Vec<&Spot> = all.clone();
    order.sort_by(|x, y| y.chance.total_cmp(&x.chance));
    for share in [0.5, 0.8, 0.9, 0.95, 0.99, 0.999, 0.9999] {
        let (mut sum, mut count, mut pairs, mut played, mut last) = (0f64, 0u64, 0u64, 0u64, 1f64);
        for x in &order {
            if sum >= share * total_chance {
                break;
            }
            sum += x.chance;
            count += 1;
            pairs += x.hands[0] as u64;
            played += (x.hands[0] - x.folds) as u64;
            last = x.chance;
        }
        writeln!(
            md,
            "| {}% | {} | {} | {} | {} | {} | {} hands |",
            share * 100.0,
            num(count),
            num(pairs),
            hours(pairs),
            num(played),
            hours(played),
            num((1.0 / last).round() as u64)
        )
        .unwrap();
    }
    writeln!(md).unwrap();

    println!("\n{md}");

    // ---- files
    let Some(out) = &a.out else { return };
    std::fs::create_dir_all(out).expect("out dir");
    std::fs::write(format!("{out}/tables.md"), &md).expect("tables");
    let mut csv = String::from("node,seat,kind,trust,once_in_hands,chance,rarest_step,raises,vs,actions,pot,hands_trace,hands_1pct,hands_5pct,hands_25pct,hands_half,solve_two_or_more,solve_only_fold,close_trace,close_5pct,right_one,right_two_or_more,right_every,cheapest_under_0.15,cheapest_under_0.5,cheapest_under_1,cheapest_1_or_more,cheapest_no_price,line\n");
    for (i, x) in spots.iter().enumerate() {
        if !a.all_spots && x.level == 2 {
            continue;
        }
        let path = path_of(&spots, i);
        writeln!(
            csv,
            "{},{},{},{},{:.0},{:e},{:e},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},\"{}\"",
            x.node,
            pos[x.seat as usize],
            KINDS[x.kind as usize].0,
            LEVELS[x.level as usize],
            1.0 / x.chance.max(1e-300),
            x.chance,
            x.rarest,
            x.raises,
            if x.vs == 255 { "" } else { &pos[x.vs as usize] },
            x.n_actions,
            x.pot,
            x.hands[0],
            x.hands[1],
            x.hands[2],
            x.hands[3],
            x.hands[4],
            x.mixed,
            x.folds,
            x.close[0],
            x.close[1],
            x.right[0],
            x.right[1],
            x.right[2],
            x.cheap[0],
            x.cheap[1],
            x.cheap[2],
            x.cheap[3],
            x.cheap[4],
            line_of(&s, &path)
        )
        .unwrap();
    }
    std::fs::write(format!("{out}/spots.csv"), csv).expect("spots");
    let summary = serde_json::json!({
        "config": s.cfg,
        "multiway_equity_model": s.multiway_equity_model(),
        "iteration": s.iteration,
        "solve_seconds": solve_seconds,
        "threads": rayon::current_num_threads(),
        "nodes": s.nodes.len(),
        "decision_points": spots.len(),
        "arena_mb": s.arena_mb(),
        "checks": log.iter().map(|c| serde_json::json!({
            "iteration": c.iteration, "seconds": c.seconds, "gap_total": c.gap_total, "gaps": c.gaps, "evs": c.evs,
        })).collect::<Vec<_>>(),
        "decisions_per_hand": total_chance,
    });
    std::fs::write(
        format!("{out}/summary.json"),
        serde_json::to_string_pretty(&summary).unwrap(),
    )
    .expect("summary");
    println!("wrote {out}/tables.md, spots.csv and summary.json");

    // ---- sampled spots as PRACTICE's decision, for the page's own grading
    if let Some(file) = &a.dump_grades {
        let reached: Vec<usize> = (0..spots.len()).filter(|&i| spots[i].level < 2).collect();
        let every = (reached.len() / 400).max(1);
        let mut lines = String::new();
        let mut count = 0;
        for &i in reached.iter().step_by(every) {
            writeln!(lines, "{}", grade_rows(&s, &path_of(&spots, i))).unwrap();
            count += 1;
        }
        std::fs::write(file, lines).expect("grades");
        println!("wrote {count} spots, hand by hand, to {file}");
    }

    // ---- every trusted spot, hand by hand, to compare spots of one family
    if let Some(file) = &a.dump_spots {
        let mut lines = String::new();
        let mut count = 0;
        for i in (0..spots.len()).filter(|&i| spots[i].level == 0) {
            let x = &spots[i];
            let path = path_of(&spots, i);
            let (at, reaches) = s.walk(&path).expect("path");
            let nd = &s.nodes[at];
            let na = nd.actions.len();
            let actor = nd.actor as usize;
            let sigma = s.average_strategy(at);
            let freqs = action_freqs(&sigma, &reaches[actor], na);
            let evs = s.action_values(&path).expect("values");
            let share = held(&reaches[actor]);
            let mut node = 0usize;
            let mut pre = Vec::new();
            for &act in &path {
                let n0 = &s.nodes[node];
                pre.push(serde_json::json!({"seat": pos[n0.actor as usize], "kind": n0.actions[act].kind, "to": n0.actions[act].to}));
                node = s.child(node, act);
            }
            writeln!(
                lines,
                "{}",
                serde_json::json!({
                    "seat": pos[x.seat as usize], "kind": KINDS[x.kind as usize].0,
                    "vs": if x.vs == 255 { serde_json::Value::Null } else { serde_json::json!(pos[x.vs as usize]) },
                    "chance": x.chance, "pot": nd.pot, "line": line_of(&s, &path), "pre": pre,
                    "callers_key": format!("{:x}", x.sig_callers), "family_key": format!("{:x}", x.sig_family),
                    "actions": nd.actions.iter().map(|y| serde_json::json!({"kind": y.kind, "to": y.to})).collect::<Vec<_>>(),
                    "freqs": freqs,
                    "hands": (0..NUM_CLASSES).map(|h| class_label(h)).collect::<Vec<_>>(),
                    "held": share,
                    "does": (0..na).map(|a| (0..NUM_CLASSES).map(|h| sigma[a * NUM_CLASSES + h]).collect::<Vec<_>>()).collect::<Vec<_>>(),
                    "worth": (0..na).map(|a| (0..NUM_CLASSES).map(|h| evs[a * NUM_CLASSES + h]).collect::<Vec<_>>()).collect::<Vec<_>>(),
                })
            )
            .unwrap();
            count += 1;
        }
        std::fs::write(file, lines).expect("spots");
        println!("wrote {count} trusted spots, hand by hand, to {file}");
    }

    // ---- sampled spots as the server's node view, for the page's own functions
    if let Some(file) = &a.dump_views {
        let every = if a.dump_every > 0 {
            a.dump_every
        } else {
            (spots.len() / 1500).max(1)
        };
        let mut lines = String::new();
        let mut count = 0;
        for i in (0..spots.len()).filter(|&i| i % every == 0 || spots[i].level < 2) {
            if spots[i].level < 2 && count > 6000 && i % every != 0 {
                continue;
            }
            let x = &spots[i];
            let path = path_of(&spots, i);
            let mut view = serde_json::to_value(s.node_view(&path).expect("view")).unwrap();
            let map = view.as_object_mut().unwrap();
            for key in [
                "strategy",
                "reach",
                "reaches_all",
                "continuation",
                "model_evidence",
            ] {
                map.remove(key);
            }
            // the line as a My Hands hand has it: who did what, in order
            let mut node = 0usize;
            let mut pre = Vec::new();
            for &act in &path {
                let nd = &s.nodes[node];
                pre.push(serde_json::json!({"p": nd.actor, "kind": nd.actions[act].kind, "to": nd.actions[act].to}));
                node = s.child(node, act);
            }
            writeln!(
                lines,
                "{}",
                serde_json::json!({
                    "path": path, "seat": x.seat, "kind": KINDS[x.kind as usize].0, "level": LEVELS[x.level as usize],
                    "vs": if x.vs == 255 { serde_json::Value::Null } else { serde_json::json!(pos[x.vs as usize]) },
                    "pre": pre, "view": view,
                })
            )
            .unwrap();
            count += 1;
        }
        std::fs::write(file, lines).expect("views");
        println!("wrote {count} node views to {file}");
    }
}
