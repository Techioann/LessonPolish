/* Mapa gramatyki: #/gramatyka i jej działy – przypadki, części mowy, tryby i czasy, trening słabych punktów.
   Dane: dane/mapa.js (KURS.mapa) i dane/gramatyka.js (KURS.wzory, KURS.gramatyka). */
window.MAPA = (function () {
  'use strict';

  var N;
  var ZNACZNIK = /\{([^}|]+)(?:\|([^}]+))?\}/g;

  /* ---------- palety kolorów ---------- */
  function paletaPrzypadkow() {
    return KURS.mapa.przypadki.map(function (p) { return { kod: p.kod, nazwa: p.nazwa, krotko: p.kod, kolor: 'var(--' + p.kod + ')', obrazek: p.obrazek, pytania: p.pytania.split(' (')[0], opis: p.kiedy[0], wskazowka: 'Zadaj pytanie: ' + p.pytania + '.' }; });
  }
  function paletaCzesci() {
    return KURS.mapa.czesci.map(function (c) { return { kod: c.kod, nazwa: c.nazwa, krotko: c.nazwa, kolor: c.kolor, obrazek: c.obrazek, pytania: c.pytanie.charAt(0) === '(' ? '' : c.pytanie, opis: c.rola, wskazowka: cap(c.nazwa) + ' ' + c.rola + '. ' + c.rozpoznaj }; });
  }
  function paletaTrybow() {
    return KURS.mapa.tryby.map(function (t) { return { kod: t.kod, nazwa: t.nazwa, krotko: t.nazwa.replace('tryb ', ''), kolor: t.kolor, obrazek: t.obrazek, pytania: '', opis: t.rola, wskazowka: POWODY_TRYBOW[t.kod] }; });
  }
  var POWODY_TRYBOW = {
    oz: 'To zwykła forma: mówi, co się dzieje, działo albo będzie działo. Nie ma w niej „by” i nie jest prośbą.',
    rk: 'To prośba albo polecenie, często z wykrzyknikiem: czytaj!, idź!, zróbmy! Forma jest krótka, bez końcówki osoby.',
    pp: 'W formie jest cząstka „by” (-bym, -byś, -by, -byśmy): to marzenie, warunek albo grzeczna prośba.'
  };
  /* opis wybranej odpowiedzi: nazwa, pytanie i do czego służy */
  function opisWyboru(paleta, kod) {
    var p = wPalecie(paleta, kod);
    if (!p) return N.e(kod);
    return '<b style="color:' + p.kolor + '">' + N.e(p.nazwa) + '</b>' + (p.pytania ? ' (' + N.e(p.pytania) + ')' : '') + (p.opis ? ' – ' + N.e(p.opis) : '');
  }
  /* ramka „Dlaczego to błąd?” */
  function dlaczego(twoj, dobry, powod) {
    return '<div class="mapa-dlaczego"><b>🔍 Dlaczego to błąd?</b>' +
      '<p>❌ <span>Twój wybór:</span> ' + twoj + '</p>' +
      (dobry ? '<p>✅ <span>Poprawnie:</span> ' + dobry + '</p>' : '') +
      '<p>💡 <span>Wyjaśnienie:</span> ' + powod + '</p></div>';
  }
  function wPalecie(paleta, kod) { for (var i = 0; i < paleta.length; i++) if (paleta[i].kod === kod) return paleta[i]; return null; }

  /* ---------- statystyki słabych punktów ---------- */
  function statystyki() {
    var p = N.postepy();
    p.gram = p.gram || {};
    return p.gram;
  }
  function zapiszWynik(klucz, dobrze) {
    var s = statystyki();
    s[klucz] = s[klucz] || [0, 0];
    if (dobrze) s[klucz][0]++;
    s[klucz][1]++;
    N.policz(dobrze);
  }
  function skutecznosc(klucz) {
    var w = statystyki()[klucz];
    return w && w[1] ? w[0] / w[1] : null;
  }

  /* ---------- drobne narzędzia ---------- */
  function guzik(klasa, html, akcja) {
    var b = N.el('button', klasa, html);
    b.type = 'button';
    b.onclick = akcja;
    return b;
  }
  function losowy(a) { return a[Math.floor(Math.random() * a.length)]; }
  /* zdanie z {zaznaczeniem} – zaznaczone słowo dostaje kolor */
  function pokoloruj(tekst, kolor) {
    return N.e(tekst).replace(/\{([^}|]+)(?:\|[^}]+)?\}/g, function (c, slowo) {
      return '<mark class="mapa-slowo" style="--kolor:' + kolor + '">' + slowo + '</mark>';
    });
  }
  function bezZnacznikow(t) { return t.replace(ZNACZNIK, '$1'); }
  function zakladki(tresc, lista, otwarta) {
    var pasek = N.el('div', 'zakladki');
    pasek.setAttribute('role', 'tablist');
    tresc.appendChild(pasek);
    var panele = lista.map(function (z, i) {
      var panel = N.el('section', 'panel');
      panel.hidden = true;
      var b = guzik('zakladka', z[0], function () { otworz(i); });
      b.setAttribute('role', 'tab');
      pasek.appendChild(b);
      tresc.appendChild(panel);
      return { panel: panel, b: b, wypelnij: z[1] };
    });
    function otworz(i) {
      panele.forEach(function (p, j) {
        p.panel.hidden = i !== j;
        p.b.classList.toggle('aktywna', i === j);
        p.b.setAttribute('aria-selected', String(i === j));
      });
      var p = panele[i];
      p.panel.innerHTML = '';
      p.wypelnij(p.panel);
    }
    otworz(otwarta || 0);
  }
  function legenda(paleta) {
    return '<div class="mapa-legenda">' + paleta.map(function (p) {
      return '<span style="--kolor:' + p.kolor + '"><b>' + N.e(p.krotko) + '</b>' + (p.krotko !== p.nazwa ? ' ' + N.e(p.nazwa) : '') + '</span>';
    }).join('') + '</div>';
  }

  /* ---------- 1. Strona główna gramatyki ---------- */
  function start() {
    N.tytul('Gramatyka');
    var t = N.tresc;
    t.innerHTML = '<h1>🧩 Mapa gramatyki</h1><p>Gramatyka w trzech wielkich grupach. Każda rzecz ma swój kolor – ten sam w całej stronie.</p>' +
      '<h2>🧠 Jak uczyć się skutecznie</h2><div class="mapa-plan">' + KURS.mapa.plan.map(function (k, i) {
        return '<div class="kafel"><span class="ikona" aria-hidden="true">' + k[0] + '</span><strong>' + (i + 1) + '. ' + N.e(k[1]) + '</strong><small>' + N.e(k[2]) + '</small></div>';
      }).join('') + '</div>' +
      '<h2>🗺️ Trzy grupy</h2><div class="siatka mapa-grupy">' +
      [['#/gramatyka/przypadki', '🎨', '7 przypadków', 'kolory, pytania, końcówki, przyimki, odmieniacz i teksty do dopasowania', 'var(--M)'],
        ['#/gramatyka/czesci', '🧱', 'Części mowy', 'dziesięć części mowy: jak je rozpoznać, polowanie na słowa w tekście', '#16a34a'],
        ['#/gramatyka/tryby', '🕰️', 'Tryby, czasy i aspekt', 'oznajmujący, rozkazujący, przypuszczający; kreator form czasownika', '#9333ea'],
        ['#/gramatyka/wiecej', '📚', 'Więcej tematów', 'części zdania, przyimki, liczebniki i tablice odmiany', 'var(--akcent)']].map(function (k) {
        return '<a class="kafel mapa-grupa" href="' + k[0] + '" style="--kolor:' + k[4] + '"><span class="ikona" aria-hidden="true">' + k[1] + '</span><strong>' + k[2] + '</strong><small>' + k[3] + '</small></a>';
      }).join('') + '</div>';
    var ramka = N.el('div', 'ramka');
    ramka.innerHTML = '<h2>🎲 Trening słabych punktów</h2><p>Dziesięć pytań ze wszystkich grup. Częściej pojawia się to, w czym robisz najwięcej błędów.</p>';
    var link = N.el('a', 'przycisk', 'Zacznij trening');
    link.href = '#/gramatyka/trening';
    ramka.appendChild(link);
    ramka.appendChild(N.el('div', '', slabePunkty()));
    t.appendChild(ramka);
  }

  function slabePunkty() {
    var wiersze = [];
    function dodaj(prefiks, paleta) {
      paleta.forEach(function (p) {
        var s = statystyki()[prefiks + p.kod];
        if (s && s[1]) wiersze.push([p, s[0] / s[1], s[1]]);
      });
    }
    dodaj('p:', paletaPrzypadkow());
    dodaj('c:', paletaCzesci());
    dodaj('t:', paletaTrybow());
    if (!wiersze.length) return '<p class="dopisek">Tu pojawią się Twoje wyniki, gdy zrobisz pierwsze ćwiczenia.</p>';
    wiersze.sort(function (a, b) { return a[1] - b[1]; });
    return '<h3>📊 Twoje wyniki (od najsłabszych)</h3>' + wiersze.map(function (w) {
      var proc = Math.round(100 * w[1]);
      return '<div class="mapa-wynik"><span class="mapa-znak" style="--kolor:' + w[0].kolor + '">' + N.e(w[0].krotko) + '</span>' +
        '<span class="mapa-pasek"><i style="width:' + proc + '%;background:' + w[0].kolor + '"></i></span><b>' + proc + '%</b><small>' + w[2] + ' odp.</small></div>';
    }).join('');
  }

  /* ---------- 2. Tekst do dopasowania (wspólny dla trzech grup) ---------- */
  function tekstDoDopasowania(panel, teksty, paleta, prefiks, opis) {
    var wybrany = 0;
    var wybor = N.el('div', 'opcje mapa-przewijane');
    panel.appendChild(N.el('p', '', opis));
    panel.appendChild(wybor);
    var miejsce = N.el('div', '');
    panel.appendChild(miejsce);
    teksty.forEach(function (t, i) {
      var b = guzik('opcja', '<span aria-hidden="true">' + t.obrazek + '</span> ' + t.poziom + ' · ' + N.e(t.tytul), function () { wybrany = i; rysuj(); });
      wybor.appendChild(b);
    });
    function rysuj() {
      [].forEach.call(wybor.children, function (b, i) { b.classList.toggle('wybrana', i === wybrany); });
      miejsce.innerHTML = '';
      var t = teksty[wybrany];
      var tryb = N.el('div', 'opcje');
      miejsce.appendChild(tryb);
      var pole = N.el('div', 'ramka mapa-tekst');
      miejsce.appendChild(pole);
      var info = N.el('div', 'mapa-dol');
      miejsce.appendChild(info);
      var slowa = [];
      var html = N.e(t.tekst).replace(/\{([^}|]+)\|([^}|]+)(?:\|([^}]+))?\}/g, function (c, s, kod) {
        slowa.push({ s: s, kod: kod, powod: arguments[3] || '' });
        return '<button type="button" class="mapa-klik" data-i="' + (slowa.length - 1) + '">' + s + '</button>';
      });
      pole.innerHTML = html;
      var przyciski = pole.querySelectorAll('.mapa-klik');
      var stan = slowa.map(function () { return null; }), aktywne = -1, dobre = 0;

      function koloruj(i, kod, dobrze) {
        var p = wPalecie(paleta, kod), b = przyciski[i];
        b.style.setProperty('--kolor', p.kolor);
        b.className = 'mapa-klik gotowe' + (dobrze === false ? ' blad' : '');
        b.innerHTML = N.e(slowa[i].s) + '<sub>' + N.e(p.krotko) + '</sub>';
      }
      function pokazWszystko() {
        slowa.forEach(function (s, i) { koloruj(i, s.kod); });
        info.innerHTML = legenda(paleta);
      }
      function cwicz() {
        stan = slowa.map(function () { return null; });
        dobre = 0;
        [].forEach.call(przyciski, function (b, i) { b.className = 'mapa-klik'; b.textContent = slowa[i].s; b.style.removeProperty('--kolor'); });
        wybierz(0);
      }
      function wybierz(i) {
        aktywne = i;
        [].forEach.call(przyciski, function (b, j) { b.classList.toggle('aktywne', j === i); });
        info.innerHTML = '';
        if (i < 0) return koniec();
        info.appendChild(N.el('p', 'mapa-pytanie', 'Słowo <b>„' + N.e(slowa[i].s) + '”</b> to…'));
        var rzad = N.el('div', 'mapa-paleta');
        paleta.forEach(function (p) {
          rzad.appendChild(guzik('mapa-wybor', '<b>' + N.e(p.krotko) + '</b>' + (p.pytania ? '<small>' + N.e(p.pytania) + '</small>' : ''), function () { odpowiedz(p.kod); }));
          rzad.lastChild.style.setProperty('--kolor', p.kolor);
        });
        info.appendChild(rzad);
        przyciski[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      function odpowiedz(kod) {
        var i = aktywne, dobrze = kod === slowa[i].kod;
        stan[i] = dobrze;
        if (dobrze) dobre++;
        zapiszWynik(prefiks + slowa[i].kod, dobrze);
        koloruj(i, slowa[i].kod, dobrze);
        var nastepne = stan.indexOf(null);
        if (!dobrze) {
          var p = wPalecie(paleta, slowa[i].kod);
          info.innerHTML = dlaczego(opisWyboru(paleta, kod), '„' + N.e(slowa[i].s) + '” → ' + opisWyboru(paleta, slowa[i].kod), N.e(slowa[i].powod || p.wskazowka));
          info.appendChild(guzik('przycisk maly', 'Dalej ➜', function () { wybierz(nastepne); }));
        } else wybierz(nastepne);
      }
      function koniec() {
        var ile = slowa.length;
        info.innerHTML = '<div class="odpowiedz ' + (dobre / ile >= 0.7 ? 'dobra' : 'zla') + '">🏁 Wynik: <b>' + dobre + ' / ' + ile + '</b>. ' +
          (dobre === ile ? 'Bezbłędnie! 🎉' : dobre / ile >= 0.7 ? 'Bardzo dobrze! Spójrz na słowa z czerwoną kreską.' : 'Przeczytaj jeszcze raz kolory i spróbuj ponownie.') + '</div>' + legenda(paleta);
        info.appendChild(guzik('przycisk maly', '🔁 Jeszcze raz', cwicz));
      }
      [].forEach.call(przyciski, function (b, i) { b.onclick = function () { if (aktywne >= 0 && stan[i] === null) wybierz(i); }; });
      tryb.appendChild(guzik('opcja wybrana', '🎯 Ćwicz: klikaj i dopasuj', function () { tryb.children[0].classList.add('wybrana'); tryb.children[1].classList.remove('wybrana'); cwicz(); }));
      tryb.appendChild(guzik('opcja', '👁️ Pokaż kolory (czytanie)', function () { tryb.children[1].classList.add('wybrana'); tryb.children[0].classList.remove('wybrana'); aktywne = -1; [].forEach.call(przyciski, function (b) { b.classList.remove('aktywne'); }); pokazWszystko(); }));
      cwicz();
    }
    rysuj();
  }

  /* ---------- 3. Szybki test (wspólny) ----------
     generator() zwraca { pytanie: html, opcje: [{ html, kod, kolor }], dobra: kod, klucz: 'p:M', wyjasnienie: html } */
  function szybkiTest(panel, generator, ile, tytul) {
    ile = ile || 10;
    var nr = 0, dobre = 0;
    var ramka = N.el('div', 'ekran-zabawy mapa-test');
    if (tytul) panel.appendChild(N.el('p', '', tytul));
    panel.appendChild(ramka);
    function nastepne() {
      ramka.innerHTML = '';
      if (nr >= ile) {
        ramka.innerHTML = '<div class="scena" aria-hidden="true">' + (dobre >= ile * 0.8 ? '🏆' : dobre >= ile * 0.5 ? '👍' : '💪') + '</div><p class="wielkie-zdanie">' + dobre + ' / ' + ile + '</p>';
        ramka.appendChild(guzik('przycisk', '🔁 Nowe pytania', function () { nr = 0; dobre = 0; nastepne(); }));
        return;
      }
      var q = generator();
      ramka.appendChild(N.el('p', 'licznik', 'Pytanie ' + (nr + 1) + ' z ' + ile));
      ramka.appendChild(N.el('div', 'mapa-pytanie-duze', q.pytanie));
      var rzad = N.el('div', 'mapa-paleta');
      var info = N.el('div', '');
      var zrobione = false;
      N.potasuj(q.opcje).forEach(function (o) {
        var b = guzik('mapa-wybor', o.html, function () {
          if (zrobione) return;
          zrobione = true;
          var ok = o.kod === q.dobra;
          if (ok) dobre++;
          zapiszWynik(q.klucz, ok);
          [].forEach.call(rzad.children, function (x) { if (x.dataset.kod === q.dobra) x.classList.add('dobra'); });
          if (!ok) b.classList.add('zla');
          info.innerHTML = '<p class="odpowiedz ' + (ok ? 'dobra' : 'zla') + '">' + (ok ? '✅ Dobrze! ' : '❌ ') + (q.wyjasnienie || '') + '</p>' +
            (ok ? (q.powod ? '<p class="mapa-powod">💡 ' + q.powod + '</p>' : '') : dlaczego(q.opisOpcji ? q.opisOpcji(o.kod) : o.html, null, q.powod || ''));
          info.appendChild(guzik('przycisk maly', nr + 1 < ile ? 'Dalej ➜' : 'Wynik 🏁', function () { nr++; nastepne(); }));
        });
        b.dataset.kod = o.kod;
        if (o.kolor) b.style.setProperty('--kolor', o.kolor);
        rzad.appendChild(b);
      });
      ramka.appendChild(rzad);
      ramka.appendChild(info);
    }
    nastepne();
  }

  /* generatory pytań */
  function opcjePalety(paleta) {
    return paleta.map(function (p) { return { html: '<b>' + N.e(p.krotko) + '</b>' + (p.pytania ? '<small>' + N.e(p.pytania) + '</small>' : ''), kod: p.kod, kolor: p.kolor }; });
  }
  function wybierzWazone(lista, klucz) {
    /* słabsze rzeczy (i jeszcze nieznane) losujemy częściej */
    var wagi = lista.map(function (x) { var s = skutecznosc(klucz(x)); return s === null ? 1.5 : 1 + 3 * (1 - s); });
    var suma = wagi.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * suma;
    for (var i = 0; i < lista.length; i++) { r -= wagi[i]; if (r <= 0) return lista[i]; }
    return lista[lista.length - 1];
  }
  function pytanieRzad() {
    var paleta = paletaPrzypadkow();
    var r = wybierzWazone(KURS.mapa.rzad, function (x) { return 'p:' + x[2]; });
    var p = wPalecie(paleta, r[2]);
    return {
      pytanie: '<span class="mapa-podpowiedz">' + N.e(r[0]) + '</span><p>' + pokoloruj(r[1], 'var(--akcent)') + '</p><small>W jakim przypadku jest zaznaczone słowo?</small>',
      opcje: opcjePalety(paleta), dobra: r[2], klucz: 'p:' + r[2],
      wyjasnienie: '<b>' + N.e(p.nazwa) + '</b> (' + N.e(p.pytania) + ') – ' + N.e(r[0]) + '.',
      powod: powodRzad(r), opisOpcji: function (k) { return opisWyboru(paleta, k); }
    };
  }
  var PRZYIMKI = (function () {
    var z = {};
    KURS.mapa.przypadki.forEach(function (p) { p.przyimki.forEach(function (x) { x.split(/[ /]+/).forEach(function (w) { if (/^[a-ząćęłńóśźż]+$/.test(w)) z[w] = 1; }); }); });
    return z;
  })();
  /* powód dla szybkiego pytania: przyimek albo czasownik wymaga przypadku */
  function powodRzad(r) {
    var p = wPalecie(paletaPrzypadkow(), r[2]), h = r[0];
    if (r[2] === 'W') return 'Mówimy bezpośrednio do tej osoby, zwracamy się do niej – dlatego wołacz.';
    var slowo = (r[1].match(/\{([^}]+)\}/) || [])[1] || '';
    var przed = r[1].split('{')[0].trim();
    var gole = { M: 'kto? co?', D: 'kogo? czego?', C: 'komu? czemu?', B: 'kogo? co?', N: 'kim? czym?', Ms: 'kim? czym?' }[r[2]];
    var pytanie = przed ? 'Zapytaj: „' + N.e(przed) + ' ' + gole + '” – ' + N.e(slowo) + '.' : 'Zapytaj: ' + gole;
    var czyPrzyimek = PRZYIMKI[h.split(' ')[0]];
    return (czyPrzyimek ? 'Po przyimku „' + N.e(h) + '” używamy przypadku: <b>' : 'Czasownik „' + N.e(h) + '” łączy się z przypadkiem: <b>') +
      N.e(p.nazwa.toLowerCase()) + '</b>. ' + pytanie;
  }
  var POWODY_RAMEK = [
    '„To jest / to są” + kto? co? → mianownik.',
    '„Nie ma” to przeczenie: nie ma kogo? czego? → dopełniacz.',
    '„Przyglądać się” – komu? czemu? → celownik.',
    '„Widzieć” – kogo? co? → biernik.',
    '„Przed” (gdzie?) – przed kim? przed czym? → narzędnik.',
    '„Myśleć o” – o kim? o czym? → miejscownik.',
    'Zwracamy się do kogoś → wołacz.'
  ];
  function wzoryRzeczownikow() { return KURS.wzory.filter(function (w) { return w.nazwa.indexOf('przymiotnik') < 0; }); }
  function pytanieForma() {
    var w = losowy(wzoryRzeczownikow());
    var liczba = Math.random() < 0.6 ? 'lp' : 'lm';
    var i = wybierzWazone([0, 1, 2, 3, 4, 5, 6], function (x) { return 'p:' + KURS.mapa.przypadki[x].kod; });
    var dobra = w[liczba][i], przyp = KURS.mapa.przypadki[i];
    var inne = N.potasuj(w[liczba].filter(function (f) { return f !== dobra; }).filter(function (f, j, a) { return a.indexOf(f) === j; })).slice(0, 3);
    var ramka = KURS.mapa.ramki[liczba][i].replace('{}', '<span class="mapa-luka">___</span>');
    return {
      pytanie: '<div class="scena" aria-hidden="true">' + w.obrazek + '</div><p>' + ramka + '</p><small>słowo: <b>' + N.e(w.nazwa.split(' ')[0]) + '</b>, ' + (liczba === 'lp' ? 'liczba pojedyncza' : 'liczba mnoga') + '</small>',
      opcje: [{ html: N.e(dobra), kod: dobra }].concat(inne.map(function (f) { return { html: N.e(f), kod: f }; })),
      dobra: dobra, klucz: 'p:' + przyp.kod,
      wyjasnienie: KURS.mapa.ramki[liczba][i].replace('{}', '<b>' + N.e(dobra) + '</b>') + ' – to <b>' + przyp.nazwa.toLowerCase() + '</b> (' + przyp.pytania + ').',
      powod: POWODY_RAMEK[i],
      opisOpcji: function (f) {
        var przyp = [];
        w[liczba].forEach(function (x, j) { if (x === f) przyp.push(KURS.mapa.przypadki[j].nazwa.toLowerCase()); });
        return '„' + N.e(f) + '” – ta forma to ' + (przyp.length ? przyp.join(' lub ') : 'inny przypadek') + ', a w tym zdaniu potrzebny jest ' + przyp_nazwa(i) + '.';
      }
    };
  }
  function przyp_nazwa(i) { return KURS.mapa.przypadki[i].nazwa.toLowerCase(); }
  function slowaZTekstow(teksty) {
    var lista = [];
    teksty.forEach(function (t) {
      var zdania = t.tekst.match(/[^.!?…]+(?:[.!?…]+”?|$)/g) || [t.tekst];
      zdania.forEach(function (z) {
        z.replace(/\{([^}|]+)\|([^}|]+)(?:\|([^}]+))?\}/g, function (c, s, kod) { lista.push({ s: s, kod: kod, zdanie: z, powod: arguments[3] || '' }); return c; });
      });
    });
    return lista;
  }
  function pytanieZTekstu(teksty, paleta, prefiks, polecenie) {
    var lista = slowaZTekstow(teksty);
    var x = wybierzWazone(lista, function (y) { return prefiks + y.kod; });
    var zdanie = N.e(x.zdanie).replace(/\{([^}|]+)\|([^}|]+)(?:\|([^}]+))?\}/g, function (c, s) {
      return s === x.s ? '<mark class="mapa-slowo" style="--kolor:var(--akcent)">' + s + '</mark>' : s;
    });
    var p = wPalecie(paleta, x.kod);
    return {
      pytanie: '<p>' + zdanie + '</p><small>' + polecenie + '</small>',
      opcje: opcjePalety(paleta), dobra: x.kod, klucz: prefiks + x.kod,
      wyjasnienie: '„' + N.e(x.s) + '” to <b>' + N.e(p.nazwa) + '</b>' + (p.pytania ? ' (' + N.e(p.pytania) + ')' : '') + '.',
      powod: N.e(x.powod || p.wskazowka), opisOpcji: function (k) { return opisWyboru(paleta, k); }
    };
  }
  function pytanieTryb() {
    var paleta = paletaTrybow();
    var c = losowy(KURS.mapa.czasowniki);
    var kod = wybierzWazone(['oz', 'rk', 'pp'], function (k) { return 't:' + k; });
    var forma;
    if (kod === 'oz') forma = losowy(c.ter.concat(c.prz));
    else if (kod === 'rk') forma = losowy(c.roz);
    else forma = losowy(c.pp);
    var p = wPalecie(paleta, kod);
    return {
      pytanie: '<div class="scena" aria-hidden="true">' + c.obrazek + '</div><p class="wielkie-zdanie">' + N.e(forma) + '</p><small>Jaki to tryb? (czasownik: ' + N.e(c.inf) + ')</small>',
      opcje: opcjePalety(paleta), dobra: kod, klucz: 't:' + kod,
      wyjasnienie: '„' + N.e(forma) + '” – <b>' + N.e(p.nazwa) + '</b>: ' + N.e(p.krotko === 'oznajmujący' ? 'zwykła forma, mówi o tym, co jest naprawdę' : p.krotko === 'rozkazujący' ? 'prośba albo polecenie' : 'forma z „by” – marzenie, warunek, grzeczność') + '.',
      powod: N.e(POWODY_TRYBOW[kod]), opisOpcji: function (k) { return opisWyboru(paleta, k); }
    };
  }
  function pytaniePrzeksztalc() {
    var c = losowy(KURS.mapa.czasowniki);
    var kod = wybierzWazone(['rk', 'pp', 'oz'], function (k) { return 't:' + k; });
    var ty = c.ter[1], dop = c.zdanie;
    var rozkaz = cap(c.roz[0]) + ' ' + dop + '!';
    var warunek = cap(c.prz[0]) + 'byś ' + dop + '.';
    var przeszly = cap(c.prz[0]) + 'eś ' + dop + '.';
    var cel = { rk: ['tryb rozkazujący (prośba)', rozkaz], pp: ['tryb przypuszczający', warunek], oz: ['czas przeszły (tryb oznajmujący)', przeszly] }[kod];
    return {
      pytanie: '<div class="scena" aria-hidden="true">' + c.obrazek + '</div><p>Ty ' + N.e(ty) + ' ' + N.e(dop) + '.</p><small>Zamień na: <b>' + cel[0] + '</b></small>',
      opcje: [{ html: N.e(rozkaz), kod: 'rk' }, { html: N.e(warunek), kod: 'pp' }, { html: N.e(przeszly), kod: 'oz' }],
      dobra: kod, klucz: 't:' + kod, wyjasnienie: 'Poprawnie: <b>' + N.e(cel[1]) + '</b>',
      powod: { rk: 'Prośba do „ty” to tryb rozkazujący: krótka forma i wykrzyknik – ' + N.e(rozkaz),
        pp: 'Tryb przypuszczający = forma czasu przeszłego + „by” + końcówka „-ś” dla „ty”: ' + N.e(warunek),
        oz: 'Czas przeszły dla „ty” (mężczyzna) ma końcówkę „-łeś”: ' + N.e(przeszly) }[kod],
      opisOpcji: function (k) { return { rk: 'tryb rozkazujący (prośba, polecenie)', pp: 'tryb przypuszczający (z „by”)', oz: 'czas przeszły (fakt, który już był)' }[k]; }
    };
  }
  function cap(s) { return s.charAt(0).toLocaleUpperCase('pl') + s.slice(1); }

  /* ---------- 4. Siedem przypadków ---------- */
  function przypadki() {
    N.tytul('7 przypadków');
    var t = N.tresc;
    t.innerHTML = '<p class="okruszki"><a href="#/gramatyka">Mapa gramatyki</a> › 7 przypadków</p><h1>🎨 Siedem przypadków</h1>';
    zakladki(t, [
      ['🎨 Poznaj', poznajPrzypadki],
      ['🧮 Odmieniacz', odmieniacz],
      ['📍 Przyimki i czasowniki', sciagaRzadu],
      ['🎯 Dopasuj w tekście', function (p) { tekstDoDopasowania(p, KURS.mapa.tekstyPrzypadki, paletaPrzypadkow(), 'p:', 'Kliknij kolorowe miejsce w tekście i wybierz przypadek. Zadaj sobie pytanie: kogo? czego? komu? Gotowe słowo dostaje swój kolor.'); }],
      ['⚡ Szybki test', function (p) { szybkiTest(p, function () { return Math.random() < 0.55 ? pytanieRzad() : pytanieForma(); }, 10, 'Dziesięć szybkich pytań: rozpoznaj przypadek albo wybierz dobrą formę.'); }]
    ]);
  }
  function poznajPrzypadki(panel) {
    var m = KURS.mapa;
    var html = '<div class="ramka mapa-zdanie-pomocy"><b>🧠 Zdanie do zapamiętania kolejności:</b><p>' + m.zdanieDoKolejnosci.split(' ').map(function (s, i) {
      var k = m.przypadki[i].kod;
      return '<span style="--kolor:var(--' + k + ')"><b>' + s.charAt(0) + '</b>' + s.slice(1) + '</span>';
    }).join(' ') + '</p><small>Pierwsze litery: M D C B N M W – mianownik, dopełniacz, celownik, biernik, narzędnik, miejscownik, wołacz.</small></div>';
    html += '<h2>🐈 Jeden kot – siedem przypadków</h2><div class="mapa-scena">' + m.przypadki.map(function (p) {
      return '<div class="mapa-kadr" style="--kolor:var(--' + p.kod + ')"><span class="mapa-znak">' + p.kod + '</span><div class="mapa-emoji" aria-hidden="true">' + p.scena[0] + '</div><b>' + N.e(p.scena[1]) + '</b><small>' + N.e(p.pytania) + '</small></div>';
    }).join('') + '</div><h2>📘 Każdy przypadek dokładnie</h2>';
    panel.innerHTML = html;
    m.przypadki.forEach(function (p, i) {
      var d = N.el('details', 'mapa-szczegoly');
      d.style.setProperty('--kolor', 'var(--' + p.kod + ')');
      if (i === 0) d.open = true;
      var chipy = function (lista) { return lista.length ? '<div class="mapa-chipy">' + lista.map(function (x) { return '<span>' + N.e(x) + '</span>'; }).join('') + '</div>' : '<p class="dopisek">—</p>'; };
      d.innerHTML = '<summary><span class="mapa-znak">' + p.kod + '</span> <span aria-hidden="true">' + p.obrazek + '</span> <b>' + p.nazwa + '</b> <small>' + N.e(p.pytania) + '</small></summary>' +
        '<div class="mapa-wnetrze"><h3>Kiedy?</h3><ul>' + p.kiedy.map(function (k) { return '<li>' + N.e(k) + '</li>'; }).join('') + '</ul>' +
        '<h3>Przyimki</h3>' + chipy(p.przyimki) + '<h3>Czasowniki</h3>' + chipy(p.czasowniki) +
        '<h3>Końcówki</h3><div class="przewijanie"><table><thead><tr><th>rodzaj</th><th>liczba pojedyncza</th><th>liczba mnoga</th></tr></thead><tbody>' +
        p.koncowki.map(function (w) { return '<tr><td>' + N.e(w[0]) + '</td><td>' + N.e(w[1]) + '</td><td>' + N.e(w[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<h3>Przykłady</h3><ul class="mapa-przyklady">' + p.przyklady.map(function (x) { return '<li><span aria-hidden="true">' + x[0] + '</span> ' + pokoloruj(x[1], 'var(--' + p.kod + ')') + '</li>'; }).join('') + '</ul>' +
        '<h3>Częsty błąd</h3><p class="blad-zle">❌ <s>' + N.e(p.blad[0]) + '</s></p><p class="blad-dobrze">✅ <b>' + N.e(p.blad[1]) + '</b></p><small>' + N.e(p.blad[2]) + '</small></div>';
      panel.appendChild(d);
    });
  }
  function odmieniacz(panel) {
    var wzory = wzoryRzeczownikow(), w = 0, zakryte = false;
    panel.appendChild(N.el('p', '', 'Wybierz słowo. Zobaczysz je we wszystkich przypadkach, w zdaniach. <b>Pogrubiona część</b> to końcówka.'));
    var wybor = N.el('div', 'opcje mapa-przewijane');
    panel.appendChild(wybor);
    var przelacz = guzik('przycisk drugi maly', '🙈 Zakryj formy (sprawdź się)', function () { zakryte = !zakryte; rysuj(); });
    panel.appendChild(przelacz);
    var miejsce = N.el('div', 'mapa-odmiana');
    panel.appendChild(miejsce);
    wzory.forEach(function (x, i) { wybor.appendChild(guzik('opcja', '<span aria-hidden="true">' + x.obrazek + '</span> ' + N.e(x.nazwa.split(' ')[0]), function () { w = i; rysuj(); })); });
    function temat(formy) {
      var a = formy[0];
      formy.forEach(function (f) { var i = 0; while (i < a.length && a.charAt(i) === f.charAt(i)) i++; a = a.slice(0, i); });
      return a;
    }
    function forma(f, t) {
      if (zakryte) return '<button type="button" class="mapa-zakryte" data-f="' + N.e(f) + '">❓</button>';
      return f.indexOf(t) === 0 && t.length ? N.e(t) + '<b>' + N.e(f.slice(t.length)) + '</b>' : '<b>' + N.e(f) + '</b>';
    }
    function rysuj() {
      [].forEach.call(wybor.children, function (b, i) { b.classList.toggle('wybrana', i === w); });
      przelacz.textContent = zakryte ? '👁️ Pokaż wszystkie formy' : '🙈 Zakryj formy (sprawdź się)';
      var x = wzory[w], tlp = temat(x.lp), tlm = temat(x.lm);
      miejsce.innerHTML = '<h3><span aria-hidden="true">' + x.obrazek + '</span> ' + N.e(x.nazwa) + '</h3>' + KURS.mapa.przypadki.map(function (p, i) {
        return '<div class="mapa-wiersz" style="--kolor:var(--' + p.kod + ')"><span class="mapa-znak">' + p.kod + '</span>' +
          '<div><small>' + p.nazwa + ' · ' + N.e(p.pytania) + '</small>' +
          '<p>' + KURS.mapa.ramki.lp[i].replace('{}', '<span class="mapa-forma">' + forma(x.lp[i], tlp) + '</span>') + '</p>' +
          '<p>' + KURS.mapa.ramki.lm[i].replace('{}', '<span class="mapa-forma">' + forma(x.lm[i], tlm) + '</span>') + '</p></div></div>';
      }).join('');
      [].forEach.call(miejsce.querySelectorAll('.mapa-zakryte'), function (b) { b.onclick = function () { b.outerHTML = '<b>' + N.e(b.dataset.f) + '</b>'; }; });
    }
    rysuj();
  }
  function sciagaRzadu(panel) {
    panel.innerHTML = '<p>Po tych słowach zawsze (albo zwykle) stoi dany przypadek. Ucz się ich razem: <b>bez + cukru</b>, <b>pomagam + mamie</b>.</p>' +
      '<div class="mapa-sciaga">' + KURS.mapa.przypadki.filter(function (p) { return p.przyimki.length || p.czasowniki.length; }).map(function (p) {
        return '<div class="kafel" style="--kolor:var(--' + p.kod + ');border-top:8px solid var(--' + p.kod + ')"><strong><span class="mapa-znak">' + p.kod + '</span> ' + p.nazwa + ' <small>' + N.e(p.pytania) + '</small></strong>' +
          (p.przyimki.length ? '<small>przyimki:</small><div class="mapa-chipy">' + p.przyimki.map(function (x) { return '<span>' + N.e(x) + '</span>'; }).join('') + '</div>' : '') +
          (p.czasowniki.length ? '<small>czasowniki:</small><div class="mapa-chipy">' + p.czasowniki.map(function (x) { return '<span>' + N.e(x) + '</span>'; }).join('') + '</div>' : '') + '</div>';
      }).join('') + '</div><div class="uwaga">⚠️ <strong>Uwaga:</strong> „w”, „na”, „za”, „nad”, „pod”, „przed” mają dwa przypadki. <b>Gdzie?</b> → miejscownik (w szkole) albo narzędnik (pod stołem). <b>Dokąd?</b> → biernik (w góry, na pocztę, pod stół).</div>';
  }

  /* ---------- 5. Części mowy ---------- */
  function czesci() {
    N.tytul('Części mowy');
    var t = N.tresc;
    t.innerHTML = '<p class="okruszki"><a href="#/gramatyka">Mapa gramatyki</a> › Części mowy</p><h1>🧱 Części mowy</h1>';
    zakladki(t, [
      ['🎨 Poznaj', poznajCzesci],
      ['🎯 Dopasuj w tekście', function (p) { tekstDoDopasowania(p, KURS.mapa.tekstyCzesci, paletaCzesci(), 'c:', 'Każde słowo w tekście to jakaś część mowy. Kliknij słowo i wybierz, czym ono jest.'); }],
      ['🔎 Polowanie', polowanie],
      ['⚡ Szybki test', function (p) { szybkiTest(p, function () { return pytanieZTekstu(KURS.mapa.tekstyCzesci, paletaCzesci(), 'c:', 'Jaką częścią mowy jest zaznaczone słowo?'); }, 10); }]
    ]);
  }
  function poznajCzesci(panel) {
    var odm = KURS.mapa.czesci.filter(function (c) { return c.odmienna.indexOf('tak') === 0 || c.odmienna.indexOf('zwykle') === 0; });
    var nie = KURS.mapa.czesci.filter(function (c) { return odm.indexOf(c) < 0; });
    function kafle(lista) {
      return '<div class="siatka">' + lista.map(function (c) {
        return '<div class="kafel mapa-czesc" style="--kolor:' + c.kolor + '"><span class="ikona" aria-hidden="true">' + c.obrazek + '</span><strong><span class="mapa-znak">' + N.e(c.nazwa) + '</span></strong>' +
          '<small><b>Pytanie:</b> ' + N.e(c.pytanie) + '</small><small><b>Rola:</b> ' + N.e(c.rola) + '</small><small><b>Odmienia się?</b> ' + N.e(c.odmienna) + '</small>' +
          '<div class="mapa-chipy">' + c.przyklady.map(function (x) { return '<span>' + N.e(x) + '</span>'; }).join('') + '</div><small>💡 ' + N.e(c.rozpoznaj) + '</small></div>';
      }).join('') + '</div>';
    }
    panel.innerHTML = '<h2>🔄 Odmienne – zmieniają końcówki</h2>' + kafle(odm) + '<h2>🧊 Nieodmienne – zawsze takie same</h2>' + kafle(nie) +
      '<h2>👀 Zdanie w kolorach</h2><div class="ramka mapa-tekst">' + kolorowyTekst(KURS.mapa.tekstyCzesci[0].tekst, paletaCzesci()) + '</div>' + legenda(paletaCzesci());
  }
  function kolorowyTekst(tekst, paleta) {
    return N.e(tekst).replace(/\{([^}|]+)\|([^}|]+)(?:\|([^}]+))?\}/g, function (c, s, kod) {
      var p = wPalecie(paleta, kod);
      return '<span class="mapa-klik gotowe" style="--kolor:' + p.kolor + '">' + s + '<sub>' + N.e(p.krotko) + '</sub></span>';
    });
  }
  function polowanie(panel) {
    var paleta = paletaCzesci(), nrTekstu = 0;
    panel.appendChild(N.el('p', '', 'Znajdź w tekście <b>wszystkie</b> słowa jednego rodzaju. Kliknij je. Zła odpowiedź na chwilę zaświeci się na czerwono.'));
    var miejsce = N.el('div', '');
    panel.appendChild(miejsce);
    function runda() {
      var t = KURS.mapa.tekstyCzesci[nrTekstu % KURS.mapa.tekstyCzesci.length];
      var obecne = {};
      t.tekst.replace(/\{[^}|]+\|([^}|]+)(?:\|[^}]+)?\}/g, function (c, kod) { obecne[kod] = (obecne[kod] || 0) + 1; return c; });
      var mozliwe = paleta.filter(function (p) { return obecne[p.kod]; });
      var cel = wybierzWazone(mozliwe, function (p) { return 'c:' + p.kod; });
      var szukane = obecne[cel.kod], znalezione = 0, bledy = 0;
      miejsce.innerHTML = '<div class="mapa-cel" style="--kolor:' + cel.kolor + '"><span aria-hidden="true">' + cel.obrazek + '</span> Znajdź: <b>' + N.e(cel.nazwa) + '</b> <small>(' + N.e(cel.pytania) + ')</small> – <span class="mapa-ile">0 / ' + szukane + '</span></div>';
      var pole = N.el('div', 'ramka mapa-tekst');
      pole.innerHTML = N.e(t.tekst).replace(/\{([^}|]+)\|([^}|]+)(?:\|([^}]+))?\}/g, function (c, s, kod) { return '<button type="button" class="mapa-klik" data-k="' + kod + '">' + s + '</button>'; });
      miejsce.appendChild(pole);
      var dol = N.el('div', 'mapa-dol');
      miejsce.appendChild(dol);
      [].forEach.call(pole.querySelectorAll('.mapa-klik'), function (b) {
        b.onclick = function () {
          if (b.classList.contains('gotowe') || znalezione >= szukane) return;
          if (b.dataset.k === cel.kod) {
            b.className = 'mapa-klik gotowe';
            b.style.setProperty('--kolor', cel.kolor);
            znalezione++;
            miejsce.querySelector('.mapa-ile').textContent = znalezione + ' / ' + szukane;
            if (znalezione === szukane) {
              var ok = bledy === 0;
              zapiszWynik('c:' + cel.kod, ok);
              dol.innerHTML = '<p class="odpowiedz ' + (ok ? 'dobra' : 'zla') + '">' + (ok ? '🎉 Wszystkie znalezione, bez błędów!' : '✅ Wszystkie znalezione. Pomyłki: ' + bledy + '.') + '</p>';
              dol.appendChild(guzik('przycisk maly', 'Następna runda ➜', function () { nrTekstu++; runda(); }));
            }
          } else {
            bledy++;
            var p = wPalecie(paleta, b.dataset.k);
            b.classList.add('pudlo');
            dol.innerHTML = '<p class="odpowiedz zla">„' + N.e(b.textContent) + '” to ' + N.e(p.nazwa) + '.</p>';
            setTimeout(function () { b.classList.remove('pudlo'); }, 700);
          }
        };
      });
    }
    runda();
  }

  /* ---------- 6. Tryby, czasy i aspekt ---------- */
  function tryby() {
    N.tytul('Tryby, czasy i aspekt');
    var t = N.tresc;
    t.innerHTML = '<p class="okruszki"><a href="#/gramatyka">Mapa gramatyki</a> › Tryby, czasy i aspekt</p><h1>🕰️ Tryby, czasy i aspekt</h1>';
    zakladki(t, [
      ['🎨 Poznaj', poznajTryby],
      ['🛠️ Kreator form', kreator],
      ['🎯 Dopasuj w tekście', function (p) { tekstDoDopasowania(p, KURS.mapa.tekstyTryby, paletaTrybow(), 't:', 'Kliknij czasownik i wybierz tryb: oznajmujący (fakt), rozkazujący (prośba) albo przypuszczający (z „by”).'); }],
      ['⚡ Szybki test', function (p) { szybkiTest(p, function () { var r = Math.random(); return r < 0.4 ? pytanieTryb() : r < 0.75 ? pytaniePrzeksztalc() : pytanieZTekstu(KURS.mapa.tekstyTryby, paletaTrybow(), 't:', 'W jakim trybie jest zaznaczony czasownik?'); }, 10); }]
    ]);
  }
  function poznajTryby(panel) {
    var m = KURS.mapa;
    panel.innerHTML = '<h2>🎭 Trzy tryby</h2><div class="siatka">' + m.tryby.map(function (t) {
      return '<div class="kafel mapa-czesc" style="--kolor:' + t.kolor + '"><span class="ikona" aria-hidden="true">' + t.obrazek + '</span><strong><span class="mapa-znak">' + N.e(t.nazwa) + '</span></strong>' +
        '<small><b>Po co?</b> ' + N.e(t.rola) + '</small><small><b>Budowa:</b> ' + N.e(t.budowa) + '</small><ul class="mapa-przyklady">' + t.przyklady.map(function (x) { return '<li>' + N.e(x) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>' +
      '<h2>⏳ Oś czasu</h2><div class="mapa-os">' + m.czasy.map(function (c) {
        return '<div><span class="mapa-emoji" aria-hidden="true">' + c.obrazek + '</span><b>' + N.e(c.nazwa) + '</b><small>' + N.e(c.budowa) + '</small><em>' + N.e(c.przyklad) + '</em></div>';
      }).join('') + '</div>' +
      '<h2>🔁 Aspekt: niedokonany i dokonany</h2><div class="siatka mala">' +
      '<div class="kafel"><span class="ikona" aria-hidden="true">🔄</span><strong>niedokonany</strong><small>proces, powtarzanie, „w trakcie”. Ma czas teraźniejszy.</small><small><em>Czytałem książkę cały wieczór.</em></small></div>' +
      '<div class="kafel"><span class="ikona" aria-hidden="true">✅</span><strong>dokonany</strong><small>wynik, koniec, jeden raz. Nie ma czasu teraźniejszego.</small><small><em>Przeczytałem książkę. Jutro przeczytam drugą.</em></small></div></div>' +
      '<div class="przewijanie"><table><thead><tr><th>niedokonany 🔄</th><th>dokonany ✅</th></tr></thead><tbody>' + m.aspekt.map(function (a) { return '<tr><td>' + N.e(a[0]) + '</td><td><b>' + N.e(a[1]) + '</b></td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function kreator(panel) {
    var c = 0, rodzaj = 'm';
    panel.appendChild(N.el('p', '', 'Wybierz czasownik i zobacz wszystkie jego formy w kolorach trybów.'));
    var wybor = N.el('div', 'opcje mapa-przewijane');
    panel.appendChild(wybor);
    var plec = N.el('div', 'opcje');
    panel.appendChild(plec);
    var miejsce = N.el('div', '');
    panel.appendChild(miejsce);
    KURS.mapa.czasowniki.forEach(function (x, i) { wybor.appendChild(guzik('opcja', '<span aria-hidden="true">' + x.obrazek + '</span> ' + N.e(x.inf), function () { c = i; rysuj(); })); });
    [['m', '👨 forma męska'], ['z', '👩 forma żeńska']].forEach(function (r) { plec.appendChild(guzik('opcja', r[1], function () { rodzaj = r[0]; rysuj(); })); });
    function rysuj() {
      var x = KURS.mapa.czasowniki[c], t = KURS.mapa.tryby, z = rodzaj === 'z';
      [].forEach.call(wybor.children, function (b, i) { b.classList.toggle('wybrana', i === c); });
      plec.children[0].classList.toggle('wybrana', !z);
      plec.children[1].classList.toggle('wybrana', z);
      var osoby = ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni'];
      var przJa = z ? x.prz[1] + 'm' : (x.prz[0] + 'em');
      var przTy = z ? x.prz[1] + 'ś' : (x.prz[0] + 'eś');
      var ppTy = (z ? x.prz[1] : x.prz[0]) + 'byś';
      var przysz = x.inf === 'być' ? 'będę' : 'będę ' + (z ? x.prz[1] : x.prz[0]);
      function kol(kod, tytul, wiersze) {
        var tr = t.filter(function (q) { return q.kod === kod; })[0];
        return '<div class="mapa-kolumna" style="--kolor:' + tr.kolor + '"><h3><span aria-hidden="true">' + tr.obrazek + '</span> ' + tytul + '</h3>' + wiersze.map(function (w) { return '<p><small>' + N.e(w[0]) + '</small> <b>' + N.e(w[1]) + '</b></p>'; }).join('') + '</div>';
      }
      miejsce.innerHTML = '<h2><span aria-hidden="true">' + x.obrazek + '</span> ' + N.e(x.inf) + '</h2><div class="mapa-kolumny">' +
        kol('oz', 'oznajmujący – teraz', osoby.map(function (o, i) { return [o, x.ter[i]]; })) +
        kol('oz', 'oznajmujący – przeszły', [['ja', przJa], ['ty', przTy], ['on', x.prz[0]], ['ona', x.prz[1]], ['oni', x.prz[2]]]) +
        kol('oz', 'oznajmujący – przyszły', [['ja', przysz]]) +
        kol('rk', 'rozkazujący', [['(ty)', x.roz[0] + '!'], ['(my)', x.roz[1] + '!'], ['(wy)', x.roz[2] + '!'], ['(on, ona)', 'niech ' + (x.inf === 'być' ? 'będzie' : x.ter[2]) + '!'], ['zakaz', 'nie ' + x.roz[0] + '!']]) +
        kol('pp', 'przypuszczający', [['ja', z ? x.pp[1] : x.pp[0]], ['ty', ppTy], ['on', x.pp[2]], ['oni', x.pp[3]]]) + '</div>' +
        '<p class="dopisek">Przykład: Ty ' + N.e(x.ter[1]) + ' ' + N.e(x.zdanie) + '. → <b>' + N.e(cap(x.roz[0])) + ' ' + N.e(x.zdanie) + '!</b> → <b>' + N.e(cap(ppTy)) + ' ' + N.e(x.zdanie) + '.</b></p>';
    }
    rysuj();
  }

  /* ---------- 7. Więcej tematów (dawna strona gramatyki) ---------- */
  function wiecej() {
    N.tytul('Gramatyka – więcej tematów');
    var t = N.tresc;
    t.innerHTML = '<p class="okruszki"><a href="#/gramatyka">Mapa gramatyki</a> › Więcej tematów</p><h1>📚 Więcej tematów</h1>' +
      '<div class="ramka"><h2>🧮 Tablice odmiany</h2><p>Kolorowe tablice z przykładami w zdaniach.</p><a class="przycisk" href="#/odmiana">Otwórz tablice odmiany</a></div>';
    KURS.gramatyka.forEach(function (g) {
      t.appendChild(N.el('h2', '', g.obrazek + ' ' + N.e(g.tytul)));
      g.bloki.forEach(function (b) { t.appendChild(N.blok(b)); });
    });
  }

  /* ---------- 8. Trening mieszany ---------- */
  function trening() {
    N.tytul('Trening gramatyki');
    var t = N.tresc;
    t.innerHTML = '<p class="okruszki"><a href="#/gramatyka">Mapa gramatyki</a> › Trening</p><h1>🎲 Trening słabych punktów</h1>';
    var panel = N.el('div', '');
    t.appendChild(panel);
    var generatory = [
      pytanieRzad, pytanieForma, pytanieTryb, pytaniePrzeksztalc,
      function () { return pytanieZTekstu(KURS.mapa.tekstyCzesci, paletaCzesci(), 'c:', 'Jaką częścią mowy jest zaznaczone słowo?'); },
      function () { return pytanieZTekstu(KURS.mapa.tekstyPrzypadki, paletaPrzypadkow(), 'p:', 'W jakim przypadku jest zaznaczone słowo?'); }
    ];
    szybkiTest(panel, function () { return losowy(generatory)(); }, 10, 'Pytania ze wszystkich grup. Najsłabsze tematy pojawiają się częściej.');
    var wyniki = N.el('div', 'ramka');
    wyniki.innerHTML = slabePunkty();
    t.appendChild(wyniki);
  }

  var trasy = { '': start, przypadki: przypadki, czesci: czesci, tryby: tryby, wiecej: wiecej, trening: trening };
  return {
    ustaw: function (narzedzia) { N = narzedzia; },
    pokaz: function (czesci) { (trasy[czesci[1] || ''] || start)(); },
    /* dla feedu: jedno szybkie pytanie o przypadek */
    pytanieRzad: function () { return pytanieRzad(); },
    powodRzad: function (r) { return powodRzad(r); }
  };
})();
