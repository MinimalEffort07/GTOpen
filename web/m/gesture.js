// What a finger on the phone page means (web/m/). The rules only: there is no
// page in this file, so node can test it (tools/test_phone.mjs). phone.js
// turns the answers into what the app's mouse code expects.

/** How far a finger may wander and still be a tap, in CSS pixels. */
export const SLOP = 10;
/** Held this long without moving on a grid that is read: the finger scans. */
export const HOLD_MS = 220;
/** Held this long on a setting or a button: its explanation, and no click. */
export const PRESS_MS = 480;

/**
 * What a moving finger on a hand grid is doing.
 *
 * A grid that is painted or picked from (`paints`: a range editor, the hands
 * of the lock box) takes every move as part of the stroke. A grid that is
 * read has to share the finger with the page: a move sideways scans along
 * the hands at once, a move up or down scrolls, and a finger first held
 * still for HOLD_MS scans in any direction.
 *
 * `dx`, `dy`: how far the finger is from where it came down; `held`: it had
 * stayed put for HOLD_MS. Returns 'stroke', 'scan', 'scroll', or 'still'
 * (inside SLOP: nothing yet).
 */
export function fingerMove({ paints = false, dx = 0, dy = 0, held = false } = {}) {
  if (paints) return 'stroke';
  if (held) return 'scan';
  if (Math.hypot(dx, dy) < SLOP) return 'still';
  return Math.abs(dx) > Math.abs(dy) ? 'scan' : 'scroll';
}

/**
 * Does a tap on something with an explanation (`data-tip`) open it?
 *
 * Yes when explaining is all the thing does: a "?" dot, a number, a line of
 * status. No when the tap already means something else (a button, a field,
 * a row that can be chosen: the app gives those the pointing-hand cursor);
 * there the explanation is on a long press, PRESS_MS.
 *  - `dot`: the app's "?" button (.info-dot)
 *  - `control`: a button, link, field, label or <summary>, or inside one
 *  - `cursor`: the computed CSS cursor of the thing
 */
export function tipOnTap({ dot = false, control = false, cursor = '' } = {}) {
  if (dot) return true;
  if (control) return false;
  return cursor !== 'pointer';
}

/**
 * Which end of the screen a sheet docks at, so that it does not cover what it
 * is about (a hand, a "?"): 'bottom', over the tabs, or 'top', under the top
 * bar.
 *
 * A sheet is at the bottom unless the thing would lie under it there and
 * would not at the top. A sheet that is already at the top (`side`, while a
 * finger scans from hand to hand) stays there until the thing would lie under
 * it, so that it does not jump about at the middle of the screen.
 *  - `thing`: top, bottom, left, right of what the sheet is about
 *  - `sheet`: its height, and its left and right edges
 *  - `area`: top and bottom of the room between the two bars
 * All in CSS pixels of the window.
 */
export function sheetSide({ side = 'bottom', thing, sheet, area } = {}) {
  if (!thing || !sheet || !area || !(sheet.height > 0)) return 'bottom';
  // a sheet beside the thing (a phone on its side) covers it at neither end
  if (thing.right <= sheet.left || thing.left >= sheet.right) return 'bottom';
  const GAP = 6;
  const underBottom = thing.bottom > area.bottom - sheet.height - GAP;
  const underTop = thing.top < area.top + sheet.height + GAP;
  if (side === 'top') return underTop && !underBottom ? 'bottom' : 'top';
  return underBottom && !underTop ? 'top' : 'bottom';
}

/** A tab of the desktop header ("3 · POSTFLOP REPORTS") as a word for the
 *  phone's bar, for a tab this page has no name for yet. */
export function navLabel(text) {
  const words = String(text || '').replace(/^\s*\d+\s*[·.:-]\s*/, '').trim().split(/[\s/]+/).filter(Boolean);
  const word = words[words.length - 1] || '';
  return word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : '';
}

/**
 * The lines of the Preflop Lab's game in a few words, from its form:
 * "6 players · 100 bb · open 2.5 · 3-bet 3x · rake 5% cap 3". Fields that
 * are empty or zero are left out; `f` holds the form's values as strings.
 */
export function gameLine(f = {}) {
  const num = v => (v === '' || v == null || Number.isNaN(+v) ? null : +v);
  const out = [];
  const players = num(f.players), stack = num(f.stack);
  if (players) out.push(`${players} players`);
  if (stack) out.push(`${stack} bb`);
  if (String(f.opens || '').trim()) out.push(`open ${String(f.opens).trim()}`);
  if (String(f.mult || '').trim()) out.push(`3-bet ${String(f.mult).trim()}x`);
  const ante = num(f.ante);
  if (ante) out.push(`ante ${ante}`);
  const rake = num(f.rakePct), cap = num(f.rakeCap);
  if (rake) out.push(`rake ${rake}%${cap ? ` cap ${cap}` : ''}`);
  else if (rake === 0) out.push('no rake');
  return out.join(' · ');
}
