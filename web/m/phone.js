// GTOpen on a phone: the touch side of the page at /m/ (see shell.js).
//
// The app under this page is the desktop's, and it was written for a mouse:
// a hand's numbers show while the pointer is over it, ranges are painted by
// dragging, every explanation is a hover tip. This file gives a finger the
// same reach without changing a line of the app:
//
//   - the six tabs as a bar at the bottom (they press the app's own tabs)
//   - one part of a screen at a time (a bar of names over the parts; which
//     part shows is an attribute on the screen, and phone.css does the rest)
//   - a tap on a hand shows its numbers in a sheet over the bottom bar (under
//     the top bar when the hand is low on the screen): the app's own popup
//     and tooltip, which phone.css docks there
//   - a slide across a grid scans hands or paints them, by sending the app
//     the mouse events it listens for
//   - a tap on a "?" or a number opens its explanation; on a button or a
//     field a long press does
//
// It reaches the app only through what the page shows: ids, classes and the
// data-tip attribute. Where the app changes those, this file and phone.css
// are the two places to follow. Notes: docs/agents/phone.md
// The rules a finger follows are in gesture.js (node tools/test_phone.mjs).

import { SLOP, HOLD_MS, PRESS_MS, fingerMove, tipOnTap, sheetSide, navLabel, gameLine } from './gesture.js';

const root = document.documentElement;
const $ = id => document.getElementById(id);
const make = (tag, props = {}, html = '') => {
  const el = document.createElement(tag);
  Object.assign(el, props);
  if (html) el.innerHTML = html;
  return el;
};
const kept = {
  get(key) { try { return sessionStorage.getItem(`gtopen.m.${key}`); } catch { return null; } },
  set(key, value) { try { sessionStorage.setItem(`gtopen.m.${key}`, value); } catch { /* kept for this visit only */ } },
};
/** The app redraws its charts and strips when the window changes size; a
 *  part that was hidden has none until it is told. */
const redraw = () => requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));

// ------------------------------------------------------------ the tabs --

const ICON = {
  preflop: '<path d="M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z"/>',
  setup: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
  browse: '<circle cx="5" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 12h3c3 0 3-6 7-6M10 12c3 0 3 6 7 6"/>',
  reports: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  hands: '<rect x="4" y="6" width="10" height="14" rx="2" transform="rotate(-10 9 13)"/><rect x="10" y="4" width="10" height="14" rx="2" transform="rotate(8 15 11)"/>',
  practice: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
};
const NAME = { preflop: 'Preflop', setup: 'Setup', browse: 'Browse', reports: 'Reports', hands: 'Hands', practice: 'Practice' };
const OTHER_ICON = '<circle cx="12" cy="12" r="3"/>';

const tabs = [...document.querySelectorAll('#tabs .tab')];
const openTab = () => document.querySelector('#tabs .tab.active')?.dataset.tab || '';

