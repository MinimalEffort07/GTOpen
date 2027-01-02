// The phone page (web/m/): how the desktop page is changed into it, the rules
// a finger follows, and what the phone layer needs from the desktop page.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { SLOP, HOLD_MS, PRESS_MS, fingerMove, tipOnTap, sheetSide, navLabel, gameLine } from '../web/m/gesture.js';

const read = path => readFileSync(new URL(`../web/${path}`, import.meta.url), 'utf8');
const desktop = read('index.html');

// ---------------------------------------------------------------- shell.js --
// The page loads it as a plain script; with no page it only offers its rules.
const bare = {};
vm.runInNewContext(read('m/shell.js'), bare);
const { VIEWPORT, phonePage } = bare.GTOpenPhone;

const page = phonePage(desktop);
const count = (text, re) => (text.match(re) || []).length;
const at = (text, piece) => { const i = text.indexOf(piece); assert.ok(i >= 0, `${piece} is in the page`); return i; };

// html.m is what every rule of phone.css hangs on.
assert.match(page, /<html\b[^>]*\bclass="m"/);
// One viewport tag, the phone's, and the script that widens the page on
// tablets is gone (it would turn the phone layout into a shrunk desktop).
assert.equal(count(page, /<meta\b[^>]*name="viewport"/g), 1);
assert.ok(page.includes(`<meta name="viewport" content="${VIEWPORT}">`));
assert.match(VIEWPORT, /width=device-width/);
assert.match(VIEWPORT, /viewport-fit=cover/);
assert.ok(desktop.includes('js/viewport.js'), 'the desktop page still loads js/viewport.js (or phonePage has nothing to take out)');
assert.ok(!page.includes('js/viewport.js'));
// The page is shown at /m/ and written for /: <base> comes before every address.
const head = page.slice(0, at(page, '</head>'));
assert.equal(count(page, /<base\b/g), 1);
assert.ok(at(head, '<base href="/">') < head.search(/<(link|script)\b/), '<base> comes first in <head>');
// The phone's styles after the app's, its script after the app's.
assert.ok(at(head, 'href="css/app.css"') < at(head, 'href="m/phone.css"'));
assert.ok(at(page, 'src="js/app.js"') < at(page, 'src="m/phone.js"'));
assert.match(page, /<script type="module" src="m\/phone\.js"><\/script>\s*<\/body>/);
assert.ok(head.includes('<link rel="manifest" href="m/manifest.webmanifest">'));
assert.ok(head.includes('<link rel="apple-touch-icon" href="m/icon-180.png">'));
assert.ok(head.includes('<meta name="apple-mobile-web-app-capable" content="yes">'));
// Nothing else of the desktop page is touched: without what was added and
// taken out, it is the same text.
const undone = page
  .replace('\n<base href="/">', '')
  .replace(/<meta name="theme-color"[\s\S]*?<link rel="stylesheet" href="m\/phone\.css">\n/, '')
  .replace('<script type="module" src="m/phone.js"></script>\n', '')
  .replace(/<html\b([^>]*) class="m">/, '<html$1>')
  .replace(`<meta name="viewport" content="${VIEWPORT}">`, '');
const plain = desktop
  .replace(/<script\b[^>]*\bsrc="js\/viewport\.js"[^>]*>\s*<\/script>[ \t]*\n?/, '')
  .replace(/<meta\b[^>]*name="viewport"[^>]*>/, '');
assert.equal(undone, plain);

// A page with a class on <html> keeps it; one with no viewport tag gets one.
assert.match(phonePage('<html lang="en" class="x"><head></head><body></body></html>'), /<html lang="en" class="m x">/);
const small = phonePage('<html><head><title>t</title></head><body></body></html>');
assert.ok(small.includes(`<head>\n<base href="/">\n<meta name="viewport" content="${VIEWPORT}">`));

