/* =============================================================================
   router.js  -  decides which "page" is showing
   -----------------------------------------------------------------------------
   The whole site is ONE html file (index.html). Each page is a <main class="view">
   block, and only one is visible at a time. The visible one is chosen by the part
   of the web address after the "#", for example:

        index.html#services          -> Services page
        index.html#news/some-slug    -> an article
        index.html#admin/inventory   -> admin dashboard, Inventory screen
        index.html#platform          -> customer portal

   route() reads that address and sets  <body data-view="...">.  The CSS in
   style.css then shows the matching page (see "[data-view=...]" rules there).
   route() runs again every time the address changes (see main.js).
   ============================================================================= */

// Titles shown in the browser tab for the company pages
const PAGE_TITLES = { services: 'Services', process: 'Process', facilities: 'Facilities' };

// Pages that are a plain <main id="..."> with the same name as the address
const SIMPLE_PAGES = ['platform', 'login', 'newsroom', 'services', 'process', 'facilities'];

// Screens inside the admin dashboard (read from the sidebar links in index.html)
const ADMIN_SCREENS = $$('#adnav a').map((a) => a.dataset.view);

// ---- Admin dashboard: show one screen, highlight its sidebar link, set the heading
function showAdminScreen(name) {
  $$('#adv .pane').forEach((pane) => (pane.hidden = pane.dataset.pane !== name));
  $$('#adnav a').forEach((link) => {
    const active = link.dataset.view === name;
    link.classList.toggle('on', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const pane = $('#adv .pane:not([hidden])');
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('#adT').textContent = pane.dataset.title;
  $('#adS').textContent = pane.dataset.sub === 'today' ? today : pane.dataset.sub;
  return pane.dataset.title;
}

// ---- Customer portal: show one tab (Catalog / My orders / Insights)
function showPortalTab(name) {
  $$('#cuv .pane').forEach((pane) => (pane.hidden = pane.dataset.pane !== name));
  $$('#cuTabs button').forEach((button) => button.setAttribute('aria-pressed', button.dataset.tab === name));
  drawCharts();   // charts can only be measured/drawn once their box is visible
}

// ---- The router itself
function route() {
  const hash = location.hash.slice(1) || 'home';
  const articleMatch = hash.match(/^news\/([\w-]+)$/);
  const article = articleMatch && ARTS.find((a) => a.slug === articleMatch[1]);

  let view;         // which <main> to show
  let adminScreen;  // which admin screen (only for the admin dashboard)

  if (article) {
    view = 'article';
    renderArticle(article);
  } else if (/^admin(\/[a-z]+)?$/.test(hash)) {
    // the dashboard is only for admins: everyone else is sent to the login page
    if (!(user && user.role === 'admin')) {
      $('#role').textContent = 'Log in with an admin account to open the dashboard.';
      location.replace('#login');
      return;
    }
    view = 'admin';
    const asked = hash.split('/')[1];
    adminScreen = ADMIN_SCREENS.includes(asked) ? asked : 'overview';
  } else if (SIMPLE_PAGES.includes(hash)) {
    view = hash;
  } else if (['home', 'news', 'contact'].includes(hash)) {
    view = 'home';   // #news and #contact are sections further down the home page
  } else {
    view = 'nf';     // anything else: the 404 page
  }

  B.dataset.view = view;   // <- this one line is what switches the page (CSS does the rest)
  setMenu(false);          // close the full-screen menu after any navigation

  let title = 'StockPulse: warehousing and inventory';
  if (view === 'admin') title = showAdminScreen(adminScreen) + ' | StockPulse admin';
  else if (article) title = article.title + ' | StockPulse';
  else if (PAGE_TITLES[view]) title = PAGE_TITLES[view] + ' | StockPulse';
  document.title = title;

  if (view === 'login') { newCaptcha(); lockUI(); }   // a fresh captcha every time the login page opens
  drawCharts();                                       // (does nothing unless a chart is on screen)

  // scroll: to the named section for #news / #contact, otherwise to the top
  const section = view === 'home' ? $('#home #' + CSS.escape(hash)) : null;
  if (section) section.scrollIntoView();
  else scrollTo({ top: 0, behavior: 'instant' });
  scrollSpy();
}