function buildNav() {
  const nav = make('nav', { id: 'm-nav' });
  nav.setAttribute('aria-label', 'Screens');
  const scrolls = {};   // where each screen was left
  let shown = openTab();
  for (const tab of tabs) {
    const name = tab.dataset.tab;
    const b = make('button', { type: 'button' },
      `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[name] || OTHER_ICON}</svg><span>${NAME[name] || navLabel(tab.textContent)}</span>`);
    b.dataset.tab = name;
    b.addEventListener('click', () => {
      // the screen that is open: back to its top
      if (tab.classList.contains('active')) window.scrollTo({ top: 0, behavior: 'smooth' });
      else tab.click();
    });
    nav.appendChild(b);
  }
  document.body.appendChild(nav);
  const sync = () => {
    const on = openTab();
    for (const b of nav.children) {
      b.classList.toggle('on', b.dataset.tab === on);
      if (b.dataset.tab === on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    }
    root.dataset.mTab = on;
    if (on === shown) return;
    // Each screen keeps its own place: the app has one long page for all six.
    scrolls[shown] = window.scrollY;
    shown = on;
    closeSheets();
    window.scrollTo(0, scrolls[on] || 0);
    redraw();
  };
  // the app also changes tab by itself (SEND TO POSTFLOP SETUP, OPEN IN BROWSE)
  new MutationObserver(sync).observe($('tabs'), { subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();
}

// ------------------------------------------------- behind the mark --

function buildAbout() {
  const mark = document.querySelector('#topbar .wordmark');
  if (!mark) return;
  const box = make('div', { id: 'm-about', className: 'hidden' }, '<div class="m-name"><span>GTO</span>pen</div>');
  const version = $('app-version'), share = $('share-item');
  if (share) box.appendChild(share);
  if (version) box.appendChild(version);
  box.appendChild(make('a', { href: '/', textContent: 'Open the desktop page' }));
  document.body.appendChild(box);
  mark.setAttribute('role', 'button');
  mark.setAttribute('aria-label', 'GTOpen: version, sharing, the desktop page');
  mark.setAttribute('aria-expanded', 'false');
  mark.tabIndex = 0;
  const show = on => { box.classList.toggle('hidden', !on); mark.setAttribute('aria-expanded', String(on)); };
  mark.addEventListener('click', () => show(box.classList.contains('hidden')));
  mark.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mark.click(); } });
  document.addEventListener('pointerdown', e => {
    if (!(e.target instanceof Element) || e.target.closest('#m-about, #topbar .wordmark')) return;
    show(false);
  }, true);
  // the share switch opens the app's own panel: the little menu has done its job
  share?.addEventListener('click', () => show(false));
}

// -------------------------------------------- one part at a time --

/** The bar of names over a screen's parts. `parts`: [[key, name, step?]];
 *  the part that shows is the screen's data-m-part, which phone.css reads.
 *  A change of part puts an open sheet away, unless `keeps(part)` says the
 *  new part is about the same hand. */
