# The phone page

The page at `/m/`: how it is made from the desktop page, what a finger does on it, what it needs from the app and how to check it. Part of the notes for agents; the rules for every change are in [AGENTS.md](../../AGENTS.md)

## What it is

THE PHONE PAGE (`web/m/`, Min, 2027-01-02: "I want all the functionality" on
an iPhone; the old page on a phone could not show a hand's numbers, scrolled
too much, had text and buttons too small, and starting a solve was fiddly) is
the desktop page with a phone layer on top, not a second app. `/m/` loads
`/index.html`, changes a few tags (`phonePage` in `web/m/shell.js`) and
writes the result as its own page, so every tab, setting and new feature of
the app is on the phone the day it is on the desktop. The layer is two files
the changed page loads after the app's own: `phone.css` (the layout) and
`phone.js` (touch in place of the mouse).

Nothing outside `web/m/` knows about the phone page, and no file of the
desktop page was changed for it. Keep it so: an update from upstream then
never has to be merged with it. The desktop page, and what a phone gets at
`/` (the narrow-window rules of `app.css`, `viewport.js`), are as they were.
My Hands, the live hand and Practice have phone layouts of their own in
`app.css` ([my-hands.md](my-hands.md), "The phone"); the phone page leaves
them alone and only puts its two bars round them.

What `phonePage` changes: `class="m"` on `<html>` (every rule of `phone.css`
hangs on `html.m`), the viewport tag (`viewport-fit=cover`: the page reaches
under the notch and the home bar, `phone.css` keeps clear with
`env(safe-area-inset-*)`), `js/viewport.js` taken out, `<base href="/">` so
the page's own addresses are read from the root, and the phone's tags,
styles and script added. Because of `<base>`: no `href="#..."` link in
`index.html` and no `pushState` in the app, or the page would leave `/m/`.
The test checks both.

The files are read from disk like the rest of `web/`, so a `git pull` brings
a new phone page without a restart, and it needs nothing new from the
server. Add to Home Screen on an iPhone starts it at `/m/` with no browser
bars (`manifest.webmanifest`, the `apple-*` tags, `icon-*.png`). It needs
Safari 15.4 or newer (`:has()`, `dvh`).

## The layout

