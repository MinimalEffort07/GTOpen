// The count's own trust levels and kinds of situation against the page's.
//
//   node research/preflop-trainer/spot-count/check_against_page.mjs views.jsonl [grades.jsonl]
//
// Throwaway (map: the preflop trainer, ticket "Count the spots of a real
// solved game"). crates/solver/examples/spot_count.rs writes out again two
// rules that live in the page: how far a spot can be trusted (`lineStatus`,
// web/js/preflop_reach.js) and the kind of situation (`contexts`,
// web/js/hand_leaks.js). `--dump-views FILE` of that program writes sampled
// spots as the server's own node view; this runs the page's real functions
// over them and stops at the first spot where the two disagree.
//
// With a second file (`--dump-grades FILE`) it also checks the count of right
// answers: each sampled spot is the decision PRACTICE gets from the server,
// hand by hand, and the page's real `graded` and `gradeOf` say how many of
// its answers are right.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lineStatus } from '../../../web/js/preflop_reach.js';
import { contexts } from '../../../web/js/hand_leaks.js';
import { graded, gradeOf } from '../../../web/js/practice_deck.js';

const LEVEL = { ok: 'trusted', seldom: 'rough', unsolved: 'not solved' };
// a tree action as My Hands writes it: an all-in raise is a raise
const WORD = { fold: 'fold', check: 'check', call: 'call', raise: 'raise', jam: 'raise' };

const file = process.argv[2];
if (!file) { console.error('give the file --dump-views wrote'); process.exit(1); }
const lines = readFileSync(file, 'utf8').split('\n').filter(Boolean);
const seen = { level: {}, kind: {} };
for (const text of lines) {
  const spot = JSON.parse(text);
  const { view } = spot;
  // --- trust: the page's own function on the server's own view
  const status = lineStatus(view);
  assert.equal(LEVEL[status.level], spot.level, `trust at ${JSON.stringify(spot.path)}`);
  // --- the kind: the line as a My Hands hand, cut off at this decision
  const hand = {
    hero: spot.seat, n: view.positions.length,
    seats: view.positions.map(pos => ({ pos })),
    // the decision itself comes last; what is done there does not matter
    pre: [...spot.pre.map(s => ({ p: s.p, a: WORD[s.kind], to: s.to })), { p: spot.seat, a: 'fold' }],
    posts: view.positions.map(() => 0), ante: 0,
    board: [], flop: [], turn: [], river: [],
  };
  const tag = contexts(hand).at(-1).tag;
  assert.equal(tag.pre, spot.kind, `kind at ${JSON.stringify(spot.path)}`);
  assert.equal(tag.vs, spot.vs ?? '', `raiser at ${JSON.stringify(spot.path)}`);
  assert.equal(tag.seat, view.actor_pos, `seat at ${JSON.stringify(spot.path)}`);
  seen.level[spot.level] = (seen.level[spot.level] || 0) + 1;
  seen.kind[spot.kind] = (seen.kind[spot.kind] || 0) + 1;
}
console.log(`${lines.length} spots: trust and kind agree with the page's lineStatus and contexts`);
console.log(' by trust:', JSON.stringify(seen.level));
console.log(' by kind: ', JSON.stringify(seen.kind));

// --- right answers, as PRACTICE grades them
const gradesFile = process.argv[3];
if (gradesFile) {
  let spots = 0, hands = 0;
  const byRight = {};
  for (const text of readFileSync(gradesFile, 'utf8').split('\n').filter(Boolean)) {
    const spot = JSON.parse(text);
    spots++;
    for (const h of spot.hands) {
      // the decision as /api/practice/preflop sends it for these cards
      const d = { street: 'pre', pot: spot.pot, actions: spot.actions, freqs: spot.freqs, mine: h.mine, held: h.held, evs: h.evs, path: spot.path };
      const right = spot.actions.filter((_, i) => gradeOf(graded(d, i)) === 'ok').length;
      assert.equal(right, h.right, `right answers for ${h.hand} at ${JSON.stringify(spot.path)}`);
      hands++;
      byRight[right] = (byRight[right] || 0) + 1;
    }
  }
  console.log(`${hands} hands at ${spots} spots: the number of right answers agrees with the page's graded and gradeOf`);
  console.log(' hands by number of right answers:', JSON.stringify(byRight));
}