function partBar(view, parts, { store, first, onShow, keeps } = {}) {
  const bar = make('div', { className: 'm-bar' });
  bar.setAttribute('role', 'tablist');
  const show = (key, { quiet = false } = {}) => {
    if (!parts.some(p => p[0] === key)) key = parts[0][0];
    const was = view.dataset.mPart;
    view.dataset.mPart = key;
    for (const b of bar.children) {
      const on = b.dataset.part === key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
      if (on && !quiet) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    if (store) kept.set(store, key);
    if (was !== key) {
      if (!keeps?.(key)) closeSheets();
      onShow?.(key);
      redraw();
    }
  };
  for (const [key, name, step] of parts) {
    const b = make('button', { type: 'button' }, (step ? `<i>${step}</i>` : '') + name);
    b.dataset.part = key;
    b.setAttribute('role', 'tab');
    b.addEventListener('click', () => show(key));
    bar.appendChild(b);
  }
  show((store && kept.get(store)) || first || parts[0][0], { quiet: true });
  return { bar, show, now: () => view.dataset.mPart };
}

function browseParts() {
  const view = $('view-browse'), right = view?.querySelector('.browse-right');
  const boxTabs = [...(view?.querySelectorAll('.hands-tabs .htab') || [])];
  if (!right) return;
  const parts = [['actions', 'Actions'], ...boxTabs.map(t => [`box-${t.dataset.v}`, t.textContent.trim()]), ['graph', 'Graph']];
  const { bar, show, now } = partBar(view, parts, {
    store: 'browse',
    // a name of the hands box presses the box's own (hidden) tab
    onShow: key => { if (key.startsWith('box-')) boxTabs.find(t => t.dataset.v === key.slice(4))?.click(); },
    // HANDS, SUMMARY and the graph show the hand that was tapped: it stays
    keeps: key => looked?.grid.id === 'browse-matrix' && !LETS_GO.includes(key),
  });
  right.prepend(bar);
  const open = now();
  if (open.startsWith('box-')) boxTabs.find(t => t.dataset.v === open.slice(4))?.click();
  // the app opens a box tab by itself too (WHY's view opens WHY)
  for (const t of boxTabs) {
    t.addEventListener('click', () => { if (now().startsWith('box-') && now() !== `box-${t.dataset.v}`) show(`box-${t.dataset.v}`); });
  }
}

function preflopParts() {
  const view = $('view-preflop'), layout = view?.querySelector('.pfl-layout');
  if (!layout) return;
  const chart = $('pfl-grid');
  let paint = () => {};
  const { bar, show } = partBar(view, [['ranges', 'Ranges'], ['game', 'Game'], ['players', 'Players']], {
    store: 'preflop',
    // with no game yet there is no chart to open on
    first: chart && !chart.classList.contains('hidden') ? 'ranges' : 'game',
    onShow: () => paint(),
  });
  layout.before(bar);
  // a game that arrives (this page's first answer from the server, a loaded save) opens on its chart
  if (chart) {
    let had = !chart.classList.contains('hidden');
    new MutationObserver(() => {
      const has = !chart.classList.contains('hidden');
      if (has && !had && !kept.get('preflop-seen')) show('ranges');
      if (has) kept.set('preflop-seen', '1');
      had = has;
    }).observe(chart, { attributes: true, attributeFilter: ['class'] });
  }
  // GAME: the settings folded under one line that says what the game is
  const form = view.querySelector('#pfl-solve-setup > .pfl-grid2');
  if (!form) return;
  const fold = make('button', { type: 'button', className: 'm-fold' });
  fold.setAttribute('aria-expanded', 'false');
  form.before(fold);
  const value = id => $(id)?.value ?? '';
  let said = '';
  paint = () => {
    const open = view.classList.contains('m-settings');
    const line = gameLine({
      players: value('pfl-players'), stack: value('pfl-stack'), opens: value('pfl-opens'), mult: value('pfl-mult'),
      ante: value('pfl-ante'), rakePct: value('pfl-rakepct'), rakeCap: value('pfl-rakecap'),
    }) || 'Game settings';
    const now = `${open}|${line}`;
    if (now === said) return;
    said = now;
    fold.replaceChildren(make('span', { textContent: line }), make('b', { textContent: open ? 'Hide settings' : 'All settings' }));
    fold.setAttribute('aria-expanded', String(open));
  };
  fold.addEventListener('click', () => { view.classList.toggle('m-settings'); paint(); });
  // A scenario or a saved game fills the form in without an event of its own.
  view.addEventListener('input', paint);
  view.addEventListener('change', () => setTimeout(paint, 0));
  setInterval(() => { if (view.classList.contains('active') && view.dataset.mPart === 'game') paint(); }, 700);
  paint();
}

function setupParts() {
  const view = $('view-setup'), grid = view?.querySelector('.setup-grid');
  if (!grid) return;
  const { bar, show } = partBar(view, [
    ['ranges', 'Ranges', '1'], ['board', 'Board', '2'], ['pot', 'Pot', '3'], ['sizes', 'Sizes', '4'], ['solve', 'Solve', '5'],
  ], { store: 'setup' });
  grid.before(bar);
  // BUILD and SOLVE are on every step; what they say back (the tree's size, the progress) is on the last
  for (const id of ['btn-build', 'btn-solve']) $(id)?.addEventListener('click', () => show('solve'));
  // SEND TO POSTFLOP SETUP brings the ranges, the pot and the stacks: the board is what is left to pick
  let sent = false;
  $('pfl-export')?.addEventListener('click', () => { sent = true; setTimeout(() => { sent = false; }, 8000); });
  new MutationObserver(() => {
    if (sent && view.classList.contains('active')) { sent = false; show('board'); }
  }).observe(view, { attributes: true, attributeFilter: ['class'] });
}

function reportParts() {
  const view = $('view-reports'), layout = view?.querySelector('.reports-layout');
  if (!layout) return;
  const { bar, show } = partBar(view, [['library', 'Library'], ['report', 'Report']], { store: 'reports' });
  layout.before(bar);
  // a report that opens (picked in the library, or a turn or river report asked for in Browse) is the part to show
  const viewers = ['rep-viewer', 'rep-sweep-viewer', 'rep-street-viewer'].map($).filter(Boolean);
  const open = new Map(viewers.map(v => [v, !v.classList.contains('hidden')]));
  const watch = new MutationObserver(list => {
    for (const { target } of list) {
      const now = !target.classList.contains('hidden');
      if (now && !open.get(target)) show('report');
      open.set(target, now);
    }
  });
  for (const v of viewers) watch.observe(v, { attributes: true, attributeFilter: ['class'] });
  // the library's rows open a report too when it is the one already loaded
  $('rep-library')?.addEventListener('click', e => {
    if (e.target instanceof Element && !e.target.closest('.report-delete, input') && viewers.some(v => !v.classList.contains('hidden'))) setTimeout(() => show('report'), 0);
  });
}

// ------------------------------------------------------- the sheets --

/** The hand whose numbers a sheet shows, and the grid it is in. On Browse it
 *  is the current hand: the app takes the pointer to be over it, so HANDS,
 *  SUMMARY and the graph show it too, and it stays the current hand while
 *  its sheet is put away (html.m-sheet-away), until it is tapped again. */
let looked = null;
/** Parts of Browse where a current hand is in the way: while the pointer is
 *  over a hand the app shows that hand in place of FILTERS and BLOCKERS. */
const LETS_GO = ['box-filters', 'box-blockers'];
const sheetAway = () => root.classList.contains('m-sheet-away');
/** What the explanation that is open belongs to (one this file opened). */
let tipOwner = null;

/** The sheet that is open: the app's tooltip, or Browse's popup for a hand. */
function openSheet() {
  const tip = $('tip'), pop = $('hand-pop');
  if (tip?.classList.contains('show')) return tip;
  return pop && !pop.classList.contains('hidden') && pop.offsetHeight ? pop : null;
}

/** Keep the open sheet off what it is about (gesture.js, sheetSide): over the
 *  tabs, or under the top bar when the hand or the "?" is low on the screen.
 *  `fresh`: a new tap, which starts over the tabs again; a scan leaves the
 *  sheet where it is until the finger comes under it. */
function dock(about, fresh = false) {
  const sheet = openSheet();
  if (!sheet || !about?.isConnected) {
    if (!sheet) root.classList.remove('m-sheet-top');
    return;
  }
  const s = sheet.getBoundingClientRect();
  const side = sheetSide({
    side: !fresh && root.classList.contains('m-sheet-top') ? 'top' : 'bottom',
    thing: about.getBoundingClientRect(),
    sheet: { height: s.height, left: s.left, right: s.right },
    area: {
      top: $('topbar')?.getBoundingClientRect().bottom ?? 0,
      bottom: $('m-nav')?.getBoundingClientRect().top ?? window.innerHeight,
    },
  });
  root.classList.toggle('m-sheet-top', side === 'top');
}

function mouse(type, at, { buttons = 0, bubbles = true, x = 0, y = 0 } = {}) {
  at.dispatchEvent(new MouseEvent(type, { bubbles, cancelable: true, view: window, button: 0, buttons, clientX: x, clientY: y }));
}

/** The pointer "arrives" over something, for the app's code that waits for
 *  that, and the news stops there: js/tooltip.js listens on the document and
 *  would open a hover tip of its own 400 ms later, over whatever is there. */
function arrive(target, opts) {
  const halt = e => e.stopPropagation();
  document.body.addEventListener('mouseover', halt);
  mouse('mouseover', target, opts);
  document.body.removeEventListener('mouseover', halt);
}

function showTip(target, fresh = true) {
  const tip = $('tip');
  if (!tip || !target?.dataset.tip) return false;
  // Some tips are only made when the pointer first reaches their owner (the
  // turn and river reports' cells).
  arrive(target);
  // the app's own contract (js/tooltip.js): data-tip is the words, data-tip-html
  // the same as trusted markup built by the app; and a tip for something in
  // an open window (<dialog>) has to be inside that window to show over it
  const host = target.closest('dialog[open]') || document.body;
  if (tip.parentElement !== host) host.appendChild(tip);
  if (target.dataset.tipHtml) tip.innerHTML = target.dataset.tipHtml; else tip.textContent = target.dataset.tip;
  tip.scrollTop = 0;
  tip.classList.add('show');
  tipOwner = target;
  dock(target, fresh);
  return true;
}
const tipShown = () => !!$('tip')?.classList.contains('show');
function hideTip() {
  tipOwner = null;
  $('tip')?.classList.remove('show');
  if (!openSheet()) root.classList.remove('m-sheet-top');
}

/** Show a hand's numbers. Browse has a popup of its own for the hand under
 *  the pointer; every other grid puts them in the cell's data-tip. */
function look(cell, fresh = false, { quiet = false } = {}) {
  const grid = cell.closest('.matrix');
  if (looked && looked.cell !== cell) looked.cell.classList.remove('m-on');
  looked = { cell, grid };
  if (grid.id === 'browse-matrix') {
    if (tipShown()) hideTip();
    // `quiet`: the same hand again after the app drew a new node or view;
    // a sheet that was put away stays away
    if (!quiet) root.classList.remove('m-sheet-away');
    cell.classList.add('m-on');
    mouse('mouseenter', cell, { bubbles: false });  // "the pointer is over this hand": Browse opens its popup
    dock(cell, fresh);
  } else if (showTip(cell, fresh)) {
    cell.classList.add('m-on');
  }
}

/** Every sheet away, and no hand is the current one any more. */
function closeSheets() {
  hideTip();
  if (looked) {
    const { cell, grid } = looked;
    looked = null;
    cell.classList.remove('m-on');
    if (grid.id === 'browse-matrix') mouse('mouseleave', grid, { bubbles: false });  // "the pointer has left the grid"
  }
  root.classList.remove('m-sheet-top', 'm-sheet-away');
}

/** The sheet is sent away by hand (a tap on it, a swipe). An explanation is
 *  gone with it. On Browse the hand stays the current one, so that what is
 *  under the sheet (HANDS, SUMMARY, the graph) can be read for that hand. */
function putAway(sheet) {
  const keepsHand = sheet.id === 'hand-pop' && looked?.grid.id === 'browse-matrix' &&
    !LETS_GO.includes($('view-browse')?.dataset.mPart);
  if (!keepsHand) { closeSheets(); return; }
  root.classList.add('m-sheet-away');
  root.classList.remove('m-sheet-top');
}

function sheets() {
  // A tap on a sheet, or a swipe towards the edge it hangs from, puts it
  // away: down for a sheet over the tabs, up for one under the top bar.
  // (What is under a sheet cannot be seen, so a tap there is not meant for it.)
  let from = null;
  document.addEventListener('touchstart', e => {
    const sheet = e.target instanceof Element ? e.target.closest('#hand-pop, #tip') : null;
    if (!sheet || e.touches.length !== 1) { from = null; return; }
    const atTop = root.classList.contains('m-sheet-top');
    from = {
      sheet, atTop, y: e.touches[0].clientY,
      // text that is scrolled through is not swiped away: only from its end
      atEnd: atTop ? sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 1 : sheet.scrollTop <= 0,
    };
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (!from) return;
    const { sheet, atTop, y, atEnd } = from;
    from = null;
    const moved = e.changedTouches[0].clientY - y;
    const tap = Math.abs(moved) < SLOP;
    if (!tap && !(atEnd && (atTop ? -moved : moved) > 44)) return;
    // no click from the browser after a tap: it would land on whatever the sheet was covering
    if (tap) e.preventDefault();
    putAway(sheet);
  }, { passive: false });
  const tip = $('tip');
  if (tip) {
    // js/tooltip.js puts its tip away when anything on the page scrolls, and
    // the tip's own text is on the page: a long explanation could not be
    // read to its end. What that scroll just hid is shown again.
    tip.addEventListener('scroll', () => { if (tipOwner) tip.classList.add('show'); });
    // The app also puts the tip away when the page scrolls or is pressed. The
    // ring round the hand it was for goes with it. (Looked at a moment later:
    // the line above may have brought the tip back.)
    new MutationObserver(() => {
      setTimeout(() => {
        if (tipShown()) return;
        tipOwner = null;
        if (looked && looked.grid.id !== 'browse-matrix') { looked.cell.classList.remove('m-on'); looked = null; }
        if (!openSheet()) root.classList.remove('m-sheet-top');
      }, 0);
    }).observe(tip, { attributes: true, attributeFilter: ['class'] });
  }
  // Browse shows its popup only while the grid has the pointer. After each
  // new node, and after a change of view (STRAT, EV, whose hands), the same
  // hand's numbers belong in the sheet again.
  const grid = $('browse-matrix');
  if (grid) {
    new MutationObserver(() => {
      if (looked?.grid === grid && !grid.style.opacity && $('hand-pop')?.classList.contains('hidden')) look(looked.cell, false, { quiet: true });
    }).observe(grid, { attributes: true, attributeFilter: ['style'] });
    document.querySelector('#view-browse .browse-top')?.addEventListener('click', () => {
      setTimeout(() => { if (looked?.grid === grid && !grid.style.opacity) look(looked.cell, false, { quiet: true }); }, 60);
    });
  }
}

// ------------------------------------------------------ hand grids --

/** The lock box is open: the hands of Browse's grid are picked for it. */
const picking = () => !!document.querySelector('#view-browse.active #action-list .lock-panel:not(.collapsed)');
/**
 * What a finger does on a grid:
 *  - 'paint': a range editor. Every move is part of the stroke, and the page
 *    does not scroll under it (phone.css: touch-action none).
 *  - 'pick': Browse with the lock box open. A tap picks a hand or lets it
 *    go, a slide picks every hand it crosses; up and down still scrolls,
 *    because the lock box is under the grid.
 *  - 'look': every grid that is read.
 */
const kindOf = grid => {
  if (grid.id === 'range-matrix' || grid.id === 'pfl-paint') return 'paint';
  return grid.id === 'browse-matrix' && picking() ? 'pick' : 'look';
};
const cellAt = (grid, x, y) => {
  // Through a sheet: a finger that scans can come under one, and the sheet
  // only gets out of its way once the hand under it is known.
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest('#hand-pop, #tip')) continue;
    const cell = el.closest('.cell');
    return cell && cell.parentElement === grid ? cell : null;
  }
  return null;
};