- The six tabs are a bar at the bottom (`#m-nav`, made from `#tabs .tab`; it
  presses the app's own tabs). The top bar keeps the mark, the status pill
  and the solve button; the version, Share solves and a link to the desktop
  page are behind the mark (`#m-about`). Each tab keeps its own scroll place.
- One part of a screen at a time (`partBar` in `phone.js`: a bar of names,
  the part shown is `data-m-part` on the view, `phone.css` hides the rest).
  Browse: ACTIONS, the six tabs of the hands box, GRAPH. Preflop Lab:
  RANGES, GAME, PLAYERS; it opens on RANGES once a game is there, and GAME
  folds the settings under one line that says what the game is (`gameLine`).
  Setup/Solve: five steps, with BUILD and SOLVE fixed over the tabs on every
  step. Reports: LIBRARY and REPORT; a report that opens shows REPORT.
- Hand grids run from edge to edge. Fields are 16 px (under that an iPhone
  zooms in on a tapped field), buttons 40 px high.
- A phone on its side is not what the page is made for, but it stays usable:
  the grid keeps its upright width at the left and the sheet is beside it.

## A finger on a hand grid

The app's grids listen for the mouse. `phone.js` listens for touches on the
document and sends the app the mouse events it waits for; the rules are in
`web/m/gesture.js`, which has no page in it so node can test it. Three kinds
of grid (`kindOf`):

- `paint` (`#range-matrix`, the model editor's `#pfl-paint`): every move is a
  stroke and the page does not scroll under it (`touch-action: none`, class
  `m-paints`). Sent: `mousedown` on the first hand, `mouseover` and
  `mouseenter` with the button held on each hand crossed, `mouseup`. In the
  model editor a finger held still copies the hand's mix (the editor's right
  click, `contextmenu`).
- `pick` (Browse while the lock box is open): a tap picks a hand or lets it
  go, a slide picks what it crosses, up and down still scrolls.
- `look` (every grid that is read): a tap shows the hand's numbers, a slide
  sideways scans from hand to hand, a slide up or down scrolls, and a finger
  held still for a moment scans in any direction.

A long press is told by the clock when the finger lifts, not only by its
timer: on a busy page the finger lifted before the timer ran and the press
counted as a tap (it painted the hand it should have copied).

Strokes must not reach `js/tooltip.js`: a `mouseover` that got to the
document opened a hover tip 400 ms later, which lay over the grid as a sheet
and took the next taps. `arrive()` stops the event at `<body>`.

## The sheet

A hand's numbers and every explanation show in a sheet: the app's own popup
(`#hand-pop`, Browse) and its tooltip (`#tip`, everything else), which
`phone.css` docks over the tabs. `phone.js` fills `#tip` itself by the
contract at the top of `js/tooltip.js` (`data-tip`, `data-tip-html`, inside
an open `<dialog>`), and first lets the pointer "arrive" so that tips made
on the first hover exist.

- The sheet keeps off what it is about (`sheetSide`): over the tabs, or under
  the top bar when the hand or the "?" would lie under it. During a scan it
  stays where it is until the finger comes under it. It is never taller than
  half the room between the bars, less a hand's height, so one of the two
  places is always free.
- A tap on the sheet, or a swipe towards the edge it hangs from, puts it
  away. What a sheet covers cannot be seen, so a tap there is never meant
  for what is under it, and no click follows it.
- Browse has a current hand: the one that was tapped, with a white ring
  (`.m-on`). The app is told the pointer is over it (`mouseenter`), so HANDS,
  SUMMARY and the graph show it, and it stays current while its sheet is put
  away (`html.m-sheet-away`) and over a change of node or view, until it is
  tapped again. It is let go when FILTERS or BLOCKERS opens and when its
  sheet is put away there: while the pointer is over a hand the app shows
  that hand in place of those two boxes. A tap in look mode never presses
  the hand: the app's press would pick it for the lock box.
- `js/tooltip.js` hides its tip when anything scrolls, the tip's own text
  included; a long explanation is shown again at once so it can be read to
  its end.

Explanations: a tap opens the tip of a "?" and of anything that only
explains (a number, a line of status: not a control and not a pointer
cursor, `tipOnTap`); on a button, a field or a label a long press does, and
the click that would follow is swallowed.

Two lines of the app say "hover" as text on the page; `words()` in
`phone.js` rewords them for a finger. The test checks the app still has
them.

## What it needs from the app

The layer reaches the app only through what the page shows: ids, classes,
`data-tip`, and the mouse events above. When one of these changes in the
app, follow it in `web/m/`:

- the ids `phone.js` names and a few classes (`node tools/test_phone.mjs`
  lists them from `phone.js` and fails when `index.html` loses one);
- the six tabs (a new tab gets a name from its label and a plain icon until
  `ICON` and `NAME` in `phone.js` have one);
- which events a grid listens for (`buildMatrix` in `browse.js`,
  `range_editor.js`, `buildPaintGrid` in `preflop_lab.js`);
- a new box or screen is laid out by `app.css` as in a narrow window until
  `phone.css` has rules for it. That is usable, not broken: look at it on a
  phone and add what it needs.

## Checks

`node tools/test_phone.mjs`: `phonePage` against the real `index.html`, the
page's files, the ids and tabs the layer uses, that every rule of
`phone.css` starts with `html.m`, and the rules of `gesture.js`.

By eye, in a browser's phone view at 390 x 844 with touch on, after a change
here or to the markup of a screen: each tab and each part; a tap, a scan and
a low hand (the sheet goes to the top) in Browse and the Preflop Lab;
painting in Setup and in a player model; picking with the lock box open; a
solve started from Setup and from the Lab; a report opened from the library
and from Browse; a long press on a button. Up to 2027-01-02 it was only
looked at in Chromium's phone view, not on an iPhone: note here what a real
one shows.

## Reaching it from the phone

GTOpen listens on the computer itself unless `GTOPEN_HOST` is set, and its
API has no password ([technical_reference.md](../technical_reference.md)).
The phone has to reach it over a network you trust: a VPN between the two
(for example `tailscale serve --bg 3737` on the computer, which leaves
GTOpen on 127.0.0.1) rather than `GTOPEN_HOST=0.0.0.0` on shared Wi-Fi.