// With <base href="/"> a link to "#part" would leave /m/ for the desktop
// page, and a script that rewrote the address would write the desktop's.
assert.ok(!/href="#/.test(desktop), 'no fragment-only links in index.html');
for (const file of readdirSync(new URL('../web/js/', import.meta.url))) {
  if (!file.endsWith('.js')) continue;
  assert.ok(!/\b(pushState|replaceState)\s*\(/.test(read(`js/${file}`)), `js/${file} does not rewrite the address`);
}

// ------------------------------------------------------- the page's files --
assert.match(read('m/index.html'), /<script src="shell\.js"><\/script>/);
const manifest = JSON.parse(read('m/manifest.webmanifest'));
assert.equal(manifest.start_url, '/m/');
assert.equal(manifest.scope, '/m/');
assert.equal(manifest.display, 'standalone');
for (const icon of [...manifest.icons.map(i => i.src), 'icon-180.png']) {
  assert.ok(existsSync(new URL(`../web/m/${icon}`, import.meta.url)), `web/m/${icon} is there`);
}

// --------------------------------- what the phone layer needs of the page --
// phone.js and phone.css reach the app through ids and classes. These are the
// ones written into index.html; when one is renamed there, follow it in
// web/m/ (docs/agents/phone.md).
const phoneJs = read('m/phone.js');
const madeLater = new Set([
  'tip', 'hand-pop', 'pfl-paint',                     // made by the app's scripts
  'm-nav', 'm-about', 'm-hint',                       // made by phone.js
]);
const ids = new Set([
  ...[...phoneJs.matchAll(/\$\('([\w-]+)'\)/g)].map(m => m[1]),
  // and the ids it reaches in other ways: from a list, as a form's value, as a grid's id
  ...[...phoneJs.matchAll(/'((?:btn|rep|pfl|range|hands)-[\w-]+)'/g)].map(m => m[1]),
]);
assert.ok(ids.size >= 28, 'the ids phone.js uses were found');
for (const id of ids) {
  if (madeLater.has(id)) continue;
  assert.ok(desktop.includes(`id="${id}"`), `index.html still has #${id}, which web/m/phone.js uses`);
}
for (const piece of [
  'class="wordmark"', 'class="browse-right"', 'class="hands-tabs"', 'class="browse-top"', 'class="pfl-layout"',
  'class="setup-grid"', 'class="reports-layout', 'class="matrix editor"', 'class="matrix browse"',
]) assert.ok(desktop.includes(piece), `index.html still has ${piece}`);
// the six tabs the bar at the bottom has an icon and a name for
const tabs = [...desktop.matchAll(/class="tab[^"]*"[^>]*data-tab="(\w+)"/g)].map(m => m[1]);
assert.deepEqual([...tabs].sort(), ['browse', 'hands', 'practice', 'preflop', 'reports', 'setup']);
for (const tab of tabs) {
  assert.match(phoneJs, new RegExp(`\\b${tab}: '<`), `phone.js has an icon for the ${tab} tab`);
}
// the two lines of the app that phone.js rewords for a finger
assert.ok(read('js/preflop_lab.js').includes('Hover a hand for exact numbers.'));
assert.ok(read('js/browse.js').includes('hover a hand in the matrix — click to pin'));
// phone.js loads nothing of the app: it only reads the page
assert.deepEqual([...phoneJs.matchAll(/^import .* from '([^']+)';$/gm)].map(m => m[1]), ['./gesture.js']);

// Every rule of phone.css hangs on html.m.
{
  const css = read('m/phone.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = css.replace(/@media[^{]*\{/g, '').split('}').map(r => r.split('{')[0].trim()).filter(Boolean);
  assert.ok(rules.length > 300, 'the rules of phone.css were found');
  const split = list => {          // at the commas that are not inside brackets
    const out = []; let depth = 0, from = 0;
    for (let i = 0; i < list.length; i++) {
      if (list[i] === '(') depth++;
      else if (list[i] === ')') depth--;
      else if (list[i] === ',' && !depth) { out.push(list.slice(from, i)); from = i + 1; }
    }
    return [...out, list.slice(from)].map(s => s.trim());
  };
  for (const rule of rules) {
    for (const selector of split(rule)) assert.match(selector, /^html\.m\b/, `"${selector}" starts with html.m`);
  }
}

// ------------------------------------------------------------- gesture.js --
assert.ok(SLOP > 0 && HOLD_MS > 0 && PRESS_MS > HOLD_MS);

// A grid that is painted: every move is part of the stroke.
assert.equal(fingerMove({ paints: true, dx: 0, dy: 0 }), 'stroke');
assert.equal(fingerMove({ paints: true, dx: 1, dy: 40 }), 'stroke');
// A grid that is read: a small wander is nothing yet,
assert.equal(fingerMove({ dx: 3, dy: -4 }), 'still');
assert.equal(fingerMove({ dx: SLOP - 1, dy: 0 }), 'still');
assert.equal(fingerMove(), 'still');
// sideways scans the hands, up and down scrolls the page,
assert.equal(fingerMove({ dx: 14, dy: 3 }), 'scan');
assert.equal(fingerMove({ dx: -20, dy: 12 }), 'scan');
assert.equal(fingerMove({ dx: 3, dy: 14 }), 'scroll');
assert.equal(fingerMove({ dx: 12, dy: -20 }), 'scroll');
// and a finger first held still scans in any direction, from its first move.
assert.equal(fingerMove({ dx: 0, dy: 30, held: true }), 'scan');
assert.equal(fingerMove({ dx: 1, dy: 1, held: true }), 'scan');

// A tap opens an explanation when explaining is all the thing does.
assert.equal(tipOnTap({ dot: true, control: true, cursor: 'pointer' }), true);   // the "?" is a button, and only an explanation
assert.equal(tipOnTap({ cursor: 'help' }), true);
assert.equal(tipOnTap({ cursor: 'auto' }), true);
assert.equal(tipOnTap(), true);
assert.equal(tipOnTap({ control: true, cursor: 'auto' }), false);                 // a field, a label: a long press
assert.equal(tipOnTap({ cursor: 'pointer' }), false);                             // a row that can be chosen

// The sheet keeps off what it is about. An upright iPhone: the room between
// the bars is from 44 to 756, the sheet as wide as the screen.
{
  const area = { top: 44, bottom: 756 }, sheet = { height: 250, left: 0, right: 390 };
  const hand = top => ({ top, bottom: top + 30, left: 120, right: 150 });
  const side = (top, from) => sheetSide({ side: from, thing: hand(top), sheet, area });
  assert.equal(side(230), 'bottom');               // a hand high on the screen
  assert.equal(side(600), 'top');                  // one that would be under the sheet
  assert.equal(side(400), 'bottom');               // the middle: where sheets usually are
  assert.equal(side(470), 'bottom');               // just clear of it
  assert.equal(side(480), 'top');                  // just under its edge
  // a scan: the sheet stays where it is until the finger comes under it
  assert.equal(side(400, 'top'), 'top');
  assert.equal(side(600, 'top'), 'top');
  assert.equal(side(230, 'top'), 'bottom');
  // a sheet taller than half the room covers the hand at both ends: it stays
  const tall = { height: 400, left: 0, right: 390 };
  assert.equal(sheetSide({ thing: hand(380), sheet: tall, area }), 'bottom');
  assert.equal(sheetSide({ side: 'top', thing: hand(380), sheet: tall, area }), 'top');
  // a phone on its side: the sheet is beside the chart and covers no hand
  assert.equal(sheetSide({ thing: { top: 300, bottom: 330, left: 380, right: 410 }, sheet: { height: 280, left: 444, right: 844 }, area: { top: 44, bottom: 336 } }), 'bottom');
  // no sheet, nothing to go by
  assert.equal(sheetSide({ thing: hand(600), sheet: { height: 0, left: 0, right: 390 }, area }), 'bottom');
  assert.equal(sheetSide(), 'bottom');
}

// A tab this page has no name for yet gets one from the desktop's.
assert.equal(navLabel('3 · POSTFLOP REPORTS'), 'Reports');
assert.equal(navLabel('1 · PREFLOP LAB'), 'Lab');
assert.equal(navLabel('MY HANDS'), 'Hands');
assert.equal(navLabel('2. SETUP/SOLVE'), 'Solve');
assert.equal(navLabel(''), '');
assert.equal(navLabel(undefined), '');

// The Preflop Lab's game in one line.
assert.equal(
  gameLine({ players: '6', stack: '100', opens: '2.5', mult: '3', ante: '0', rakePct: '5', rakeCap: '3' }),
  '6 players · 100 bb · open 2.5 · 3-bet 3x · rake 5% cap 3');
assert.equal(gameLine({ players: '3', stack: '60', opens: '2.2', mult: '3', ante: '0.5', rakePct: '0', rakeCap: '' }), '3 players · 60 bb · open 2.2 · 3-bet 3x · ante 0.5 · no rake');
assert.equal(gameLine({ players: '2', stack: '25.5', rakePct: '' }), '2 players · 25.5 bb');
assert.equal(gameLine({ players: '', stack: 'x' }), '');
assert.equal(gameLine(), '');

console.log('phone: ok');