function grids() {
  let g = null;   // the finger that is on a grid
  const stop = () => { if (g) clearTimeout(g.timer); g = null; };
  // The app's grids listen for the mouse: a press, the hands the pressed
  // button is dragged over, and the release (on the window).
  const press = () => { g.pressed = true; mouse('mousedown', g.cell, { buttons: 1, x: g.x, y: g.y }); };
  const cross = (cell, x, y) => {
    arrive(cell, { buttons: 1, x, y });                                        // the Setup range editor listens for this one
    mouse('mouseenter', cell, { buttons: 1, bubbles: false, x, y });           // Browse and the model editor for this
  };
  const lift = () => {
    if (!g?.pressed) return;
    g.pressed = false;
    mouse('mouseup', g.cell);
    if (g.grid.id === 'browse-matrix') mouse('mouseleave', g.grid, { bubbles: false });   // nothing is under a pointer any more
  };
  // The model editor copies a hand's mix on a right click: here, a long press.
  const copy = () => {
    g.cell.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, view: window }));
    stop();
  };

  document.addEventListener('touchstart', e => {
    lift();   // a stroke whose end never came
    stop();
    if (e.touches.length !== 1 || !(e.target instanceof Element)) return;
    const cell = e.target.closest('.matrix .cell');
    if (!cell) return;
    const grid = cell.parentElement, t = e.touches[0];
    g = { grid, cell, kind: kindOf(grid), x: t.clientX, y: t.clientY, at: e.timeStamp, held: false, moved: false, pressed: false, copies: false, timer: 0 };
    if (g.kind === 'paint') {
      e.preventDefault();
      // In the model editor a stroke waits for the finger to move or to
      // lift: held still, the finger copies the hand's mix.
      if (grid.id === 'pfl-paint') {
        g.copies = true;
        g.timer = setTimeout(() => { if (g && !g.pressed) copy(); }, PRESS_MS);
      } else press();
    } else {
      g.timer = setTimeout(() => {
        if (!g) return;
        g.held = g.moved = true;
        if (g.kind === 'pick') press(); else look(g.cell, true);
      }, HOLD_MS);
    }
  }, { passive: false, capture: true });

  document.addEventListener('touchmove', e => {
    if (!g) return;
    const t = e.touches[0];
    const what = fingerMove({ paints: g.kind === 'paint', dx: t.clientX - g.x, dy: t.clientY - g.y, held: g.held });
    if (what === 'scroll') { stop(); return; }
    const cell = cellAt(g.grid, t.clientX, t.clientY);
    if (what === 'still') return;
    e.preventDefault();
    if (g.kind === 'look') {
      clearTimeout(g.timer);
      if (!g.moved) { g.moved = true; look(g.cell, true); }
      if (cell && cell !== g.cell) { g.cell = cell; look(cell); }
      return;
    }
    // a stroke: it starts on the hand the finger came down on
    if (!cell || (cell === g.cell && g.pressed)) return;
    // in the model editor a finger that only trembles is still held: it may be a long press
    if (g.copies && !g.pressed && cell === g.cell && Math.hypot(t.clientX - g.x, t.clientY - g.y) < SLOP) return;
    clearTimeout(g.timer);
    if (!g.pressed) { g.moved = true; press(); }
    if (cell !== g.cell) { g.cell = cell; cross(cell, t.clientX, t.clientY); }
  }, { passive: false, capture: true });

  document.addEventListener('touchend', e => {
    if (!g) return;
    if (g.kind !== 'look') {
      e.preventDefault();                          // or the browser follows with a mouse press of its own
      // A long press is told by the clock, not by whether its timer has had
      // its turn: on a busy page the finger can lift before the timer runs.
      if (g.copies && !g.pressed && e.timeStamp - g.at >= PRESS_MS) { copy(); return; }
      if (!g.pressed) press();                     // a tap: one hand
      lift();
    } else {
      // A tap, or the end of a scan. No mouse events from the browser after
      // it: Browse's own press would pick the hand for the lock box, and
      // js/tooltip.js closes a tip on any press.
      e.preventDefault();
      if (!g.moved) {
        // the hand whose sheet is open: let go of it; one whose sheet was put away: the sheet again
        const open = looked?.cell === g.cell && (g.grid.id === 'browse-matrix' ? !sheetAway() : tipShown());
        if (g.grid.id !== 'browse-matrix') g.cell.click();   // whatever else the app does on a click
        if (open) closeSheets(); else look(g.cell, true);
      }
    }
    stop();
  }, { passive: false, capture: true });

  document.addEventListener('touchcancel', () => { lift(); stop(); }, { capture: true });

  // phone.css has to know which grids are painted (touch-action is read when
  // the finger comes down), and when Browse's hands are being picked.
  const mark = () => {
    const picks = picking();
    // the lock box opens: its hands are picked now, none is looked at
    if (picks && !root.classList.contains('m-picking') && looked?.grid.id === 'browse-matrix') closeSheets();
    root.classList.toggle('m-picking', picks);
    for (const grid of document.querySelectorAll('.matrix')) grid.classList.toggle('m-paints', kindOf(grid) === 'paint');
  };
  new MutationObserver(mark).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  mark();
}

