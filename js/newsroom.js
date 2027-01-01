/* =============================================================================
   newsroom.js  -  turns the article data (articles.js) into what you see on screen
   -----------------------------------------------------------------------------
   1. card()            builds one photo card (used in the home page strip, the
                        newsroom grid and the "more articles" row)
   2. renderLists()     fills the home strip and the newsroom grid with cards
   3. renderArticle()   builds a whole article page
   4. scrollSpy()       highlights the section you are reading in the contents list
   ============================================================================= */

// 1. One article card: photo + date + title, wrapped in a link to the article
function card(article) {
  const figure = document.createElement('figure');
  figure.className = 'card';

  const link = document.createElement('a');
  link.href = '#news/' + article.slug;

  const img = document.createElement('img');
  img.src = 'images/' + article.img + '.jpg';
  img.alt = article.alt;

  const caption = document.createElement('figcaption');
  caption.innerHTML = '<p class="mono">' + article.d + '</p><span class="t">' + article.title + '</span>';

  link.append(img, caption);
  figure.append(link);
  return figure;
}

// 2. Fill the two places that list all the articles
function renderLists() {
  $('#rail').replaceChildren(...ARTS.map(card));
  $('#allNews').replaceChildren(...ARTS.map(card));
}

// 3. Build the full article page for one article
function renderArticle(article) {
  const index = ARTS.indexOf(article);
  const previous = ARTS[(index + ARTS.length - 1) % ARTS.length];
  const next = ARTS[(index + 1) % ARTS.length];

  // the body: a heading + paragraphs (+ optional bullet list and quote) per section
  const body = article.secs
    .map(
      (section, n) =>
        '<h2 id="sec' + n + '">' + section.h + '</h2>' +
        section.p.map((text) => '<p>' + text + '</p>').join('') +
        (section.ul ? '<ul>' + section.ul.map((t) => '<li>' + t + '</li>').join('') + '</ul>' : '') +
        (section.q ? '<blockquote>' + section.q + '</blockquote>' : '')
    )
    .join('');

  $('#article').innerHTML =
    '<div class="art-wrap"><a class="back mono" href="#newsroom">Back to newsroom</a>' +
    '<p class="mono meta"><span>' + article.tag + '</span><span>' + article.date + '</span><span>' + article.read + '</span></p>' +
    '<h1>' + article.title + '</h1><p class="lede">' + article.lede + '</p>' +
    '<img class="art-hero" alt="' + article.alt + '">' +
    '<div class="art-body">' +
    '<nav class="toc" aria-label="In this article"><p class="mono">In this article</p>' +
    article.secs.map((s, n) => '<button type="button" data-t="sec' + n + '">' + s.h + '</button>').join('') +
    '</nav>' +
    '<div class="prose">' + body +
    '<div class="take"><h3>Key takeaways</h3><ul>' + article.take.map((t) => '<li>' + t + '</li>').join('') + '</ul></div>' +
    '<p class="by mono">By the StockPulse operations team</p></div></div>' +
    '<div class="art-nav">' +
    '<a href="#news/' + previous.slug + '"><span class="mono">Previous article</span><br><span class="t">' + previous.title + '</span></a>' +
    '<a class="next" href="#news/' + next.slug + '"><span class="mono">Next article</span><br><span class="t">' + next.title + '</span></a>' +
    '</div>' +
    '<p class="mono">+ More from the newsroom</p><div class="grid3" id="more"></div></div>' +
    '<div class="band"><h2>Want this working in your warehouse?</h2><a class="btn y" href="#contact">Request a quote</a></div>';

  $('.art-hero').src = 'images/' + article.img + '.jpg';
  $('#more').replaceChildren(...ARTS.filter((a) => a !== article).slice(0, 3).map(card));

  // clicking an item in the contents list scrolls smoothly to that section
  $('#article .toc').onclick = (e) => {
    const button = e.target.closest('button');
    if (button) {
      document.getElementById(button.dataset.t).scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };
}

// 4. "Scroll spy": mark the contents item whose section is currently near the top
function scrollSpy() {
  if (B.dataset.view !== 'article') return;
  const headings = $$('.prose h2');
  let current = 0;
  headings.forEach((h, n) => {
    if (h.getBoundingClientRect().top < innerHeight * 0.3) current = n;
  });
  $$('.toc button').forEach((b, n) => b.classList.toggle('on', n === current));
}
addEventListener('scroll', scrollSpy, { passive: true });
