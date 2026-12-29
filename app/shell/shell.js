// The page around the app: the menu, the languages, the place for an ad. The app calls chessiniSite.tell(what, value)
// and answers to chessiniApp.open(target) / chessiniApp.language(code): lib/platform/site_web.dart.
(() => {
  const q = new URLSearchParams(location.search);
  const saved = (() => { try { return JSON.parse(localStorage.getItem('flutter.s.lang')); } catch { return null; } })();
  const phone = (navigator.language || 'en').slice(0, 2);
  let lang = q.get('lang') || saved || (['pl', 'ru', 'hi'].includes(phone) ? phone : 'en');
  if (['pl', 'en'].includes(q.get('lang'))) localStorage.setItem('flutter.s.lang', JSON.stringify(q.get('lang')));

  const words = {
    skip: ['Przejdź do gry', 'Skip to the game'],
    wait: ['Rozstawiam figury…', 'Setting up the pieces…'],
    slow: ['Pierwszy raz trwa dłużej: pobieram 44 tysiące zadań. Potem ruszy od razu.', 'The first time takes longer: 44 thousand puzzles are on their way. After that it starts at once.'],
    dead: ['Coś przerwało pobieranie. Odśwież stronę, a spróbuję jeszcze raz.', 'Something cut the download short. Reload the page to try again.'],
    get: ['Aplikacja na Androida', 'Get the Android app'],
    lang: ['English', 'Polski'],
  };
  const groups = [
    ['rook', 'Graj', 'Play', [['play', 'Z botem', 'Against a bot'], ['two', 'We dwoje', 'Two players'], ['climb', 'Wyprawa na szczyt', 'Climb to the summit'], ['blind', 'Niewidzialne szachy', 'Invisible chess'], ['twin', 'Pokonaj swojego klona', 'Beat your clone']]],
    ['queen', 'Zadania', 'Puzzles', [['solve', 'Rozwiązuj', 'Solve'], ['daily', 'Zadanie dnia', 'Daily puzzle'], ['timed', 'Na czas', 'Timed'], ['sprint', 'Sprint', 'Sprint'], ['mistakes', 'Moje błędy', 'My mistakes'], ['weak', 'Słabe strony', 'Weak spots']]],
    ['bishop', 'Nauka', 'Learn', [['course-first_steps', 'Pierwsze kroki', 'First steps'], ['course-tactics', 'Taktyka', 'Tactics'], ['course-strategy', 'Strategia', 'Strategy'], ['course-openings', 'Debiuty', 'Openings'], ['course-master', 'Zaawansowane', 'Advanced'], ['coach', 'Twój trener', 'Your coach'], ['squares', 'Pola szachownicy', 'Board squares']]],
    ['knight', 'Analiza', 'Analysis', [['analysis', 'Analiza pozycji', 'Position analysis'], ['screenshot', 'Ze zrzutu ekranu', 'From a screenshot'], ['mygames', 'Moje partie', 'My games'], ['notes', 'Notatki', 'Notes']]],
    ['pawn', 'Świat szachów', 'World of chess', [['news', 'Aktualności', 'News'], ['history', 'Historia', 'History'], ['champions', 'Mistrzowie świata', 'World champions'], ['facts', 'Ciekawostki', 'Facts'], ['glossary', 'Słownik', 'Glossary'], ['quiz', 'Quiz', 'Quiz']]],
    ['king', 'Ty', 'You', [['progress', 'Postęp', 'Progress'], ['kingdom', 'Królestwo', 'Kingdom'], ['achievements', 'Osiągnięcia', 'Achievements'], ['album', 'Album odznak', 'Badge album'], ['looks', 'Szachownica i figury', 'Board and pieces'], ['settings', 'Ustawienia', 'Settings']]],
  ];
  const tabs = { start: null, puzzle: 1, learn: 2, progress: 5, profile: 5 };
  const w = (pair) => pair[lang === 'pl' ? 0 : 1];
  const el = (tag, set, ...kids) => { const e = Object.assign(document.createElement(tag), set); e.append(...kids); return e; };
  const $ = (id) => document.getElementById(id);

  let ready = false, first = q.get('go'), chosen = null, openGroup = -1, bar = 4;

  function go(target, button) {
    if (!ready) { first = target; return; }
    chosen = target;
    mark();
    window.chessiniApp?.open(target);
    $('stage').querySelector('flutter-view')?.focus();
  }
  function mark() {
    for (const b of document.querySelectorAll('#groups li button')) b.classList.toggle('on', b.dataset.go === chosen);
  }
  function unfold(i) {
    openGroup = i;
    document.querySelectorAll('#groups > button').forEach((b, k) => b.setAttribute('aria-expanded', k === i));
    document.querySelectorAll('#groups > div').forEach((d, k) => d.classList.toggle('open', k === i));
  }
  function draw() {
    document.documentElement.lang = lang;
    for (const e of document.querySelectorAll('[data-t]')) e.textContent = w(words[e.dataset.t]);
    $('get').textContent = w(words.get);
    $('lang').textContent = w(words.lang);
    $('lang').lang = lang === 'pl' ? 'en' : 'pl';
    $('home').href = lang === 'pl' ? '/' : '/en/';
    $('groups').replaceChildren(...groups.flatMap(([piece, pl, en, items], i) => [
      el('button', { type: 'button', onclick: () => unfold(openGroup === i ? -1 : i) }, el('img', { src: `shell/${piece}.webp`, alt: '', width: 50, height: 50 }), w([pl, en])),
      el('div', {}, el('ul', {}, ...items.map(([t, a, b]) => {
        const button = el('button', { type: 'button', textContent: w([a, b]), onclick: () => go(t) });
        button.dataset.go = t;
        return el('li', {}, button);
      }))),
    ]));
    unfold(openGroup);
    mark();
    window.chessiniAds?.draw(lang === 'pl' ? 'pl' : 'en');
  }
  function up(to) { bar = Math.max(bar, to); $('bar').style.width = bar + '%'; }

  window.chessiniSite = {
    get wanted() { return !!first; },
    tell(what, value) {
      if (what === 'ready') {
        ready = true;
        up(100);
        $('wait').classList.add('gone');
        if (first) { const t = first; first = null; setTimeout(() => go(t), 60); }
      } else if (what === 'first') {
        $('wait').classList.add('gone');
      } else if (what === 'tab') {
        if (value in tabs && tabs[value] !== null && openGroup === -1) unfold(tabs[value]);
      } else if (what === 'dim') {
        document.body.classList.toggle('dim', !!value);
      } else if (what === 'lang' && value !== lang) {
        lang = value;
        draw();
      }
    },
  };
  document.addEventListener('DOMContentLoaded', () => {
    draw();
    unfold(first ? groups.findIndex((g) => g[3].some(([t]) => t === first)) : 1);
    $('lang').onclick = () => {
      lang = lang === 'pl' ? 'en' : 'pl';
      draw();
      window.chessiniApp?.language?.(lang);
    };
    // The files of the app are big; the bar follows what has already arrived.
    const seen = new PerformanceObserver((list) => {
      for (const e of list.getEntries()) if (/main\.dart|canvaskit|skwasm|puzzles\.db|sqlite3/.test(e.name)) up(bar + (96 - bar) * .3);
    });
    seen.observe({ type: 'resource', buffered: true });
    const tick = setInterval(() => { up(bar + (90 - bar) * .02); if (ready) clearInterval(tick); }, 300);
    setTimeout(() => { if (!$('wait').classList.contains('gone')) { $('slow').textContent = w(words.slow); $('slow').hidden = false; } }, 5000);
    addEventListener('error', (e) => { if (!ready && /flutter|main\.dart/.test(e.target?.src || '')) { $('slow').textContent = w(words.dead); $('slow').hidden = false; } }, true);
  });
})();