// ---------------------------------------------------- explanations --

const CONTROL = 'button:not(.info-dot), a[href], input, select, textarea, label, summary';

function tips() {
  const tipOf = el => (el instanceof Element ? el.closest('[data-tip]') : null);
  const opensOnTap = t => tipOnTap({
    dot: t.classList.contains('info-dot'),
    control: t.matches(CONTROL) || !!t.closest(CONTROL) || !!t.querySelector(CONTROL),
    cursor: getComputedStyle(t).cursor,
  });
  let f = null;          // the finger that is on something with an explanation
  let swallow = false;   // a long press opened one: the tap that ends it does nothing
  const stop = () => { if (f) clearTimeout(f.timer); f = null; };

  document.addEventListener('touchstart', e => {
    stop();
    swallow = false;
    const inSheet = e.target instanceof Element && e.target.closest('#tip, #hand-pop');
    const t = tipOf(e.target);
    // a touch anywhere else puts an explanation away; a hand's numbers stay until the hand is let go
    if (!inSheet && !(e.target instanceof Element && e.target.closest('.matrix'))) {
      if (!looked || looked.grid.id !== 'browse-matrix') { hideTip(); if (looked) closeSheets(); }
      else hideTip();
    }
    if (!t || inSheet || e.touches.length !== 1 || t.closest('.matrix')) return;
    const at = e.touches[0];
    f = { t, x: at.clientX, y: at.clientY, at: e.timeStamp, tap: opensOnTap(t), timer: 0 };
    if (!f.tap) f.timer = setTimeout(() => { if (f && showTip(f.t)) swallow = true; }, PRESS_MS);
  }, { passive: true, capture: true });

  document.addEventListener('touchmove', e => {
    if (!f) return;
    const at = e.touches[0];
    if (Math.hypot(at.clientX - f.x, at.clientY - f.y) >= SLOP) stop();
  }, { passive: true, capture: true });

  document.addEventListener('touchend', e => {
    if (swallow) { e.preventDefault(); stop(); return; }
    // (a long press by the clock: its timer may not have had its turn on a busy page)
    if (f && (f.tap || e.timeStamp - f.at >= PRESS_MS)) {
      // nothing else happens on a tap here, and the mouse events a browser
      // sends after it would close the tip again (js/tooltip.js)
      if (showTip(f.t)) e.preventDefault();
    }
    stop();
  }, { passive: false, capture: true });
  document.addEventListener('touchcancel', stop, { capture: true });
}

