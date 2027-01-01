/* =============================================================================
   charts.js  -  the two line charts (admin Overview, customer Insights)
   -----------------------------------------------------------------------------
   HOW IT WORKS
   1. CHART_DATA holds the fixed sample numbers for each chart (this is just data).
   2. drawLineChart() turns numbers into an SVG picture: grid lines, a line per
      series, dots at the end and a label for each line.
   3. drawCharts() draws every chart that is currently on screen. It is called
      when you open a screen and when the window is resized, so the chart always
      fits its box.
   The other "charts" (bars, stock-health strip) are plain HTML + CSS, no code.
   ============================================================================= */

// 1. Sample data. Each key is the id of the <div> the chart is drawn into.
const CHART_DATA = {
  // Admin > Overview: units received and dispatched per day
  'p-flow': {
    title: "Line chart of units received and dispatched per day over the last 14 days. Received 2,064 units, dispatched 1,218 units.",
    labels: ["9 Dec", "10 Dec", "11 Dec", "12 Dec", "13 Dec", "14 Dec", "15 Dec", "16 Dec", "17 Dec", "18 Dec", "19 Dec", "20 Dec", "21 Dec", "22 Dec"],
    series: [
      { name: "Received", v: [172, 552, 204, 51, 11, 19, 0, 6, 23, 505, 255, 206, 22, 38] },
      { name: "Dispatched", v: [107, 65, 81, 49, 100, 97, 82, 78, 86, 122, 77, 92, 95, 87] }
    ]
  },
  // Customer portal > Insights: units ordered per week
  cuWeek: {
    title: "Line chart of units you ordered in each of the last 8 weeks, total 458 units.",
    labels: ["28 Oct", "4 Nov", "11 Nov", "18 Nov", "25 Nov", "2 Dec", "9 Dec", "16 Dec"],
    series: [
      { name: "Units", v: [312, 12, 0, 13, 103, 0, 4, 14] }
    ]
  }
};

// rounds the top of the chart up to a "nice" number (4, 10, 25, 50, 100 ...)
const niceMax = (v) => {
  if (v <= 4) return 4;
  const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
};

// 2. Draw one chart into the element `el`
function drawLineChart(el, labels, series, title) {
  const W = Math.max(300, el.clientWidth);   // chart width = width of its box
  const H = 250;                             // chart height
  const m = { l: 44, r: 92, t: 12, b: 28 };  // margins around the plot area
  const iw = W - m.l - m.r, ih = H - m.t - m.b, n = labels.length;
  const max = niceMax(Math.max(1, ...series.flatMap((s) => s.v)));
  const x = (i) => m.l + (n < 2 ? 0 : (i * iw) / (n - 1));   // index -> x position
  const y = (v) => m.t + ih - (v / max) * ih;                // value -> y position

  let g = '';
  // horizontal grid lines with their numbers on the left
  for (let k = 0; k <= 4; k++) {
    const v = (max / 4) * k, yy = y(v);
    g += '<line class="gl" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + yy + '" y2="' + yy + '"/>' +
         '<text class="ax" x="' + (m.l - 8) + '" y="' + (yy + 4) + '" text-anchor="end">' + num(Math.round(v * 10) / 10) + '</text>';
  }
  // labels along the bottom (skip some on narrow screens so they never overlap)
  const step = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 64))));
  labels.forEach((l, i) => {
    if ((n - 1 - i) % step === 0) g += '<text class="ax" x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(l) + '</text>';
  });
  g += '<line class="bl" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y(0) + '" y2="' + y(0) + '"/>';

  // where each line ends (used to place its name label, nudged so names don't overlap)
  const ends = series.map((s, k) => ({ k: k, y: y(s.v[n - 1]) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;

  // the lines themselves, the end dots and the names
  series.forEach((s, k) => {
    g += '<path class="ln s' + (k + 1) + '" pathLength="1" d="' + s.v.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join('') + '"/>';
    g += '<circle class="ep s' + (k + 1) + '" cx="' + x(n - 1) + '" cy="' + y(s.v[n - 1]) + '" r="4"/>';
    const ey = ends.find((e) => e.k === k).y;
    g += '<text class="dl" x="' + (W - m.r + 12) + '" y="' + (ey + 4) + '">' + esc(s.name) + '</text>';
  });

  el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(title) + '">' + g + '</svg>';
}

// 3. Draw every chart whose box is visible right now
function drawCharts() {
  Object.keys(CHART_DATA).forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.offsetParent !== null) {   // offsetParent is null when hidden
      const c = CHART_DATA[id];
      drawLineChart(el, c.labels, c.series, c.title);
    }
  });
}

// redraw when the window size changes (wait 150ms after the last resize event)
let resizeTimer;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(drawCharts, 150);
});
