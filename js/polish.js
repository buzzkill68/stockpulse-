/* polish.js - the numbers on the dashboard tiles count up every time they come into view (dashboard tiles and the numbers strip) */
const countUp = (el) => {
  const m = el.dataset.end.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const end = parseFloat(m[2].replace(/,/g, ''));
  const dec = (m[2].split('.')[1] || '').length;
  const start = performance.now();
  const step = (t) => {
    const p = Math.min((t - start) / 1800, 1);
    const v = end * (1 - Math.pow(1 - p, 3));
    el.textContent = m[1] + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3];
    if (p < 1 && el.dataset.run === String(start)) requestAnimationFrame(step);
  };
  el.dataset.run = start;
  requestAnimationFrame(step);
};
const seen = new IntersectionObserver((list) =>
  list.forEach((e) => {
    if (e.isIntersecting) countUp(e.target);
    else { e.target.dataset.run = ''; e.target.textContent = e.target.dataset.end; }
  }));
document.querySelectorAll('.kpi strong, .numstrip strong').forEach((el) => {
  el.dataset.end = el.textContent;
  seen.observe(el);
});

/* ---- scroll progress bar at the top of the page ---- */
const prog = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'prog' }));
const showProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
};
addEventListener('scroll', showProgress, { passive: true });
addEventListener('hashchange', () => setTimeout(showProgress, 60));

/* ---- tiles and news cards: each one starts a little after the one before ---- */
document.querySelectorAll('.kpis .kpi, #allNews .card').forEach((el) => {
  el.style.animationDelay = [...el.parentElement.children].indexOf(el) * 0.12 + 's';
});

/* ---- header shadow appears after you scroll down a little ---- */
const topbar = document.querySelector('header');
addEventListener('scroll', () => topbar.classList.toggle('lift', scrollY > 10), { passive: true });
