// GTOpen on a phone: the page at /m/.
//
// The phone page is the desktop page with other clothes on. This file loads
// /index.html, changes a few tags in it (phonePage, below) and writes the
// result as this page, so the app that runs here is the very code the desktop
// runs: every tab, every setting, every new feature. What differs is in two
// files the changed page loads after the app's own: phone.css (the layout for
// a narrow upright screen) and phone.js (touch in place of the mouse).
//
// Nothing in web/ outside this folder knows about the phone page, so an
// update of GTOpen never has to be merged with it.
//
// A plain script, not a module: it has to run before there is a page.
// Test: node tools/test_phone.mjs
(function (root) {
  // viewport-fit=cover: the page reaches under the notch and the home bar, and
  // phone.css keeps its bars clear of them (env(safe-area-inset-*)).
  var VIEWPORT = 'width=device-width, initial-scale=1, viewport-fit=cover';

  // What a phone needs in <head>. The paths start at the site's root: the
  // changed page reads every address from there (<base>, below).
  var HEAD = [
    '<meta name="theme-color" content="#141414">',
    '<meta name="apple-mobile-web-app-capable" content="yes">',
    '<meta name="mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
    '<meta name="apple-mobile-web-app-title" content="GTOpen">',
    '<link rel="apple-touch-icon" href="m/icon-180.png">',
    '<link rel="manifest" href="m/manifest.webmanifest">',
    '<link rel="stylesheet" href="m/phone.css">',
  ].join('\n');

  /** The desktop page's HTML, changed into the phone page's. */
  function phonePage(html) {
    var out = String(html);
    // The desktop page's own answer to a small screen is to shrink itself on
    // tablets (js/viewport.js). Here the layout is the phone's at any size.
    out = out.replace(/<script\b[^>]*\bsrc="\/?js\/viewport\.js"[^>]*>\s*<\/script>[ \t]*\n?/i, '');
    // html.m is what every rule of phone.css hangs on.
    out = out.replace(/<html\b([^>]*)>/i, function (all, attrs) {
      return /\bclass="/.test(attrs)
        ? '<html' + attrs.replace(/\bclass="/, 'class="m ') + '>'
        : '<html' + attrs + ' class="m">';
    });
    var viewport = '<meta name="viewport" content="' + VIEWPORT + '">';
    var had = false;
    out = out.replace(/<meta\b[^>]*\bname="viewport"[^>]*>/i, function () { had = true; return viewport; });
    // The page is shown at /m/ but written for /: its own addresses
    // (css/app.css, js/app.js) are read from the root.
    out = out.replace(/<head\b[^>]*>/i, function (all) {
      return all + '\n<base href="/">' + (had ? '' : '\n' + viewport);
    });
    out = out.replace(/<\/head>/i, HEAD + '\n</head>');
    // After the app's own script: module scripts run in the order they are
    // written, so phone.js finds the page the app has set up.
    out = out.replace(/<\/body>/i, '<script type="module" src="m/phone.js"></script>\n</body>');
    return out;
  }

  function fail() {
    var box = root.document.getElementById('m-wait');
    if (!box) return;
    box.textContent = 'GTOpen did not answer. Is it running on the computer?';
    var again = root.document.createElement('button');
    again.type = 'button';
    again.textContent = 'Try again';
    again.addEventListener('click', function () { root.location.reload(); });
    box.appendChild(again);
  }

  function start() {
    root.fetch('/index.html', { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then(function (html) {
        var doc = root.document;
        doc.open();
        doc.write(phonePage(html));
        doc.close();
      })
      .catch(fail);
  }

  root.GTOpenPhone = { VIEWPORT: VIEWPORT, phonePage: phonePage };
  if (root.document && root.fetch) start();
})(typeof window !== 'undefined' ? window : globalThis);
