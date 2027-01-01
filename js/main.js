/* =============================================================================
   main.js  -  start-up: connects the pieces together
   -----------------------------------------------------------------------------
   Script order in index.html (each file can use the ones above it):
     helpers.js    shortcuts: $  $$  B  esc  num
     articles.js   the newsroom articles (data)
     charts.js     the two line charts
     newsroom.js   builds article cards / article pages
     auth.js       login form, captcha, sign-in state
     router.js     which page is showing
     main.js       <- this file: menu, forms, tabs, video, and the first start-up
     effects.js    scroll animations (runs last)
   ============================================================================= */

/* ---- 1. The full-screen menu (the burger button in the header) ---- */
function setMenu(open) {
  B.classList.toggle('open', open);               // CSS shows the menu when <body> has class "open"
  $('#burger').setAttribute('aria-expanded', open);
}
$('#burger').onclick = () => setMenu(!B.classList.contains('open'));
$('#menu').onclick = (e) => { if (e.target.closest('a')) setMenu(false); };   // choosing a link closes it
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---- 2. PRESENTATION MODE: the action buttons are for looks only ----
   The admin dashboard and the customer portal contain forms, "Add", "Export",
   "Place order" buttons and so on. In this version they deliberately do NOT do
   anything: there is no code behind them. We only make sure that pressing
   Enter inside one of those forms does not reload the page. */
document.addEventListener('submit', (e) => e.preventDefault());

/* ---- 3. Things that DO work: navigation ---- */

// Dashboard tiles/buttons marked data-goto="inventory" jump to that admin screen
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-goto]');
  if (target) location.hash = 'admin/' + target.dataset.goto;
});

// Customer portal tabs: Catalog / My orders / Insights
$('#cuTabs').onclick = (e) => {
  const button = e.target.closest('button');
  if (button) showPortalTab(button.dataset.tab);
};

// "Request a quote" form on the home page: it only shows a message (nothing is sent)
$('#quote').onsubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  let ok = true;
  form.querySelectorAll('input[required]').forEach((input) => {
    const value = input.value.trim();
    let msg = '';
    if (!value) msg = input.type === 'email' ? 'Enter your email.' : 'This field is required.';
    else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) msg = 'Enter a valid email, such as name@example.com.';
    let err = input.nextElementSibling;
    if (!err || !err.classList.contains('ferr')) {
      err = document.createElement('span');
      err.className = 'err ferr';
      err.setAttribute('role', 'alert');
      input.after(err);
      input.addEventListener('input', () => { err.textContent = ''; input.removeAttribute('aria-invalid'); });
    }
    err.textContent = msg;
    input.toggleAttribute('aria-invalid', !!msg);
    if (msg) ok = false;
  });
  if (!ok) { $('#sent').textContent = ''; form.querySelector('[aria-invalid]').focus(); return; }
  form.reset();
  $('#sent').textContent = 'Demo only: nothing was sent.';
};

/* ---- 4. Hero video: autoplay, plus a Pause/Play button ---- */
const heroVideo = $('.hero video');
const videoButton = $('#vtoggle');
let pausedByUser = false;
const updateVideoLabel = () => {
  const playing = !heroVideo.paused;
  videoButton.textContent = playing ? 'Pause video' : 'Play video';
  videoButton.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
};
if (reducedMotion) { heroVideo.autoplay = false; heroVideo.pause(); }   // respect "reduce motion"
videoButton.onclick = () => {
  if (heroVideo.paused) { pausedByUser = false; heroVideo.play().catch(() => {}); }
  else { pausedByUser = true; heroVideo.pause(); }
};
['play', 'pause'].forEach((name) => heroVideo.addEventListener(name, updateVideoLabel));
updateVideoLabel();
// some browsers block autoplay until the visitor interacts: start the video on the first touch/key/scroll
['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach((name) =>
  addEventListener(name, () => { if (heroVideo.paused && !pausedByUser && !reducedMotion) heroVideo.play().catch(() => {}); },
    { once: true, passive: true })
);

/* ---- 5. Start ---- */
renderLists();                          // build the article cards (newsroom.js)
addEventListener('hashchange', route);  // run the router whenever the address changes (router.js)
session();                              // show the right header link for the signed-in state (auth.js)
route();                                // show the page that matches the current address
