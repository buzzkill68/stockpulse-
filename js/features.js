/* =============================================================================
   features.js  -  light/dark button, order tracker, quote calculator, sites map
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
})();