// ------------------------------------------------- words for a mouse --

/** Two lines of the app tell the reader to hover. They are text on the page
 *  (not explanations behind a press), so here they say what a finger does.
 *  Should the app word them differently one day, they are left as they are. */
function words() {
  const lines = [
    ['pfl-gridcap', 'Hover a hand for exact numbers.', 'Tap a hand for exact numbers.'],
    ['hands-content', 'hover a hand in the matrix — click to pin', 'Tap a hand in the chart. It stays here until you tap it again.'],
  ];
  for (const [id, from, to] of lines) {
    const box = $(id);
    if (!box) continue;
    const fix = () => {
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (n.data.includes(from)) n.data = n.data.replace(from, to);
      }
    };
    new MutationObserver(fix).observe(box, { childList: true, subtree: true, characterData: true });
    fix();
  }
}

// --------------------------------------------------------- first visit --

/** Once: the one thing about this page nobody would guess. */
function hint() {
  const KEY = 'gtopen.m.hint';
  try { if (localStorage.getItem(KEY)) return; } catch { return; }
  const box = make('div', { id: 'm-hint' });
  box.setAttribute('role', 'status');
  box.append(
    make('span', { textContent: 'Tap a hand for its numbers. Press and hold a setting or a button to read what it does.' }),
    make('button', { type: 'button', textContent: 'OK' }),
  );
  const done = () => { box.remove(); try { localStorage.setItem(KEY, '1'); } catch { /* shown again next time */ } };
  box.querySelector('button').addEventListener('click', done);
  document.body.appendChild(box);
}

// --------------------------------------------------------------- start --

function start() {
  buildNav();
  buildAbout();
  browseParts();
  preflopParts();
  setupParts();
  reportParts();
  sheets();
  grids();
  tips();
  words();
  hint();
}

start();
