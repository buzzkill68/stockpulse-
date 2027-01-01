/* =============================================================================
   features.js  -  light/dark button, order tracker, quote calculator, sites map, portal search, back-to-top, skip link
   Everything is demo data in the browser: nothing is sent anywhere.
   ============================================================================= */
(() => {
  /* ---- 1. Light / dark button (the choice is remembered on this device) ---- */
  const root = document.documentElement;
  $('#theme').onclick = () => {
    const isDark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = isDark ? 'light' : 'dark';
    try { localStorage.setItem('sp-theme', root.dataset.theme); } catch (e) {}
  };

  /* ---- 2. Order tracker: [step reached (1-5), message] for each demo order ---- */
  const ORDERS = {
    'SP-1042': [5, 'Delivered on 28 December.'],
    'SP-1043': [4, 'Left our dock today and arrives tomorrow.'],
    'SP-1044': [3, 'Packed and waiting for the carrier.'],
    'SP-1045': [2, 'Being picked from the racks.'],
    'SP-1046': [1, 'Received at the dock and booked in.'],
  };
  $('#trackForm').onsubmit = (e) => {
    e.preventDefault();
    const id = $('#trackId').value.trim().toUpperCase();
    const order = ORDERS[id];
    $('#trackSteps').hidden = !order;
    $('#trackMsg').textContent = !id
      ? 'Type an order number first, for example SP-1043.'
      : order ? id + ': ' + order[1] : 'No order found for "' + id + '". Try SP-1043.';
    if (!order) return;
    $$('#trackSteps li').forEach((li, i) => {
      li.classList.toggle('done', i < order[0]);
      li.classList.toggle('now', i === order[0] - 1);
      li.style.animationDelay = i * 0.15 + 's';
    });
  };

  /* ---- 3. Quote calculator: $2.50 handling + $0.60 per day, for each pallet ---- */
  const calc = () => {
    const pallets = +$('#pal').value, days = +$('#day').value;
    $('#palN').textContent = pallets;
    $('#dayN').textContent = days;
    $('#est').textContent = '$' + num(Math.round(pallets * (2.5 + 0.6 * days)));
  };
  $('#pal').oninput = $('#day').oninput = calc;
  $('#quote').addEventListener('reset', () => setTimeout(calc));   // the form clears itself after sending
  calc();

  /* ---- 4. Sites map: tap a pin to open it (hover and keyboard focus work in CSS) ---- */
  $$('.pin').forEach((pin) => {
    pin.onclick = () => {
      const wasOpen = pin.classList.contains('on');
      $$('.pin').forEach((p) => p.classList.remove('on'));
      pin.classList.toggle('on', !wasOpen);
    };
  });

  /* ---- 5. Portal catalog search: type to filter the rows, or pick a category ---- */
  const rows = $$('#cuRows tr');
  const none = document.createElement('tr');
  none.hidden = true;
  none.innerHTML = '<td colspan="5">No items match your search.</td>';
  $('#cuRows').append(none);
  const filterRows = () => {
    const text = $('#q').value.trim().toLowerCase(), cat = $('#pc').value;
    let shown = 0;
    rows.forEach((row) => {
      const hit = row.cells[0].textContent.toLowerCase().includes(text) && (!cat || row.cells[1].textContent.trim() === cat);
      row.hidden = !hit;
      if (hit) shown++;
    });
    none.hidden = shown > 0;
  };
  $('#q').oninput = $('#pc').onchange = filterRows;

  /* ---- 6. Back-to-top button, and a "Get a quote" button on phones ---- */
  const toTop = $('#totop'), quoteBtn = $('#sq');
  addEventListener('scroll', () => { toTop.hidden = scrollY < 700; }, { passive: true });
  toTop.onclick = () => scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  // shown after the first screen, hidden while a quote form, quote banner or the footer is on screen
  const nearby = new Set();
  const showQuote = () => quoteBtn.classList.toggle('gone', scrollY < 500 || nearby.size > 0);
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? nearby.add(e.target) : nearby.delete(e.target)));
    showQuote();
  });
  $$('#contact, .band, footer').forEach((el) => watcher.observe(el));
  addEventListener('scroll', showQuote, { passive: true });
  quoteBtn.onclick = (e) => {
    e.preventDefault();
    if (location.hash === '#contact') $('#contact').scrollIntoView();   // already on that address: just scroll
    else location.hash = 'contact';
  };

  /* ---- 7. "Skip to content": keyboard users jump straight to the page they are on ---- */
  $('.skip').onclick = (e) => {
    e.preventDefault();
    const page = $$('main.view').find((main) => main.offsetParent);
    if (page) { page.tabIndex = -1; page.focus(); page.scrollIntoView(); }
  };
})();
