/* =============================================================================
   helpers.js  -  tiny shortcuts used by every other script
   -----------------------------------------------------------------------------
   Loaded FIRST. The other files rely on the names defined here.
   ============================================================================= */

// $('#menu')  finds ONE element on the page by its CSS selector
const $ = (selector) => document.querySelector(selector);

// $$('.card') finds ALL matching elements and gives back a normal list
const $$ = (selector) => [...document.querySelectorAll(selector)];

// the <body> element. We put a "data-view" attribute on it to say which page is
// showing, and the CSS shows/hides each page based on that (see style.css).
const B = document.body;

// true if the visitor asked their device to reduce animation
const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;

// makes text safe to put inside HTML (stops "<" in a title being treated as code)
const esc = (text) =>
  String(text == null ? '' : text).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

// 12345 -> "12,345"
const num = (n) => new Intl.NumberFormat('en-US').format(n);
