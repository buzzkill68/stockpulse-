/* =============================================================================
   effects.js  -  the scroll animations
   -----------------------------------------------------------------------------
   Everything here is decoration. The site works without it, and it switches
   itself off for visitors who asked their device to reduce motion.

   What it does while you scroll:
     - a thin progress bar at the top shows how far down the page you are
     - the header slides away when you scroll down and returns when you scroll up
     - photos move slightly slower than the page (a "parallax" depth effect)
     - the faint grid on dark photo sections drifts
     - big headings light up word by word as they come into view
     - boxes fade and slide in when they enter the screen
     - on the home page: the hero text fades out, panel text slides up, and the
       closing photo zooms out
   ============================================================================= */

// "data-words" headings: split the text into one <span> per word so each word can
// be faded separately. (This runs even with reduced motion, so the text stays the same.)
$$('[data-words]').forEach((heading) => {
  const words = heading.textContent.trim().split(/\s+/);
  heading.textContent = '';
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'w';
    span.textContent = word + (i < words.length - 1 ? ' ' : '');
    heading.append(span);
  });
});

if (!reducedMotion) {
  document.documentElement.classList.add('js');   // CSS only hides "rise" boxes when this class is present

  // keeps a number between a and b (default 0 and 1)
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  // smooth "ease in and out" curve for numbers between 0 and 1
  const ease = (t) => t * t * (3 - 2 * t);

  // ---- grab the elements we animate (once, at start-up)
  const progressBar = $('#prog');
  const header = $('header');
  const hero = $('.hero');
  const heroText = $('.hero>div');
  const closer = $('.closer');
  const closerImg = $('.closer img');
  const closerHeading = $('.closer h1');
  const closerTexts = $$('.closer .lab,.closer h1,.closer .gh');
  const panelsSection = $('.panels');
  const panelTexts = $$('.panels .shot>div');
  const grids = $$('.gridfx');
  const parallaxImgs = $$('.px');
  const wordHeadings = $$('[data-words]').map((h) => ({ h: h, words: [...h.children] }));

  // which <main> holds the effects of each page (we only animate the page that is showing)
  const ROOTS = { home: 'home', services: 'pgServices', process: 'pgProcess', facilities: 'pgFacilities' };
  let lastY = scrollY;
  let queued = false;

  // frame(): runs once per screen refresh while scrolling and updates everything
  function frame() {
    queued = false;
    const y = scrollY, vh = innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    // progress bar
    progressBar.style.transform = 'scaleX(' + clamp(y / maxScroll) + ')';

    // header: hide when scrolling down, show when scrolling up
    if (y < 120 || y < lastY - 2) header.classList.remove('hide');
    else if (y > lastY + 2 && !B.classList.contains('open')) header.classList.add('hide');
    lastY = y;

    // only the four public pages have the rest of the effects
    const view = B.dataset.view;
    const root = document.getElementById(ROOTS[view]);
    if (!root) return;
    const isHome = view === 'home';

    // hero text fades and drifts up as you scroll away from the top (home only)
    if (isHome) {
      const rect = hero.getBoundingClientRect();
      const k = clamp(-rect.top / (rect.height * 0.8));
      heroText.style.opacity = 1 - k * 0.9;
      heroText.style.transform = 'translate3d(0,' + k * 60 + 'px,0)';
    }

    // parallax: shift each photo a little depending on where its box is on screen
    parallaxImgs.forEach((img) => {
      if (!root.contains(img)) return;
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;   // far off screen: skip
      const p = clamp((vh - r.top) / (vh + r.height));
      img.style.transform = 'translate3d(0,' + (p - 0.5) * 0.3 * r.height + 'px,0)';
    });

    // drifting grid on dark sections
    grids.forEach((grid) => {
      if (!root.contains(grid)) return;
      const r = grid.parentElement.getBoundingClientRect();
      if (r.bottom > -100 && r.top < vh + 100) {
        const g = clamp((vh - r.top) / (vh + r.height));
        grid.style.backgroundPosition = '0px ' + g * 110 + 'px';
      }
    });

    // home "panels": the text of the three panels rises one after another
    if (isHome) {
      const sr = panelsSection.getBoundingClientRect();
      if (sr.bottom > -100 && sr.top < vh + 100) {
        // on a phone the three panels are stacked, so each one animates on its own
        const stacked = Math.abs(
          panelTexts[0].parentElement.getBoundingClientRect().left -
          panelTexts[1].parentElement.getBoundingClientRect().left
        ) < 4;
        panelTexts.forEach((el, i) => {
          let q, start, length = 0.5;
          if (stacked) {
            const r = el.parentElement.getBoundingClientRect();
            q = (vh - r.top) / r.height; start = 0.45; length = 0.6;
          } else {
            q = (vh - sr.top) / sr.height; start = 0.45 + (2 - i) * 0.25;
          }
          el.style.translate = '0 ' + -130 * ease(clamp((q - start) / length)) + 'px';
        });
      }
    }

    // headings: words light up (opacity .2 -> 1) one by one as the heading scrolls in
    wordHeadings.forEach(({ h, words }) => {
      if (!root.contains(h)) return;
      const r = h.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const lit = clamp((vh * 0.88 - r.top) / (vh * 0.5)) * words.length;
      words.forEach((w, i) => (w.style.opacity = 0.2 + 0.8 * clamp(lit - i)));
    });

    // closing photo on the home page: zooms out while its text fades in
    if (isHome) {
      const cr = closer.getBoundingClientRect();
      if (cr.bottom > 0 && cr.top < vh) {
        const p = clamp((vh - cr.top) / (vh + cr.height));
        closerImg.style.transform = 'scale(' + (1.14 - 0.14 * clamp(p * 1.6)) + ')';
        const o = clamp((p - 0.2) / 0.25);
        closerTexts.forEach((el) => (el.style.opacity = o));
        closerHeading.style.scale = 0.92 + 0.08 * o;
      }
    }
  }

  // run frame() at most once per screen refresh
  const ask = () => {
    if (!queued) { queued = true; requestAnimationFrame(frame); }
  };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  addEventListener('hashchange', () => { ask(); setTimeout(ask, 50); });

  // "rise" boxes: start invisible and slightly lower, then fade up when they enter the screen.
  // IntersectionObserver tells us when an element becomes visible; --d staggers neighbours.
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
    }),
    { threshold: 0.2 }
  );
  [
    '.what .cols>div', '.panels .shot>div', '#h-process .cols>p', '.phow .cols>p', '.stats>div',
    '.rows .srow>div', '.steps li', '.fac', '.feat>div', '#h-facilities .card', '.rail figure', '#contact form'
  ].forEach((selector) => {
    $$(selector).forEach((el, i) => {
      el.classList.add('rise');
      el.style.setProperty('--d', (i % 4) * 0.09 + 's');
      observer.observe(el);
    });
  });

  // the newsroom strip on the home page can be dragged sideways with a mouse
  const rail = $('.rail');
  let dragging = false, startX = 0, startScroll = 0, moved = false;
  rail.querySelectorAll('img,a').forEach((el) => (el.draggable = false));
  rail.addEventListener('click', (e) => {            // a drag must not count as a click on a card
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;           // touch screens scroll natively
    dragging = true; moved = false; startX = e.clientX; startScroll = rail.scrollLeft;
    rail.classList.add('drag');
  });
  addEventListener('pointermove', (e) => {
    if (dragging) {
      if (Math.abs(e.clientX - startX) > 5) moved = true;
      rail.scrollLeft = startScroll - (e.clientX - startX);
    }
  });
  addEventListener('pointerup', () => { dragging = false; rail.classList.remove('drag'); });

  frame();   // draw the first state straight away
}
