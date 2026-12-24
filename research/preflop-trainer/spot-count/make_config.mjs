// The game config the Preflop Lab sends for one of its built-in scenarios.
//
//   node research/preflop-trainer/spot-count/make_config.mjs "CoinPoker NL50"
//   node research/preflop-trainer/spot-count/make_config.mjs --custom '{"players":9,"stack":35,...}'
//   node research/preflop-trainer/spot-count/make_config.mjs --list
//
// Throwaway (map: the preflop trainer, ticket "Count the spots of a real
// solved game"). The Lab's own `config()` reads the form (web/js/preflop_lab.js)
// and cannot run without a page, so this puts the same pieces together in the
// same order, each piece the page's own module. A scenario is named by the
// start of its name; `--custom` takes scenario fields as JSON on top of the
// sizes every site scenario shares.

import { SITE_SCENARIOS } from '../../../web/js/preflop_sites.js';
import { blindPosts, smallBlindBb } from '../../../web/js/preflop_blinds.js';
import { straddleConfig } from '../../../web/js/preflop_straddle.js';
import { anteBy, anteConfig } from '../../../web/js/preflop_ante.js';
import { splashConfig } from '../../../web/js/preflop_splash.js';
import { sizingConfig } from '../../../web/js/preflop_sizing.js';
import { stacksConfig } from '../../../web/js/preflop_stacks.js';
import { jamConfig, scenarioJamPct } from '../../../web/js/preflop_jam.js';
import { effectiveRakeType, rakeTypeConfig, scenarioRakeType } from '../../../web/js/preflop_rake.js';
import { DEFAULT_NET, DEFAULT_NET_3P, NEW_GAME_MODEL, net3Config, netConfig } from '../../../web/js/preflop_leafnet.js';
import { blockersConfig } from '../../../web/js/preflop_blockers.js';
import { positionsFor } from '../../../web/js/seat_names.js';
import { NEEDS_SERVER_LEVEL } from '../../../web/js/version.js';

/** `config()` of web/js/preflop_lab.js for a scenario put on the form by `applyPreset`. */
export function configOf(p) {
  const positions = positionsFor(p.players);
  // the form holds the blinds in bb: small blind as a share of the big blind, big blind 1
  const onForm = { ...p, smallBlind: smallBlindBb(p), bigBlind: 1 };
  const nums = s => String(s).split(',').map(x => parseFloat(x)).filter(x => x > 0);
  const rakePct = +p.rakePct || 0;
  const rakeType = effectiveRakeType(scenarioRakeType(p), rakePct, false);
  const by = {
    limps: !!p.limp, limperExtra: p.limperExtra ?? '', callerMoney: !!p.callerMoney,
    multOop: p.multOop ?? '', laterOop: p.laterOop ?? '',
  };
  return {
    positions,
    stack: +p.stack || 100,
    posts: blindPosts(positions, onForm),
    ...straddleConfig(positions, onForm),
    ...anteConfig(p.ante, anteBy(p.anteBy)),
    ...splashConfig(p.splash),
    limp: !!p.limp,
    open_raises: nums(p.opens),
    raise_mults: nums(p.mult),
    ...sizingConfig(positions, p.positionSizes || {}, String(p.laterMult ?? ''), String(p.mult), by),
    ...stacksConfig(positions, p.seatStacks || {}, +p.stack || 100),
    max_raises: +p.maxRaises || 1,
    add_allin: !!p.allin,
    ...jamConfig(scenarioJamPct(p)),
    rake_pct: rakePct,
    rake_cap: +p.rakeCap || 0,
    ...rakeTypeConfig(rakeType),
    // model(): learned flop values with the shipped nets, as a server of
    // today's level gets them, and blockers
    realization: NEW_GAME_MODEL,
    ...netConfig(true, DEFAULT_NET),
    ...net3Config(true, DEFAULT_NET_3P, null),
    ...blockersConfig(false, NEEDS_SERVER_LEVEL),
  };
}

const args = process.argv.slice(2);
if (args[0] === '--list') {
  for (const s of SITE_SCENARIOS) console.log(s.name);
} else if (args[0] === '--custom') {
  // the sizes every site scenario shares, taken from the first of them
  const { name, site, smallBlind, bigBlind, players, stack, opens, ante, rakePct, rakeCap, rakeType, ...sizes } = SITE_SCENARIOS[0];
  const p = { smallBlind: 0.5, bigBlind: 1, ante: 0, rakePct: 0, rakeCap: 0, ...sizes, ...JSON.parse(args[1]) };
  console.log(JSON.stringify({ scenario: p, config: configOf(p) }, null, 1));
} else {
  const want = args.join(' ');
  const found = SITE_SCENARIOS.filter(s => s.name.startsWith(want));
  if (found.length !== 1) {
    console.error(`"${want}" names ${found.length} scenarios; --list shows them`);
    process.exit(1);
  }
  console.log(JSON.stringify({ scenario: found[0], config: configOf(found[0]) }, null, 1));
}
