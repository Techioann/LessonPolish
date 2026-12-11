/* Study tools: step-by-step lessons, vocabulary, games, review and the level map. */
window.NAUKA = (function () {
  'use strict';

  var N; /* tools passed in by aplikacja.js */
  var ODSTEPY = [0, 1, 3, 7, 16, 35]; /* after how many days a word returns (by box number) */
  var klawisze = null;

  function dzis() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }

  function guzik(klasa, napis, akcja) {
    var p = N.el('button', klasa, napis);
    p.type = 'button';
    p.onclick = akcja;
    return p;
  }

  /* Lesson vocabulary from the nauka-*.js files. */
  function slowa(kod, i) {
    var dodatki = KURS.nauka && KURS.nauka[kod] && KURS.nauka[kod][i];
    return dodatki ? dodatki.slowa : [];
  }
  /* How many stars can be earned: lessons without vocabulary and games have only one. */
  function maks(kod, i) { return KURS.nauka && KURS.nauka[kod] && KURS.nauka[kod][i] ? 3 : 1; }

  /* ---------- stars and review ---------- */
  function gwiazdka(klucz, rodzaj) {
    var g = N.postepy().gwiazdki;
    g[klucz] = g[klucz] || {};
    if (!g[klucz][rodzaj]) { g[klucz][rodzaj] = true; N.zapisz(); }
  }
  function gwiazdki(klucz) {
    var g = N.postepy().gwiazdki[klucz] || {};
    return (g.s ? 1 : 0) + (g.g ? 1 : 0) + (N.postepy().lekcje[klucz] ? 1 : 0);
  }
  function napisGwiazdek(n, z) {
    return '<span class="gwiazdki" role="img" aria-label="Stars: ' + n + ' of ' + z + '">' + '★'.repeat(n) + '<i>' + '★'.repeat(z - n) + '</i></span>';
  }
  function ocenSlowo(s, umiem) {
    var w = N.postepy().powtorki;
    var stare = w[s[1]] || { p: 0 };
    var pudelko = umiem ? Math.min(stare.p + 1, ODSTEPY.length - 1) : 1;
    w[s[1]] = { p: pudelko, k: dzis() + (umiem ? ODSTEPY[pudelko] : 0), o: s[0], z: s[2] };
    N.zapisz();
  }
  function doPowtorki() {
    var w = N.postepy().powtorki;
    return Object.keys(w).filter(function (k) { return w[k].k <= dzis(); }).map(function (k) { return [w[k].o, k, w[k].z]; });
  }

  /* ---------- flashcards ---------- */
  function fiszki(miejsce, lista, poKoncu) {
    var kolejka = lista.slice(), nr = 0, znane = 0;
    function rysuj() {
      miejsce.innerHTML = '';
      if (nr >= kolejka.length) {
        miejsce.appendChild(N.el('div', 'ekran-zabawy', '<div class="scena">🎉</div><div class="wielkie-zdanie">End of the deck!</div><div class="dopisek">You knew ' + znane + ' of ' + lista.length + ' straight away. The others will come back in your review.</div>'));
        miejsce.appendChild(guzik('przycisk', 'Again', function () { kolejka = N.potasuj(lista); nr = 0; znane = 0; rysuj(); }));
        if (poKoncu) poKoncu();
        return;
      }
      var s = kolejka[nr], odkryta = false;
      miejsce.appendChild(N.el('div', 'licznik', 'Card ' + (nr + 1) + ' of ' + kolejka.length));
      var karta = guzik('fiszka', '', function () { odkryta = !odkryta; strona(); });
      function strona() {
        karta.innerHTML = odkryta
          ? '<span class="duza" aria-hidden="true">' + s[0] + '</span><strong>' + N.e(s[1]) + '</strong><span>' + N.e(s[2]) + '</span>'
          : '<span class="ogromna" aria-hidden="true">' + s[0] + '</span><small>What is it? Click to check.</small>';
        karta.classList.toggle('odkryta', odkryta);
      }
      strona();
      miejsce.appendChild(karta);
      var rzad = N.el('div', 'opcje ocena');
      rzad.appendChild(guzik('opcja duza-opcja', '🔁 Not yet', function () { ocenSlowo(s, false); nr++; rysuj(); }));
      rzad.appendChild(guzik('opcja duza-opcja', '✅ I know it', function () { ocenSlowo(s, true); znane++; nr++; rysuj(); }));
      miejsce.appendChild(rzad);
    }
    rysuj();
  }

  /* ---------- games ---------- */
  function graWybor(miejsce, lista, obrazkowa, wygrana) {
    var kolejka = N.potasuj(lista).slice(0, 8), nr = 0, dobre = 0;
    function runda() {
      miejsce.innerHTML = '';
      if (nr >= kolejka.length) return koniecGry(miejsce, dobre, kolejka.length, function () { graWybor(miejsce, lista, obrazkowa, wygrana); }, wygrana);
      var s = kolejka[nr];
      var opcje = N.potasuj([s].concat(N.potasuj(lista.filter(function (x) { return x !== s; })).slice(0, 3)));
      var info = N.el('div', 'odpowiedz');
      info.setAttribute('aria-live', 'polite');
      miejsce.appendChild(N.el('div', 'licznik', 'Question ' + (nr + 1) + ' of ' + kolejka.length));
      miejsce.appendChild(N.el('div', 'ekran-zabawy', obrazkowa
        ? '<div class="wielkie-zdanie">' + N.e(s[1]) + '</div><div class="dopisek">' + N.e(s[2]) + '</div><div class="dopisek"><strong>Which picture is it?</strong></div>'
        : '<div class="scena" aria-hidden="true">' + s[0] + '</div><div class="dopisek">' + N.e(s[2]) + '</div><div class="dopisek"><strong>What is it?</strong></div>'));
      var rzad = N.el('div', obrazkowa ? 'opcje obrazkowe' : 'opcje');
      opcje.forEach(function (o, i) {
        var p = guzik('opcja duza-opcja', obrazkowa ? o[0] : N.e(o[1]), function () {
          var ok = o === s;
          Array.prototype.forEach.call(rzad.children, function (x, j) { x.disabled = true; if (opcje[j] === s) x.classList.add('dobra'); });
          if (ok) dobre++; else { p.classList.add('zla'); ocenSlowo(s, false); }
          N.policz(ok);
          info.className = 'odpowiedz ' + (ok ? 'dobra' : 'zla');
          info.textContent = ok ? '✅ Well done!' : '❌ It is: ' + s[1] + ' ' + s[0];
          var dalej = guzik('przycisk', 'Next →', function () { nr++; runda(); });
          miejsce.appendChild(dalej);
          dalej.focus();
        });
        if (obrazkowa) p.setAttribute('aria-label', 'Picture ' + (i + 1) + ': ' + o[2]);
        rzad.appendChild(p);
      });
      miejsce.appendChild(rzad);
      miejsce.appendChild(info);
    }
    runda();
  }

  function graMemory(miejsce, lista, wygrana) {
    var pary = N.potasuj(lista).slice(0, 6);
    var karty = [];
    pary.forEach(function (s, i) { karty.push({ para: i, napis: s[0], obrazek: true }, { para: i, napis: s[1], obrazek: false }); });
    miejsce.innerHTML = '';
    var stan = N.el('div', 'licznik', 'Find the pairs: a picture and a word.');
    stan.setAttribute('aria-live', 'polite');
    var stol = N.el('div', 'memory');
    var otwarte = [], ruchy = 0, znalezione = 0;
    function zakryj(x) { x.p.textContent = '?'; x.p.className = 'karta-memory'; x.p.setAttribute('aria-label', 'Face-down card'); }
    N.potasuj(karty).forEach(function (k) {
      var x = { k: k };
      x.p = guzik('karta-memory', '', function () {
        if (otwarte.length === 2) { otwarte.forEach(zakryj); otwarte = []; }
        if (x.p.classList.contains('odkryta') || x.p.classList.contains('dobra')) return;
        x.p.textContent = k.napis;
        x.p.className = 'karta-memory odkryta' + (k.obrazek ? ' z-obrazkiem' : '');
        x.p.removeAttribute('aria-label');
        otwarte.push(x);
        if (otwarte.length < 2) return;
        ruchy++;
        if (otwarte[0].k.para === k.para) {
          otwarte.forEach(function (y) { y.p.classList.add('dobra'); });
          otwarte = [];
          znalezione++;
        }
        stan.textContent = 'Moves: ' + ruchy + ' · pairs found: ' + znalezione + ' of ' + pary.length;
        if (znalezione === pary.length) {
          stan.textContent = '🎉 All pairs found! Moves: ' + ruchy;
          wygrana();
        }
      });
      zakryj(x);
      stol.appendChild(x.p);
    });
    miejsce.appendChild(stan);
    miejsce.appendChild(stol);
    miejsce.appendChild(guzik('przycisk drugi', 'New board', function () { graMemory(miejsce, lista, wygrana); }));
  }

  function graWpisz(miejsce, lista, wygrana) {
    var kolejka = N.potasuj(lista.filter(function (s) { return s[1].indexOf('…') < 0; })).slice(0, 6), nr = 0, dobre = 0;
    function runda() {
      miejsce.innerHTML = '';
      if (nr >= kolejka.length) return koniecGry(miejsce, dobre, kolejka.length, function () { graWpisz(miejsce, lista, wygrana); }, wygrana);
      var s = kolejka[nr];
      var slowo = s[1].replace(/[.!?]+$/, '');
      miejsce.appendChild(N.el('div', 'licznik', 'Word ' + (nr + 1) + ' of ' + kolejka.length));
      miejsce.appendChild(N.el('div', 'ekran-zabawy', '<div class="scena" aria-hidden="true">' + s[0] + '</div><div class="dopisek">' + N.e(s[2]) + '</div><div class="kreski">' +
        N.e(slowo.charAt(0) + slowo.slice(1).replace(/[^\s]/g, ' _')) + '</div>'));
      var formularz = N.el('form', 'wiersz');
      var pole = N.el('input', 'pole');
      pole.type = 'text';
      pole.autocomplete = 'off';
      pole.spellcheck = false;
      pole.setAttribute('autocapitalize', 'off');
      pole.setAttribute('aria-label', 'Type the word');
      pole.placeholder = 'Type the word';
      var sprawdz = N.el('button', 'przycisk', 'Check');
      sprawdz.type = 'submit';
      formularz.appendChild(pole);
      formularz.appendChild(sprawdz);
      var info = N.el('div', 'odpowiedz');
      info.setAttribute('aria-live', 'polite');
      var gotowe = false;
      formularz.onsubmit = function (zd) {
        zd.preventDefault();
        if (gotowe || !pole.value.trim()) return;
        gotowe = true;
        var ok = N.oczysc(pole.value) === N.oczysc(s[1]);
        if (ok) dobre++; else ocenSlowo(s, false);
        N.policz(ok);
        pole.disabled = sprawdz.disabled = true;
        info.className = 'odpowiedz ' + (ok ? 'dobra' : 'zla');
        info.textContent = ok ? '✅ Well done!' : '❌ Correct: ' + s[1];
        var dalej = guzik('przycisk', 'Next →', function () { nr++; runda(); });
        miejsce.appendChild(dalej);
        dalej.focus();
      };
      miejsce.appendChild(formularz);
      miejsce.appendChild(info);
    }
    runda();
  }

  function koniecGry(miejsce, dobre, ile, odNowa, wygrana) {
    var udane = dobre / ile >= 0.75;
    miejsce.appendChild(N.el('div', 'ekran-zabawy', '<div class="scena">' + (udane ? '🏆' : '💪') + '</div><div class="wielkie-zdanie">Score: ' + dobre + ' of ' + ile + '</div><div class="dopisek">' +
      (udane ? 'You earned the game star!' : 'You need three quarters correct to earn the star.') + '</div>'));
    miejsce.appendChild(guzik('przycisk', 'Play again', odNowa));
    if (udane) wygrana();
  }

  function gry(miejsce, lista, wygrana) {
    var wybor = N.el('div', 'siatka mala');
    var plansza = N.el('div', 'plansza');
    [['🖼️', 'Which picture?', 'from the word to the picture', function () { graWybor(plansza, lista, true, wygrana); }],
      ['🔤', 'What is it?', 'from the picture to the word', function () { graWybor(plansza, lista, false, wygrana); }],
      ['🧠', 'Pairs', 'turn over cards and remember', function () { graMemory(plansza, lista, wygrana); }],
      ['⌨️', 'Type the word', 'write it without help', function () { graWpisz(plansza, lista, wygrana); }]].forEach(function (g) {
      var kafel = guzik('kafel gra', '<span class="ikona" aria-hidden="true">' + g[0] + '</span><strong>' + g[1] + '</strong><small>' + g[2] + '</small>', function () {
        Array.prototype.forEach.call(wybor.children, function (x) { x.classList.toggle('wybrana', x === kafel); });
        g[3]();
      });
      wybor.appendChild(kafel);
    });
    miejsce.appendChild(wybor);
    miejsce.appendChild(plansza);
  }

  /* ---------- lesson ---------- */
  function krokPoKroku(miejsce, bloki, doCwiczen) {
    /* A plain paragraph is joined with the next block so that a step is never only text. */
    var kroki = [], zbior = [];
    bloki.forEach(function (b) {
      zbior.push(b);
      if (b[0] !== 't') { kroki.push(zbior); zbior = []; }
    });
    if (zbior.length) kroki.push(zbior);
    var nr = 0;
    var calosc = !!N.postepy().calosc;
    var obszar = N.el('div');
    function rysuj() {
      miejsce.innerHTML = '';
      miejsce.appendChild(guzik('przycisk drugi maly', calosc ? '👣 Learn step by step' : '📜 Show the whole lesson', function () {
        calosc = !calosc;
        N.postepy().calosc = calosc;
        N.zapisz();
        rysuj();
      }));
      obszar.innerHTML = '';
      if (calosc) {
        bloki.forEach(function (b) { obszar.appendChild(N.blok(b)); });
        miejsce.appendChild(obszar);
        miejsce.appendChild(guzik('przycisk', 'To the exercises →', doCwiczen));
        return;
      }
      miejsce.appendChild(N.el('div', 'licznik', 'Step ' + (nr + 1) + ' of ' + kroki.length + ' · you can use the arrow keys ← →'));
      miejsce.appendChild(N.el('div', 'pasek', '<i style="width:' + Math.round(100 * (nr + 1) / kroki.length) + '%"></i>'));
      kroki[nr].forEach(function (b) { obszar.appendChild(N.blok(b)); });
      miejsce.appendChild(obszar);
      var rzad = N.el('div', 'nawigacja-lekcji');
      var wstecz = guzik('przycisk drugi', '← Back', function () { idz(-1); });
      wstecz.disabled = nr === 0;
      rzad.appendChild(wstecz);
      rzad.appendChild(nr < kroki.length - 1 ? guzik('przycisk', 'Next →', function () { idz(1); }) : guzik('przycisk', 'To the exercises →', doCwiczen));
      miejsce.appendChild(rzad);
    }
    function idz(o) {
      var nowy = nr + o;
      if (nowy < 0 || nowy >= kroki.length) return;
      nr = nowy;
      rysuj();
      miejsce.scrollIntoView();
    }
    rysuj();
    return function (zd) {
      if (calosc || miejsce.hidden || /INPUT|SELECT|TEXTAREA/.test(zd.target.tagName) || zd.altKey || zd.ctrlKey || zd.metaKey) return;
      if (zd.key === 'ArrowRight') idz(1);
      if (zd.key === 'ArrowLeft') idz(-1);
    };
  }

  function lekcja(kod, nr) {
    var p = N.znajdzPoziom(kod);
    var i = Number(nr) - 1;
    var l = p && p.lekcje[i];
    if (!l) return N.brak();
    var klucz = p.kod + '-' + i;
    var tresc = N.tresc;
    var lista = slowa(p.kod, i);
    var dodatki = KURS.nauka && KURS.nauka[p.kod] && KURS.nauka[p.kod][i];
    N.tytul(l.tytul + ' (' + p.kod + ')');
    tresc.innerHTML = '<p class="okruszki"><a href="#/poziomy">Lessons</a> › <a href="#/poziom/' + kod + '">' + p.kod + '</a> › lesson ' + (i + 1) + '</p>' +
      '<h1>' + l.obrazek + ' ' + N.e(l.tytul) + '</h1><div class="wskazowka">🎯 <strong>Goal:</strong> ' + N.e(l.cel) + '</div>';
    var stanGwiazdek = N.el('p', 'stan-gwiazdek');
    function odswiez() { stanGwiazdek.innerHTML = napisGwiazdek(gwiazdki(klucz), maks(p.kod, i)) + ' <small>' + (maks(p.kod, i) === 3 ? 'stars for vocabulary, a game and exercises' : 'a star for the exercises') + '</small>'; }
    odswiez();
    tresc.appendChild(stanGwiazdek);

    var zakladki = N.el('div', 'zakladki');
    zakladki.setAttribute('role', 'tablist');
    tresc.appendChild(zakladki);
    var panele = [];
    function dodaj(napis, wypelnij) {
      var panel = N.el('section', 'panel');
      panel.setAttribute('role', 'tabpanel');
      panel.hidden = true;
      var numer = panele.length;
      var przycisk = guzik('zakladka', napis, function () { otworz(numer); });
      przycisk.setAttribute('role', 'tab');
      zakladki.appendChild(przycisk);
      tresc.appendChild(panel);
      panele.push({ panel: panel, przycisk: przycisk, wypelnij: wypelnij, gotowy: false });
      return panel;
    }
    function otworz(numer) {
      panele.forEach(function (x, j) {
        x.panel.hidden = j !== numer;
        x.przycisk.classList.toggle('aktywna', j === numer);
        x.przycisk.setAttribute('aria-selected', String(j === numer));
      });
      var x = panele[numer];
      if (!x.gotowy) { x.gotowy = true; x.wypelnij(x.panel); }
    }

    var numerCwiczen;
    dodaj('📘 Lesson', function (panel) {
      klawisze = krokPoKroku(panel, l.bloki, function () { otworz(numerCwiczen); zakladki.scrollIntoView(); });
    });
    if (lista.length >= 4) dodaj('🃏 Words', function (panel) {
      var talia = N.el('div');
      var obrazki = N.el('div', 'siatka mala', lista.map(function (s) {
        return '<div class="kafel obrazek-slowa"><span class="ikona" aria-hidden="true">' + s[0] + '</span><strong>' + N.e(s[1]) + '</strong><small>' + N.e(s[2]) + '</small></div>';
      }).join(''));
      panel.appendChild(N.el('h2', '', 'Look at the words'));
      panel.appendChild(obrazki);
      panel.appendChild(N.el('h2', '', 'Test yourself with flashcards'));
      panel.appendChild(talia);
      fiszki(talia, lista, function () { gwiazdka(klucz, 's'); odswiez(); });
    });
    var wygrana = function () { gwiazdka(klucz, 'g'); odswiez(); };
    if (dodatki && dodatki.zabawa) dodaj('🕹️ Fun', function (panel) {
      panel.appendChild(N.el('h2', '', N.e(dodatki.zabawa.tytul)));
      ZABAWKI.rodzaje[dodatki.zabawa.typ](N, dodatki.zabawa, panel, wygrana);
    });
    if (lista.length >= 4) dodaj('🎮 Games', function (panel) { gry(panel, lista, wygrana); });
    numerCwiczen = panele.length;
    dodaj('🏋️ Exercises', function (panel) {
      var zrobione = 0, dobre = 0;
      var wynik = N.el('div', 'ramka');
      wynik.setAttribute('aria-live', 'polite');
      function start() {
        panel.innerHTML = '';
        zrobione = 0; dobre = 0;
        wynik.textContent = N.postepy().lekcje[klucz] ? '✅ This lesson is already completed. You can repeat it.' : 'Do all the exercises to complete the lesson (at least 60% correct).';
        l.cwiczenia.forEach(function (c, n) {
          panel.appendChild(N.cwiczenie(c, n + 1, function (ok) {
            zrobione++;
            if (ok) dobre++;
            if (zrobione !== l.cwiczenia.length) return;
            var zdane = dobre / zrobione >= 0.6;
            if (zdane) { N.postepy().lekcje[klucz] = true; N.zapisz(); odswiez(); }
            wynik.innerHTML = '<span class="wynik">' + (zdane ? '🎉 Lesson completed!' : '💪 Try again.') + ' Score: ' + dobre + ' of ' + zrobione + '</span><br>';
            if (!zdane) wynik.appendChild(guzik('przycisk', 'Repeat the exercises', start));
          }));
        });
        panel.appendChild(wynik);
      }
      start();
    });
    otworz(0);

    var nast = i + 1 < p.lekcje.length ? '#/lekcja/' + kod + '/' + (i + 2) : null;
    var nastPoziom = KURS.poziomy[KURS.poziomy.indexOf(p) + 1];
    var h = i > 0 ? '<a class="przycisk drugi" href="#/lekcja/' + kod + '/' + i + '">← Previous lesson</a>' : '<a class="przycisk drugi" href="#/poziom/' + kod + '">← Level map</a>';
    if (nast) h += '<a class="przycisk" href="' + nast + '">Next lesson →</a>';
    else if (nastPoziom) h += '<a class="przycisk" href="#/poziom/' + nastPoziom.kod.toLowerCase() + '">Level ' + nastPoziom.kod + ' →</a>';
    else h += '<a class="przycisk" href="#/postepy">See your progress →</a>';
    tresc.appendChild(N.el('div', 'nawigacja-lekcji', h));
  }

  /* ---------- level map ---------- */
  function mapaPoziomu(kod) {
    var p = N.znajdzPoziom(kod);
    if (!p) return N.brak();
    N.tytul('Level ' + p.kod);
    var nastepna = -1, suma = 0, razem = 0;
    p.lekcje.forEach(function (l, i) {
      suma += gwiazdki(p.kod + '-' + i);
      razem += maks(p.kod, i);
      if (nastepna < 0 && !N.postepy().lekcje[p.kod + '-' + i]) nastepna = i;
    });
    N.tresc.innerHTML = '<p class="okruszki"><a href="#/poziomy">Lessons</a> › ' + p.kod + '</p><h1>' + p.obrazek + ' ' + p.kod + ' — ' + N.e(p.nazwa) + '</h1><p>' + N.e(p.opis) + '</p>' +
      '<div class="ramka"><strong>After this level I can:</strong><ul>' + p.umiem.map(function (u) { return '<li>' + N.e(u) + '</li>'; }).join('') + '</ul>' +
      '<strong>★ ' + suma + ' of ' + razem + ' stars</strong></div>' +
      '<ol class="droga">' + p.lekcje.map(function (l, i) {
        var ok = N.postepy().lekcje[p.kod + '-' + i];
        return '<li class="' + (ok ? 'zaliczone' : i === nastepna ? 'nastepna' : '') + '"><a href="#/lekcja/' + kod + '/' + (i + 1) + '">' +
          '<span class="kolo" style="--kolor:' + p.kolor + '" aria-hidden="true">' + l.obrazek + '</span>' +
          '<span><strong>' + (i + 1) + '. ' + N.e(l.tytul) + '</strong><small>' + N.e(l.cel) + '</small>' + napisGwiazdek(gwiazdki(p.kod + '-' + i), maks(p.kod, i)) +
          (i === nastepna ? ' <span class="odznaka">You are here</span>' : '') + (ok ? ' ✅' : '') + '</span></a></li>';
      }).join('') + '</ol>';
  }

  /* ---------- review page ---------- */
  function powtorki() {
    N.tytul('Review');
    var czekaja = doPowtorki();
    var wszystkie = Object.keys(N.postepy().powtorki).length;
    N.tresc.innerHTML = '<h1>🔁 Review</h1><p>Words come back after 1, 3, 7, 16 and 35 days. This way they do not escape from your memory.</p>' +
      '<h2>🃏 Words for today: ' + czekaja.length + '</h2>';
    var talia = N.el('div');
    N.tresc.appendChild(talia);
    if (czekaja.length) fiszki(talia, N.potasuj(czekaja));
    else talia.appendChild(N.el('div', 'ramka', wszystkie ? '🎉 Everything is reviewed for today. Words in your notebook: ' + wszystkie + '.' : 'You have no words yet. Open any lesson and go through the flashcards in the “Words” tab.'));
    var bledy = N.postepy().bledy.slice();
    N.tresc.appendChild(N.el('h2', '', '📓 Mistakes notebook: ' + bledy.length));
    if (!bledy.length) N.tresc.appendChild(N.el('div', 'ramka', 'The notebook is empty. Exercises you get wrong will appear here.'));
    else {
      N.tresc.appendChild(N.el('p', '', 'Solve an exercise correctly and it disappears from the notebook the next time you open this page.'));
      bledy.slice(-10).forEach(function (c, i) { N.tresc.appendChild(N.cwiczenie(c, i + 1)); });
    }
  }

  document.addEventListener('keydown', function (zd) {
    if (klawisze && location.hash.indexOf('#/lekcja/') === 0) klawisze(zd);
  });

  return {
    ustaw: function (narzedzia) { N = narzedzia; },
    lekcja: lekcja,
    mapaPoziomu: mapaPoziomu,
    powtorki: powtorki,
    doPowtorki: doPowtorki,
    slowa: slowa,
    dzis: dzis
  };
})();
