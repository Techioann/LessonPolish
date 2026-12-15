/* Nauka: lekcja krok po kroku, słówka, gry, powtórki i mapa poziomu. */
window.NAUKA = (function () {
  'use strict';

  var N; /* narzędzia przekazane przez aplikacja.js */
  var ODSTEPY = [0, 1, 3, 7, 16, 35]; /* po ilu dniach słowo wraca (według szuflady) */
  var klawisze = null;

  function dzis() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }

  function guzik(klasa, napis, akcja) {
    var p = N.el('button', klasa, napis);
    p.type = 'button';
    p.onclick = akcja;
    return p;
  }

  /* Słówka lekcji z plików nauka-*.js. */
  function slowa(kod, i) {
    var dodatki = KURS.nauka && KURS.nauka[kod] && KURS.nauka[kod][i];
    return dodatki ? dodatki.slowa : [];
  }
  /* Ile gwiazdek można zdobyć: lekcje bez słówek i gier mają tylko jedną. */
  function maks(kod, i) { return KURS.nauka && KURS.nauka[kod] && KURS.nauka[kod][i] ? 3 : 1; }

  /* ---------- gwiazdki i powtórki ---------- */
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
    return '<span class="gwiazdki" role="img" aria-label="Gwiazdki: ' + n + ' z ' + z + '">' + '★'.repeat(n) + '<i>' + '★'.repeat(z - n) + '</i></span>';
  }
  function ocenSlowo(s, umiem) {
    var w = N.postepy().powtorki;
    var stare = w[s[1]] || { p: 0 };
    var pudelko = umiem ? Math.min(stare.p + 1, ODSTEPY.length - 1) : 1;
    w[s[1]] = { p: pudelko, k: dzis() + (umiem ? ODSTEPY[pudelko] : 0), o: s[0], z: s[2] };
    N.zapisz();
  }
  function doGramatyki() {
    var g = N.postepy().gram || {};
    return Object.keys(g).filter(function (k) { return g[k].k <= dzis(); }).map(function (k) { return g[k].c; });
  }
  function doPowtorki() {
    var w = N.postepy().powtorki;
    return Object.keys(w).filter(function (k) { return w[k].k <= dzis(); }).map(function (k) { return [w[k].o, k, w[k].z]; });
  }

  /* ---------- fiszki ---------- */
  function fiszki(miejsce, lista, poKoncu) {
    var kolejka = lista.slice(), nr = 0, znane = 0;
    function rysuj() {
      miejsce.innerHTML = '';
      if (nr >= kolejka.length) {
        miejsce.appendChild(N.el('div', 'ekran-zabawy', '<div class="scena">🎉</div><div class="wielkie-zdanie">Koniec talii!</div><div class="dopisek">Znasz od razu: ' + znane + ' z ' + lista.length + '. Pozostałe wrócą w powtórkach.</div>'));
        miejsce.appendChild(guzik('przycisk', 'Jeszcze raz', function () { kolejka = N.potasuj(lista); nr = 0; znane = 0; rysuj(); }));
        if (poKoncu) poKoncu();
        return;
      }
      var s = kolejka[nr], odkryta = false;
      miejsce.appendChild(N.el('div', 'licznik', 'Karta ' + (nr + 1) + ' z ' + kolejka.length));
      var karta = guzik('fiszka', '', function () { odkryta = !odkryta; strona(); });
      function strona() {
        karta.innerHTML = odkryta
          ? '<span class="duza" aria-hidden="true">' + s[0] + '</span><strong>' + N.e(s[1]) + '</strong><span>' + N.e(s[2]) + '</span>'
          : '<span class="ogromna" aria-hidden="true">' + s[0] + '</span><small>Co to jest? Kliknij, aby sprawdzić.</small>';
        karta.classList.toggle('odkryta', odkryta);
      }
      strona();
      miejsce.appendChild(karta);
      var rzad = N.el('div', 'opcje ocena');
      rzad.appendChild(guzik('opcja duza-opcja', '🔁 Jeszcze nie', function () { ocenSlowo(s, false); nr++; rysuj(); }));
      rzad.appendChild(guzik('opcja duza-opcja', '✅ Znam', function () { ocenSlowo(s, true); znane++; nr++; rysuj(); }));
      miejsce.appendChild(rzad);
    }
    rysuj();
  }

  /* ---------- gry ---------- */
  function graWybor(miejsce, lista, obrazkowa, wygrana) {
    var kolejka = N.potasuj(lista).slice(0, 8), nr = 0, dobre = 0;
    function runda() {
      miejsce.innerHTML = '';
      if (nr >= kolejka.length) return koniecGry(miejsce, dobre, kolejka.length, function () { graWybor(miejsce, lista, obrazkowa, wygrana); }, wygrana);
      var s = kolejka[nr];
      var opcje = N.potasuj([s].concat(N.potasuj(lista.filter(function (x) { return x !== s; })).slice(0, 3)));
      var info = N.el('div', 'odpowiedz');
      info.setAttribute('aria-live', 'polite');
      miejsce.appendChild(N.el('div', 'licznik', 'Pytanie ' + (nr + 1) + ' z ' + kolejka.length));
      miejsce.appendChild(N.el('div', 'ekran-zabawy', obrazkowa
        ? '<div class="wielkie-zdanie">' + N.e(s[1]) + '</div><div class="dopisek">' + N.e(s[2]) + '</div><div class="dopisek"><strong>Który to obrazek?</strong></div>'
        : '<div class="scena" aria-hidden="true">' + s[0] + '</div><div class="dopisek">' + N.e(s[2]) + '</div><div class="dopisek"><strong>Co to jest?</strong></div>'));
      var rzad = N.el('div', obrazkowa ? 'opcje obrazkowe' : 'opcje');
      opcje.forEach(function (o, i) {
        var p = guzik('opcja duza-opcja', obrazkowa ? o[0] : N.e(o[1]), function () {
          var ok = o === s;
          Array.prototype.forEach.call(rzad.children, function (x, j) { x.disabled = true; if (opcje[j] === s) x.classList.add('dobra'); });
          if (ok) dobre++; else { p.classList.add('zla'); ocenSlowo(s, false); }
          N.policz(ok);
          info.className = 'odpowiedz ' + (ok ? 'dobra' : 'zla');
          info.textContent = ok ? '✅ Brawo!' : '❌ To jest: ' + s[1] + ' ' + s[0];
          var dalej = guzik('przycisk', 'Dalej →', function () { nr++; runda(); });
          miejsce.appendChild(dalej);
          dalej.focus();
        });
        if (obrazkowa) p.setAttribute('aria-label', 'Obrazek ' + (i + 1) + ': ' + o[2]);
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
    var stan = N.el('div', 'licznik', 'Znajdź pary: obrazek i słowo.');
    stan.setAttribute('aria-live', 'polite');
    var stol = N.el('div', 'memory');
    var otwarte = [], ruchy = 0, znalezione = 0;
    function zakryj(x) { x.p.textContent = '?'; x.p.className = 'karta-memory'; x.p.setAttribute('aria-label', 'Zakryta karta'); }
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
        stan.textContent = 'Ruchy: ' + ruchy + ' · znalezione pary: ' + znalezione + ' z ' + pary.length;
        if (znalezione === pary.length) {
          stan.textContent = '🎉 Wszystkie pary znalezione! Liczba ruchów: ' + ruchy;
          wygrana();
        }
      });
      zakryj(x);
      stol.appendChild(x.p);
    });
    miejsce.appendChild(stan);
    miejsce.appendChild(stol);
    miejsce.appendChild(guzik('przycisk drugi', 'Nowa plansza', function () { graMemory(miejsce, lista, wygrana); }));
  }

  function graWpisz(miejsce, lista, wygrana) {
    var kolejka = N.potasuj(lista.filter(function (s) { return s[1].indexOf('…') < 0; })).slice(0, 6), nr = 0, dobre = 0;
    function runda() {
      miejsce.innerHTML = '';
      if (nr >= kolejka.length) return koniecGry(miejsce, dobre, kolejka.length, function () { graWpisz(miejsce, lista, wygrana); }, wygrana);
      var s = kolejka[nr];
      var slowo = s[1].replace(/[.!?]+$/, '');
      miejsce.appendChild(N.el('div', 'licznik', 'Słowo ' + (nr + 1) + ' z ' + kolejka.length));
      miejsce.appendChild(N.el('div', 'ekran-zabawy', '<div class="scena" aria-hidden="true">' + s[0] + '</div><div class="dopisek">' + N.e(s[2]) + '</div><div class="kreski">' +
        N.e(slowo.charAt(0) + slowo.slice(1).replace(/[^\s]/g, ' _')) + '</div>'));
      var formularz = N.el('form', 'wiersz');
      var pole = N.el('input', 'pole');
      pole.type = 'text';
      pole.autocomplete = 'off';
      pole.spellcheck = false;
      pole.setAttribute('aria-label', 'Wpisz słowo');
      pole.placeholder = 'Wpisz słowo';
      var sprawdz = N.el('button', 'przycisk', 'Sprawdź');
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
        info.textContent = ok ? '✅ Brawo!' : '❌ Poprawnie: ' + s[1];
        var dalej = guzik('przycisk', 'Dalej →', function () { nr++; runda(); });
        miejsce.appendChild(dalej);
        dalej.focus();
      };
      miejsce.appendChild(formularz);
      miejsce.appendChild(N.polskieZnaki(function () { return pole; }));
      miejsce.appendChild(info);
    }
    runda();
  }

  function koniecGry(miejsce, dobre, ile, odNowa, wygrana) {
    var udane = dobre / ile >= 0.75;
    miejsce.appendChild(N.el('div', 'ekran-zabawy', '<div class="scena">' + (udane ? '🏆' : '💪') + '</div><div class="wielkie-zdanie">Wynik: ' + dobre + ' z ' + ile + '</div><div class="dopisek">' +
      (udane ? 'Gwiazdka za grę zdobyta!' : 'Do gwiazdki potrzeba trzech czwartych poprawnych odpowiedzi.') + '</div>'));
    miejsce.appendChild(guzik('przycisk', 'Zagraj jeszcze raz', odNowa));
    if (udane) wygrana();
  }

  function gry(miejsce, lista, wygrana) {
    var wybor = N.el('div', 'siatka mala');
    var plansza = N.el('div', 'plansza');
    [['🖼️', 'Który to obrazek?', 'od słowa do obrazka', function () { graWybor(plansza, lista, true, wygrana); }],
      ['🔤', 'Co to jest?', 'od obrazka do słowa', function () { graWybor(plansza, lista, false, wygrana); }],
      ['🧠', 'Pary', 'odkrywaj i zapamiętuj', function () { graMemory(plansza, lista, wygrana); }],
      ['⌨️', 'Wpisz słowo', 'pisz bez podpowiedzi', function () { graWpisz(plansza, lista, wygrana); }]].forEach(function (g, i) {
      var kafel = guzik('kafel gra', '<span class="ikona" aria-hidden="true">' + g[0] + '</span><strong>' + g[1] + '</strong><small>' + g[2] + '</small>', function () {
        Array.prototype.forEach.call(wybor.children, function (x) { x.classList.toggle('wybrana', x === kafel); });
        g[3]();
      });
      wybor.appendChild(kafel);
    });
    miejsce.appendChild(wybor);
    miejsce.appendChild(plansza);
  }

  /* ---------- lekcja ---------- */
  function krokPoKroku(miejsce, bloki, doCwiczen) {
    /* Zwykły akapit łączymy z następnym blokiem, żeby krok nie był samym tekstem. */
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
      miejsce.appendChild(guzik('przycisk drugi maly', calosc ? '👣 Ucz się krok po kroku' : '📜 Pokaż całą lekcję', function () {
        calosc = !calosc;
        N.postepy().calosc = calosc;
        N.zapisz();
        rysuj();
      }));
      obszar.innerHTML = '';
      if (calosc) {
        bloki.forEach(function (b) { obszar.appendChild(N.blok(b)); });
        miejsce.appendChild(obszar);
        miejsce.appendChild(guzik('przycisk', 'Do ćwiczeń →', doCwiczen));
        return;
      }
      miejsce.appendChild(N.el('div', 'licznik', 'Krok ' + (nr + 1) + ' z ' + kroki.length + ' · możesz używać strzałek ← →'));
      miejsce.appendChild(N.el('div', 'pasek', '<i style="width:' + Math.round(100 * (nr + 1) / kroki.length) + '%"></i>'));
      kroki[nr].forEach(function (b) { obszar.appendChild(N.blok(b)); });
      miejsce.appendChild(obszar);
      var rzad = N.el('div', 'nawigacja-lekcji');
      var wstecz = guzik('przycisk drugi', '← Wstecz', function () { idz(-1); });
      wstecz.disabled = nr === 0;
      rzad.appendChild(wstecz);
      rzad.appendChild(nr < kroki.length - 1 ? guzik('przycisk', 'Dalej →', function () { idz(1); }) : guzik('przycisk', 'Do ćwiczeń →', doCwiczen));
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
    tresc.innerHTML = '<p class="okruszki"><a href="#/poziomy">Lekcje</a> › <a href="#/poziom/' + kod + '">' + p.kod + '</a> › lekcja ' + (i + 1) + '</p>' +
      '<h1>' + l.obrazek + ' ' + N.e(l.tytul) + '</h1><div class="wskazowka">🎯 <strong>Cel:</strong> ' + N.e(l.cel) + '</div>';
    var stanGwiazdek = N.el('p', 'stan-gwiazdek');
    function odswiez() { stanGwiazdek.innerHTML = napisGwiazdek(gwiazdki(klucz), maks(p.kod, i)) + ' <small>' + (maks(p.kod, i) === 3 ? 'gwiazdki za słówka, grę i ćwiczenia' : 'gwiazdka za ćwiczenia') + '</small>'; }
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
    dodaj('📘 Lekcja', function (panel) {
      klawisze = krokPoKroku(panel, l.bloki, function () { otworz(numerCwiczen); zakladki.scrollIntoView(); });
    });
    if (lista.length >= 4) dodaj('🃏 Słówka', function (panel) {
      var talia = N.el('div');
      var obrazki = N.el('div', 'siatka mala', lista.map(function (s) {
        return '<div class="kafel obrazek-slowa"><span class="ikona" aria-hidden="true">' + s[0] + '</span><strong>' + N.e(s[1]) + '</strong><small>' + N.e(s[2]) + '</small></div>';
      }).join(''));
      panel.appendChild(N.el('h2', '', 'Obejrzyj słówka'));
      panel.appendChild(obrazki);
      panel.appendChild(N.el('h2', '', 'Sprawdź się na fiszkach'));
      panel.appendChild(talia);
      fiszki(talia, lista, function () { gwiazdka(klucz, 's'); odswiez(); });
    });
    var wygrana = function () { gwiazdka(klucz, 'g'); odswiez(); };
    if (dodatki && dodatki.zabawa) dodaj('🕹️ Zabawa', function (panel) {
      panel.appendChild(N.el('h2', '', N.e(dodatki.zabawa.tytul)));
      ZABAWKI.rodzaje[dodatki.zabawa.typ](N, dodatki.zabawa, panel, wygrana);
    });
    if (lista.length >= 4) dodaj('🎮 Gry', function (panel) { gry(panel, lista, wygrana); });
    numerCwiczen = panele.length;
    dodaj('🏋️ Ćwiczenia', function (panel) {
      var zrobione = 0, dobre = 0;
      var wynik = N.el('div', 'ramka');
      wynik.setAttribute('aria-live', 'polite');
      function start() {
        panel.innerHTML = '';
        zrobione = 0; dobre = 0;
        wynik.textContent = N.postepy().lekcje[klucz] ? '✅ Ta lekcja jest już ukończona. Możesz ją powtórzyć.' : 'Rozwiąż wszystkie ćwiczenia, aby ukończyć lekcję (co najmniej 60% poprawnie).';
        var bledne = [];
        l.cwiczenia.forEach(function (c, n) {
          panel.appendChild(N.cwiczenie(c, n + 1, function (ok) {
            zrobione++;
            if (ok) dobre++; else bledne.push(c);
            if (zrobione !== l.cwiczenia.length) return;
            var zdane = dobre / zrobione >= 0.6;
            if (zdane) { N.postepy().lekcje[klucz] = true; N.zapisz(); odswiez(); }
            wynik.innerHTML = '<span class="wynik">' + (zdane ? '🎉 Lekcja ukończona!' : '💪 Spróbuj jeszcze raz.') + ' Wynik: ' + dobre + ' z ' + zrobione + '</span><br>';
            if (bledne.length) wynik.appendChild(guzik('przycisk', '🔁 Popraw błędne (' + bledne.length + ')', function () { poprawka(bledne); }));
            if (!zdane) wynik.appendChild(guzik('przycisk drugi', 'Powtórz wszystkie ćwiczenia', start));
          }));
        });
        panel.appendChild(wynik);
      }
      /* druga szansa: tylko ćwiczenia z błędem — z wyjaśnieniem „Dlaczego?” po każdej odpowiedzi */
      function poprawka(lista) {
        panel.innerHTML = '';
        panel.appendChild(N.el('h2', '', '🔁 Popraw błędy'));
        panel.appendChild(N.el('p', 'wskazowka', 'Te ćwiczenia sprawiły ci kłopot. Przeczytaj wyjaśnienie i spróbuj jeszcze raz.'));
        var znow = 0, teraz = 0, koniec = N.el('div', 'ramka');
        lista.forEach(function (c, n) {
          panel.appendChild(N.cwiczenie(c, n + 1, function (ok) {
            znow++;
            if (ok) teraz++;
            if (znow !== lista.length) return;
            koniec.innerHTML = '<span class="wynik">' + (teraz === lista.length ? '🎉 Wszystko poprawione!' : '💪 Poprawione: ' + teraz + ' z ' + lista.length) + '</span><br>';
            koniec.appendChild(guzik('przycisk', 'Wróć do ćwiczeń lekcji', start));
          }));
        });
        panel.appendChild(koniec);
        panel.scrollIntoView();
      }
      start();
      /* dodatkowa praktyka: te same pytania, ale trzeba wpisać odpowiedź (trudniej niż wybór z listy) */
      var wpisywanie = l.cwiczenia.filter(function (c) { return c[0] === 'w' && c[1].indexOf('___') >= 0; }).map(function (c) {
        return ['u', c[1], c[2], 'z:' + c[0] + '|' + c[1] + '|' + (c[2] || '')];
      });
      if (wpisywanie.length >= 2) {
        var dodatkowe = N.el('div', 'ramka');
        dodatkowe.appendChild(N.el('h3', '', '✏️ Dodatkowa praktyka: wpisywanie'));
        dodatkowe.appendChild(N.el('p', '', 'Te same pytania, ale tym razem sam wpisujesz odpowiedź. To trudniejsze, więc lepiej zostaje w pamięci.'));
        var miejsceWpisywania = N.el('div');
        dodatkowe.appendChild(guzik('przycisk drugi', 'Zacznij wpisywanie (' + wpisywanie.length + ')', function () {
          miejsceWpisywania.innerHTML = '';
          N.potasuj(wpisywanie).forEach(function (c, n) { miejsceWpisywania.appendChild(N.cwiczenie(c, n + 1)); });
        }));
        dodatkowe.appendChild(miejsceWpisywania);
        panel.appendChild(dodatkowe);
      }
    });
    otworz(0);

    var nast = i + 1 < p.lekcje.length ? '#/lekcja/' + kod + '/' + (i + 2) : null;
    var nastPoziom = KURS.poziomy[KURS.poziomy.indexOf(p) + 1];
    var h = i > 0 ? '<a class="przycisk drugi" href="#/lekcja/' + kod + '/' + i + '">← Poprzednia lekcja</a>' : '<a class="przycisk drugi" href="#/poziom/' + kod + '">← Mapa poziomu</a>';
    if (nast) h += '<a class="przycisk" href="' + nast + '">Następna lekcja →</a>';
    else if (nastPoziom) h += '<a class="przycisk" href="#/poziom/' + nastPoziom.kod.toLowerCase() + '">Poziom ' + nastPoziom.kod + ' →</a>';
    else h += '<a class="przycisk" href="#/postepy">Zobacz swoje postępy →</a>';
    tresc.appendChild(N.el('div', 'nawigacja-lekcji', h));
  }

  /* ---------- mapa poziomu ---------- */
  function mapaPoziomu(kod) {
    var p = N.znajdzPoziom(kod);
    if (!p) return N.brak();
    N.tytul('Poziom ' + p.kod);
    var nastepna = -1, suma = 0, razem = 0;
    p.lekcje.forEach(function (l, i) {
      suma += gwiazdki(p.kod + '-' + i);
      razem += maks(p.kod, i);
      if (nastepna < 0 && !N.postepy().lekcje[p.kod + '-' + i]) nastepna = i;
    });
    N.tresc.innerHTML = '<p class="okruszki"><a href="#/poziomy">Lekcje</a> › ' + p.kod + '</p><h1>' + p.obrazek + ' ' + p.kod + ' — ' + N.e(p.nazwa) + '</h1><p>' + N.e(p.opis) + '</p>' +
      '<div class="ramka"><strong>Po tym poziomie umiem:</strong><ul>' + p.umiem.map(function (u) { return '<li>' + N.e(u) + '</li>'; }).join('') + '</ul>' +
      '<strong>★ ' + suma + ' z ' + razem + ' gwiazdek</strong></div>' +
      '<ol class="droga">' + p.lekcje.map(function (l, i) {
        var ok = N.postepy().lekcje[p.kod + '-' + i];
        return '<li class="' + (ok ? 'zaliczone' : i === nastepna ? 'nastepna' : '') + '"><a href="#/lekcja/' + kod + '/' + (i + 1) + '">' +
          '<span class="kolo" style="--kolor:' + p.kolor + '" aria-hidden="true">' + l.obrazek + '</span>' +
          '<span><strong>' + (i + 1) + '. ' + N.e(l.tytul) + '</strong><small>' + N.e(l.cel) + '</small>' + napisGwiazdek(gwiazdki(p.kod + '-' + i), maks(p.kod, i)) +
          (i === nastepna ? ' <span class="odznaka">Teraz tutaj</span>' : '') + (ok ? ' ✅' : '') + '</span></a></li>';
      }).join('') + '</ol>';
  }

  /* ---------- strona powtórek ---------- */
  function powtorki() {
    N.tytul('Powtórki');
    var czekaja = doPowtorki();
    var wszystkie = Object.keys(N.postepy().powtorki).length;
    N.tresc.innerHTML = '<h1>🔁 Powtórki</h1><p>Słowa wracają po 1, 3, 7, 16 i 35 dniach. Dzięki temu nie uciekają z pamięci.</p>' +
      '<h2>🃏 Słówka na dziś: ' + czekaja.length + '</h2>';
    var talia = N.el('div');
    N.tresc.appendChild(talia);
    if (czekaja.length) fiszki(talia, N.potasuj(czekaja));
    else talia.appendChild(N.el('div', 'ramka', wszystkie ? '🎉 Na dziś wszystko powtórzone. W Twoim zeszycie jest słów: ' + wszystkie + '.' : 'Nie masz jeszcze słówek. Otwórz dowolną lekcję i przejdź fiszki w zakładce „Słówka”.'));
    var gram = doGramatyki(), wszystkieGram = Object.keys(N.postepy().gram || {}).length;
    N.tresc.appendChild(N.el('h2', '', '🧠 Gramatyka na dziś: ' + gram.length));
    N.tresc.appendChild(N.el('p', '', 'Ćwiczenia, w których zrobiłeś błąd, wracają po 1, 3, 7, 16 i 35 dniach. Poprawna odpowiedź odsuwa je na później, a po pięciu poprawnych znikają.'));
    if (!gram.length) N.tresc.appendChild(N.el('div', 'ramka', wszystkieGram ? '🎉 Na dziś wszystko powtórzone. W harmonogramie czeka ćwiczeń: ' + wszystkieGram + '.' : 'Tu pojawią się ćwiczenia, w których zrobisz błąd. Na razie nic nie czeka.'));
    var dzisiejsze = N.el('div');
    N.tresc.appendChild(dzisiejsze);
    var pokazano = 0;
    function dokladaj(lista, miejsce, ile) {
      lista.slice(pokazano, pokazano + ile).forEach(function (c, i) { miejsce.appendChild(N.cwiczenie(c, pokazano + i + 1)); });
      pokazano += ile;
    }
    dokladaj(N.potasuj(gram), dzisiejsze, 10);
    if (gram.length > 10) {
      var wiecejGram = guzik('przycisk drugi', 'Pokaż kolejne ćwiczenia', function () { dokladaj(gram, dzisiejsze, 10); if (pokazano >= gram.length) wiecejGram.remove(); });
      N.tresc.appendChild(wiecejGram);
    }
    var bledy = N.postepy().bledy.slice().reverse();
    N.tresc.appendChild(N.el('h2', '', '📓 Zeszyt błędów: ' + bledy.length));
    if (!bledy.length) N.tresc.appendChild(N.el('div', 'ramka', 'Zeszyt jest pusty. Błędnie rozwiązane ćwiczenia pojawią się tutaj.'));
    else {
      N.tresc.appendChild(N.el('p', '', 'Najnowsze błędy są na górze. Rozwiąż poprawnie, a zadanie zniknie z zeszytu.'));
      var zeszytMiejsce = N.el('div'), pokazane = 0;
      N.tresc.appendChild(zeszytMiejsce);
      var wiecej = guzik('przycisk drugi', 'Pokaż starsze błędy', function () { pokaz(); });
      function pokaz() {
        bledy.slice(pokazane, pokazane + 10).forEach(function (c, i) { zeszytMiejsce.appendChild(N.cwiczenie(c, pokazane + i + 1)); });
        pokazane += 10;
        if (pokazane >= bledy.length) wiecej.remove();
      }
      pokaz();
      if (bledy.length > 10) N.tresc.appendChild(wiecej);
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
    doGramatyki: doGramatyki,
    doPowtorki: doPowtorki,
    slowa: slowa,
    dzis: dzis
  };
})();
