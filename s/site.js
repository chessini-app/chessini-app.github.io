// The small things every page shares: the bar at the top, boards that can be played through, the search in the glossary.
(() => {
  const root = document.documentElement, pl = root.lang === 'pl', $$ = (s, f = document) => [...f.querySelectorAll(s)];
const film = document.querySelector('.film');
  const bar = () => root.classList.toggle('down', film ? film.getBoundingClientRect().bottom < 90 : scrollY > innerHeight * .12);
  addEventListener('scroll', bar, { passive: true });
  bar();
  const burger = document.querySelector('.burger'), links = document.getElementById('links');
  const toggle = (on) => { links.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); };
  burger.addEventListener('click', () => toggle(!links.classList.contains('open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && links.classList.contains('open')) { toggle(false); burger.focus(); } });
  document.addEventListener('click', (e) => { if (!e.target.closest('.top nav')) toggle(false); });

  // ---------------------------------------------------------------- boards
  const read = (fen) => {
    const out = new Map();
    fen.split('/').forEach((row, r) => { let f = 0; for (const c of row) { if (+c) f += +c; else out.set(r * 8 + f++, c); } });
    return out;
  };
  const src = (c) => `/s/p/${c === c.toUpperCase() ? 'w' : 'b'}${c.toUpperCase()}.webp`;
  function board(box) {
    const el = box.querySelector('.board'), d = JSON.parse(box.dataset.play), flip = 'flip' in el.dataset;
    const put = (img, sq) => { const f = sq % 8, r = sq >> 3; img.style.left = `${(flip ? 7 - f : f) * 12.5}%`; img.style.top = `${(flip ? 7 - r : r) * 12.5}%`; };
    let men = new Map(), at = d.at;
    $$('img', el).forEach((img) => men.set(+img.dataset.s, img));
    const kind = (img) => img.dataset.c;
    const label = box.querySelector('.stepper span'), [back, next] = $$('.stepper button', box), rows = $$('.moves li', box.closest('.study') ?? box);
    function show(to) {
      const want = read(d.fens[to]), now = new Map(), left = [];
      men.forEach((img, sq) => { if (want.get(sq) === kind(img)) { now.set(sq, img); want.delete(sq); } else left.push([sq, img]); });
      // The piece of the last move first, then whatever is of the same kind.
      const u = d.ucis[Math.max(0, Math.max(to, at) - 1)] ?? '', n = (s) => (8 - +s[1]) * 8 + s.charCodeAt(0) - 97;
      const ends = [n(u.slice(0, 2) || 'a1'), n(u.slice(2, 4) || 'a1')];
      left.sort((a, b) => ends.includes(b[0]) - ends.includes(a[0]));
      want.forEach((c, sq) => {
        const k = left.findIndex(([, img]) => kind(img) === c);
        let img;
        if (k >= 0) [[, img]] = left.splice(k, 1);
        else { img = Object.assign(new Image(), { src: src(c), alt: '' }); img.dataset.c = c; el.append(img); }
        img.dataset.s = sq;
        put(img, sq);
        now.set(sq, img);
      });
      left.forEach(([, img]) => { img.style.opacity = 0; setTimeout(() => img.remove(), 200); });
      men = now;
      at = to;
      $$('i', el).forEach((i) => i.remove());
      if (to > 0) for (const s of [0, 2]) { const i = document.createElement('i'); put(i, n(d.ucis[to - 1].slice(s))); el.prepend(i); }
      if (label) label.textContent = to ? d.names[to - 1] : pl ? 'Początek' : 'Start';
      back.disabled = to === 0;
      next.disabled = to === d.fens.length - 1;
      rows.forEach((r, i) => r.classList.toggle('on', i === to - 1));
      rows[to - 1]?.setAttribute('aria-current', 'step');
    }
    back.addEventListener('click', () => show(Math.max(0, at - 1)));
    next.addEventListener('click', () => show(Math.min(d.fens.length - 1, at + 1)));
    rows.forEach((r, i) => r.addEventListener('click', () => show(i + 1)));
    if (box.closest('.study')) addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' && !next.disabled) next.click(); if (e.key === 'ArrowLeft' && !back.disabled) back.click(); });
    show(at);
  }
  $$('[data-play]').forEach(board);

  // ---------------------------------------------------------------- the glossary
  const find = document.querySelector('.find');
  if (find) {
    const plain = (s) => s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const terms = $$('.term').map((t) => [t, plain(t.querySelector('h3').textContent), plain(t.textContent)]), none = document.querySelector('.none');
    find.addEventListener('input', () => {
      const q = plain(find.value.trim());
      let n = 0;
      for (const [t, name, all] of terms) { const on = !q || name.includes(q) || (q.length > 3 && all.includes(q)); t.hidden = !on; n += on; }
      none.hidden = n > 0;
    });
  }

  // ---------------------------------------------------------------- the home page
  const fact = document.querySelector('[data-facts]');
  if (fact) {
    const all = JSON.parse(fact.dataset.facts);
    let k = Math.floor(Date.now() / 864e5) % all.length;
    const card = fact.querySelector('.card'), put = () => { fact.querySelector('b').textContent = all[k][0]; fact.querySelector('p').textContent = all[k][1]; };
    put();
    fact.querySelector('button').addEventListener('click', () => { k = (k + 1) % all.length; put(); card.classList.remove('in-new'); void card.offsetWidth; card.classList.add('in-new'); });
  }
  // The king through the ages: a tap on a figure tells about its era; they march by once on their own.
  const march = document.querySelector('.march');
  if (march) {
    const eras = $$('li', march), panel = document.querySelector('.age');
    const show = (li) => {
      eras.forEach((x) => { x.classList.toggle('is', x === li); x.firstElementChild.ariaCurrent = x === li ? 'true' : null; });
      const a = li.firstElementChild, words = document.createElement('div'), list = document.createElement('ul'), add = (to, tag, text) => to.appendChild(Object.assign(document.createElement(tag), { textContent: text }));
      add(words, 'h3', a.querySelector('b').textContent);
      add(words, 'p', a.querySelector('span').textContent);
      for (const [title, hook, id] of JSON.parse(a.dataset.more)) {
        const link = add(add(list, 'li', ''), 'a', '');
        link.href = `${a.pathname}#${id}`;
        add(link, 'b', title);
        add(link, 'span', hook);
      }
      panel.style.setProperty('--c', li.style.getPropertyValue('--c'));
      panel.replaceChildren(words, list);
    };
    let timer;
    march.classList.add('on');
    eras.forEach((li) => { li.firstElementChild.setAttribute('role', 'button'); li.addEventListener('click', (e) => { e.preventDefault(); clearInterval(timer); show(li); }); });
    show(eras[0]);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver((seen, eye) => {
      if (!seen.some((x) => x.isIntersecting)) return;
      eye.disconnect();
      let k = 0;
      timer = setInterval(() => { show(eras[++k]); if (k === eras.length - 1) clearInterval(timer); }, 620);
    }, { threshold: .8 }).observe(march);
  }
  // Fresh news: the pages are built now and then, the list comes in every day.
  const lang = pl ? 'pl' : 'en', day = (d) => new Date(d).toLocaleDateString(pl ? 'pl' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text ?? '' });
  const small = document.querySelector('[data-news] ul'), long = document.querySelector('[data-items]');
  if (small || long) {
    fetch('/news/feed.json').then((r) => r.json()).then(({ items }) => {
      if (small) {
        small.replaceChildren(...items.slice(0, 3).map((n) => {
          const li = make('li'), a = make('a'), i = make('i'), words = make('span');
          const kind = ['tournament', 'worldchampionship', 'people', 'curiosity', 'records', 'online', 'poland'].includes(n.category) ? n.category : 'other';
          li.className = `c-${kind}`;
          i.append(Object.assign(new Image(400, 400), { src: `/s/t/n-${kind}.webp`, alt: '' }));
          a.href = `${pl ? '/aktualnosci/' : '/en/news/'}#${n.id}`;
          words.append(Object.assign(make('time', new Date(n.date).toLocaleDateString(pl ? 'pl' : 'en-GB', { day: 'numeric', month: 'long' })), { dateTime: n.date }), make('b', n.title[lang]));
          a.append(i, words);
          li.append(a);
          return li;
        }));
      } else {
        const known = new Set($$('.item', long).map((a) => a.id));
        const fresh = items.filter((n) => !known.has(n.id)).map((n) => {
          const a = Object.assign(make('article'), { className: 'item', id: n.id });
          a.append(make('time', day(n.date)), make('h2', n.title[lang]), make('p', n.summary[lang]));
          return a;
        });
        long.prepend(...fresh);
        if (fresh.length && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      }
    }).catch(() => {});
  }
  addEventListener('load', () => window.chessiniAds?.draw(lang));
})();
