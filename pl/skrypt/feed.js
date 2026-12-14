/* "Feed": a vertical, scroll-snap stream of short cards (like Reels / Shorts) built from the whole course:
   words, definition and gap-fill quizzes, lesson exercises, grammar tips, common mistakes and reading snippets.
   Every card has an id; seen ids are stored in the progress, so nothing repeats until the whole pool has been seen.
   Identical file in both sites. Visible words come from KURS.napisy.feed. */
window.FEED = (function () {
  'use strict';

  var N, pula = null, ostatniTyp = '', poziom = '';
  function T() { return KURS.napisy.feed; }
  function stan() {
    var p = N.postepy();
    p.feed = p.feed || { widziane: {}, obejrzane: 0 };
    return p.feed;
  }
  function los(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mieszaj(a) { return N.potasuj(a); }
  function maloLiter(t) { return String(t).toLocaleLowerCase(KURS.napisy.loc); }

  /* ---------- the pool: a list of cheap descriptors, the card is built only when shown ---------- */
  function zbuduj() {
    var lista = [];
    function dodaj(id, typ, poz, dane) { lista.push({ id: id, typ: typ, poz: poz, d: dane }); }

    KURS.slownik.forEach(function (h, i) {
      dodaj('s' + i, 'slowo', h.poziom, h);
      dodaj('o' + i, 'opis', h.poziom, h);
      var luka = znajdzLuke(h);
      if (luka) dodaj('l' + i, 'luka', h.poziom, { h: h, luka: luka });
    });
    KURS.poziomy.forEach(function (p, pi) {
      p.lekcje.forEach(function (l, li) {
        var adres = '#/lekcja/' + p.kod.toLowerCase() + '/' + (li + 1);
        l.cwiczenia.forEach(function (c, ci) {
          if (c[0] === 'pary') return;
          dodaj('c' + pi + '.' + li + '.' + ci, 'cwiczenie', p.kod, { c: c, l: l, adres: adres, kod: p.kod, nr: li + 1 });
        });
        l.bloki.forEach(function (b, bi) {
          if ((b[0] === 'w' || b[0] === 'u') && b[1].length < 260) {
            dodaj('t' + pi + '.' + li + '.' + bi, 'wskazowka', p.kod, { b: b, l: l, adres: adres, kod: p.kod, nr: li + 1 });
          }
        });
      });
    });
    (KURS.bledy || []).forEach(function (g, gi) {
      g.pozycje.forEach(function (b, bi) { dodaj('b' + gi + '.' + bi, 'blad', '', { b: b, g: g }); });
    });
    Object.keys(KURS.teksty || {}).forEach(function (kod) {
      KURS.teksty[kod].forEach(function (t, ti) {
        t.tekst.split('\n').forEach(function (par, pi) {
          if (par.length > 40) dodaj('r' + kod + ti + '.' + pi, 'czytanie', kod, { t: t, par: par, kod: kod, nr: ti + 1 });
        });
      });
    });
    /* Polish site only: quick case questions from the grammar map */
    if (KURS.mapa && KURS.mapa.rzad) KURS.mapa.rzad.forEach(function (r, i) { dodaj('g' + i, 'przypadek', '', r); });
    return lista;
  }

  /* find the word (or its inflected form) in the example, so that it can be blanked out */
  function znajdzLuke(h) {
    if (!h.przyklad || h.haslo.indexOf(' ') >= 0 || h.haslo.length < 4) return null;
    var rdzen = maloLiter(h.haslo).slice(0, Math.max(3, h.haslo.length - 2));
    var slowa = h.przyklad.split(/(\s+)/);
    for (var i = 0; i < slowa.length; i++) {
      var gole = slowa[i].replace(/[.,!?;:„”"“”()]/g, '');
      if (gole.length >= 3 && maloLiter(gole).indexOf(rdzen) === 0) return { i: i, forma: gole, czesci: slowa };
    }
    return null;
  }

  /* ---------- picking the next card ---------- */
  function wybierz() {
    if (!pula) pula = zbuduj();
    var f = stan();
    function kandydaci() {
      return pula.filter(function (x) { return !f.widziane[x.id] && (!poziom || x.poz === poziom || x.poz === ''); });
    }
    var k = kandydaci();
    if (!k.length) {
      /* everything of this filter was seen: forget it and start again */
      pula.forEach(function (x) { if (!poziom || x.poz === poziom || x.poz === '') delete f.widziane[x.id]; });
      k = kandydaci();
      if (!k.length) return null;
      k.reset = true;
    }
    /* first the kind of card (weighted, never the same twice in a row), then a random card of that kind */
    var wagi = { przypadek: 1.5, slowo: 2, opis: 1.5, luka: 1.5, cwiczenie: 2.5, wskazowka: 1, blad: 1, czytanie: 1 }, grupy = {};
    k.forEach(function (x) { (grupy[x.typ] = grupy[x.typ] || []).push(x); });
    var typy = Object.keys(grupy);
    if (typy.length > 1) typy = typy.filter(function (t) { return t !== ostatniTyp; });
    var suma = 0;
    typy.forEach(function (t) { suma += wagi[t] || 1; });
    var r = Math.random() * suma, typ = typy[0];
    for (var i = 0; i < typy.length; i++) { r -= wagi[typy[i]] || 1; if (r <= 0) { typ = typy[i]; break; } }
    var z = los(grupy[typ]);
    return { opis: z, reset: !!k.reset };
  }

  /* ---------- card builders ---------- */
  function karta(typ, etykieta, poz, zrodlo) {
    var s = N.el('section', 'feed-karta feed-' + typ);
    var g = N.el('div', 'feed-gora');
    g.innerHTML = '<span class="feed-typ">' + etykieta + '</span>' + (poz ? '<span class="feed-poz">' + N.e(poz) + '</span>' : '');
    s.appendChild(g);
    var cialo = N.el('div', 'feed-cialo');
    s.appendChild(cialo);
    var d = N.el('div', 'feed-dol');
    if (zrodlo) d.appendChild(N.el('a', 'feed-link', N.e(zrodlo[0])));
    if (zrodlo) d.lastChild.href = zrodlo[1];
    var dalej = N.el('button', 'feed-dalej', '<span aria-hidden="true">⌄</span> ' + N.e(T().przewin));
    dalej.type = 'button';
    dalej.onclick = function () { var nast = s.nextElementSibling; if (nast) nast.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    d.appendChild(dalej);
    s.appendChild(d);
    s.cialo = cialo;
    return s;
  }
  function doFiszek(slowo, emoji, znaczenie) {
    var b = N.el('button', 'przycisk drugi maly', '💾 ' + N.e(T().zapisz));
    b.type = 'button';
    b.onclick = function () {
      var p = N.postepy();
      p.powtorki = p.powtorki || {};
      if (!p.powtorki[slowo]) p.powtorki[slowo] = { p: 1, k: NAUKA.dzis(), o: emoji, z: znaczenie };
      N.zapisz();
      b.textContent = '✅ ' + T().zapisano;
      b.disabled = true;
    };
    return b;
  }
  function odkryj(przycisk, cel, napisPokaz, napisUkryj) {
    przycisk.onclick = function () {
      cel.hidden = !cel.hidden;
      przycisk.textContent = cel.hidden ? napisPokaz : napisUkryj;
    };
  }
  function opcje(cialo, poprawna, bledne, poOdpowiedzi) {
    var wiersz = N.el('div', 'opcje');
    var info = N.el('div', 'odpowiedz');
    info.setAttribute('aria-live', 'polite');
    var zrobione = false;
    mieszaj([poprawna].concat(bledne)).forEach(function (t) {
      var b = N.el('button', 'opcja', N.e(t));
      b.type = 'button';
      b.onclick = function () {
        if (zrobione) return;
        zrobione = true;
        var ok = t === poprawna;
        b.classList.add(ok ? 'dobra' : 'zla');
        if (!ok) [].forEach.call(wiersz.children, function (x) { if (x.textContent === poprawna) x.classList.add('dobra'); });
        info.className = 'odpowiedz ' + (ok ? 'dobra' : 'zla');
        info.textContent = ok ? T().dobrze : T().zle + ' ' + poprawna;
        N.policz(ok);
        if (poOdpowiedzi) poOdpowiedzi(ok, t);
      };
      wiersz.appendChild(b);
    });
    cialo.appendChild(wiersz);
    cialo.appendChild(info);
  }
  /* explanation box shown after a wrong answer */
  function ramkaDlaczego(cialo, html) {
    var d = N.el('div', 'mapa-dlaczego', '<b>🔍 ' + N.e(T().dlaczego) + '</b>' + html);
    cialo.appendChild(d);
  }
  function hasloOd(slowo) {
    for (var i = 0; i < KURS.slownik.length; i++) if (KURS.slownik[i].haslo === slowo) return KURS.slownik[i];
    return null;
  }
  function innychSlow(h, ile, klucz) {
    var kandydaci = KURS.slownik.filter(function (x) { return x !== h && x.czesc === h.czesc && x.haslo !== h.haslo; });
    if (kandydaci.length < ile) kandydaci = KURS.slownik.filter(function (x) { return x !== h; });
    return mieszaj(kandydaci).slice(0, ile).map(function (x) { return klucz(x); });
  }

  /* wrong options for the gap: inflected forms found in the examples of other words of the same part of speech */
  function innychFormy(h, forma, ile) {
    var wynik = [], proby = mieszaj(KURS.slownik.filter(function (x) { return x !== h && x.czesc === h.czesc; }));
    for (var i = 0; i < proby.length && wynik.length < ile; i++) {
      var l = znajdzLuke(proby[i]);
      if (l && maloLiter(l.forma) !== maloLiter(forma) && wynik.indexOf(l.forma) < 0) wynik.push(l.forma);
    }
    return wynik.length ? wynik : innychSlow(h, ile, function (x) { return x.haslo; });
  }

  var budowniczowie = {
    slowo: function (z) {
      var h = z.d, s = karta('slowo', '📖 ' + T().slowo, h.poziom, [T().wSlowniku, '#/slownik']);
      s.cialo.innerHTML = '<div class="feed-emoji" aria-hidden="true">' + h.obrazek + '</div><h2 class="feed-duze">' + N.e(h.haslo) + '</h2>' +
        '<p class="feed-male">' + N.e(h.czesc) + (h.formy ? ' · ' + N.e(h.formy) : '') + '</p>';
      var def = N.el('p', 'feed-def', N.e(h.definicja));
      def.hidden = true;
      var przyk = N.el('p', 'feed-przyklad', '„' + N.e(h.przyklad) + '”');
      var b = N.el('button', 'przycisk maly', N.e(T().pokazDef));
      b.type = 'button';
      odkryj(b, def, T().pokazDef, T().ukryjDef);
      s.cialo.appendChild(przyk);
      s.cialo.appendChild(b);
      s.cialo.appendChild(def);
      s.cialo.appendChild(doFiszek(h.haslo, h.obrazek, h.definicja));
      return s;
    },
    opis: function (z) {
      var h = z.d, s = karta('opis', '🧠 ' + T().ktoreSlowo, h.poziom, null);
      s.cialo.innerHTML = '<div class="feed-emoji" aria-hidden="true">' + h.obrazek + '</div><p class="feed-pytanie">„' + N.e(h.definicja) + '”</p>';
      opcje(s.cialo, h.haslo, innychSlow(h, 3, function (x) { return x.haslo; }), function (ok, wybrane) {
        if (!ok) {
          var w = hasloOd(wybrane);
          ramkaDlaczego(s.cialo, (w ? '<p>❌ „' + N.e(w.haslo) + '” ' + N.e(T().znaczy) + ': ' + N.e(w.definicja) + '</p>' : '') +
            '<p>✅ „' + N.e(h.haslo) + '” ' + N.e(T().znaczy) + ': ' + N.e(h.definicja) + '</p>');
        }
        s.cialo.appendChild(doFiszek(h.haslo, h.obrazek, h.definicja));
      });
      return s;
    },
    luka: function (z) {
      var h = z.d.h, l = z.d.luka, s = karta('luka', '🧩 ' + T().uzupelnij, h.poziom, null);
      var czesci = l.czesci.slice();
      czesci[l.i] = czesci[l.i].replace(l.forma, '______');
      s.cialo.innerHTML = '<div class="feed-emoji" aria-hidden="true">' + h.obrazek + '</div><p class="feed-pytanie">' + N.e(czesci.join('')) + '</p>';
      opcje(s.cialo, l.forma, innychFormy(h, l.forma, 2), function (ok) {
        if (!ok) ramkaDlaczego(s.cialo, '<p>✅ „' + N.e(l.forma) + '” ' + N.e(T().pasuje) + ' (' + N.e(h.haslo) + ' – ' + N.e(h.definicja) + ').</p><p>„' + N.e(h.przyklad) + '”</p>');
      });
      return s;
    },
    cwiczenie: function (z) {
      var d = z.d, s = karta('cwiczenie', '🎯 ' + T().cwiczenie, d.kod, [d.nr + '. ' + d.l.tytul, d.adres]);
      s.cialo.appendChild(N.cwiczenie(d.c, 0));
      return s;
    },
    wskazowka: function (z) {
      var d = z.d, tip = d.b[0] === 'w', s = karta('wskazowka', (tip ? '💡 ' + T().wskazowka : '⚠️ ' + T().uwaga), d.kod, [d.nr + '. ' + d.l.tytul, d.adres]);
      s.cialo.innerHTML = '<div class="feed-emoji" aria-hidden="true">' + (d.l.obrazek || '💡') + '</div><h3 class="feed-male">' + N.e(d.l.tytul) + '</h3><p class="feed-pytanie">' + N.e(d.b[1]) + '</p>';
      return s;
    },
    blad: function (z) {
      var b = z.d.b, s = karta('blad', '⚠️ ' + T().blad, '', [z.d.g.tytul, '#/bledy']);
      s.cialo.innerHTML = '<div class="feed-emoji" aria-hidden="true">' + z.d.g.obrazek + '</div><p class="blad-zle feed-pytanie">❌ <s>' + N.e(b[0]) + '</s></p>';
      var odp = N.el('div', 'blad-odp', '<p class="blad-dobrze feed-pytanie">✅ <strong>' + N.e(b[1]) + '</strong></p><small>' + N.e(b[2]) + '</small>');
      odp.hidden = true;
      var btn = N.el('button', 'przycisk maly', N.e(T().popraw));
      btn.type = 'button';
      odkryj(btn, odp, T().popraw, T().ukryj);
      s.cialo.appendChild(btn);
      s.cialo.appendChild(odp);
      return s;
    },
    przypadek: function (z) {
      var r = z.d, s = karta('przypadek', '🎨 ' + T().przypadek, '', [T().doMapy, '#/gramatyka/przypadki']);
      var zdanie = N.e(r[1]).replace(/\{([^}]+)\}/, '<mark class="mapa-slowo" style="--kolor:var(--akcent)">$1</mark>');
      s.cialo.innerHTML = '<span class="mapa-podpowiedz">' + N.e(r[0]) + '</span><p class="feed-pytanie">' + zdanie + '</p><p class="feed-male">' + N.e(T().jakiPrzypadek) + '</p>';
      var dobry = KURS.mapa.przypadki.filter(function (p) { return p.kod === r[2]; })[0];
      opcje(s.cialo, dobry.nazwa, KURS.mapa.przypadki.filter(function (p) { return p !== dobry; }).map(function (p) { return p.nazwa; }), function (ok, wybrane) {
        var powod = window.MAPA && MAPA.powodRzad ? MAPA.powodRzad(r) : '';
        if (ok) { if (powod) s.cialo.appendChild(N.el('p', 'mapa-powod', '💡 ' + powod)); return; }
        var twoj = KURS.mapa.przypadki.filter(function (p) { return p.nazwa === wybrane; })[0];
        ramkaDlaczego(s.cialo, '<p>❌ ' + N.e(twoj.nazwa) + ' (' + N.e(twoj.pytania) + ') – ' + N.e(twoj.kiedy[0]) + '</p><p>💡 ' + powod + '</p>');
      });
      return s;
    },
    czytanie: function (z) {
      var d = z.d, s = karta('czytanie', '📚 ' + T().czytanie, d.kod, [d.t.tytul, '#/czytanie/' + d.kod.toLowerCase() + '/' + d.nr]);
      var slowa = '';
      var g = d.t.slowa || {};
      Object.keys(g).filter(function (k) { return maloLiter(d.par).indexOf(k) >= 0; }).slice(0, 4).forEach(function (k) {
        slowa += '<li><span aria-hidden="true">' + g[k][0] + '</span> <strong>' + N.e(k) + '</strong> — ' + N.e(g[k][2]) + '</li>';
      });
      s.cialo.innerHTML = '<div class="feed-emoji" aria-hidden="true">' + d.t.obrazek + '</div><p class="feed-tekst">' + N.e(d.par) + '</p>' +
        (slowa ? '<ul class="feed-slowa">' + slowa + '</ul>' : '');
      return s;
    }
  };

  /* ---------- the page ---------- */
  var kontener, lista, licznik, poziomyEl;
  function dodajKarte() {
    var w = wybierz();
    if (!w) return false;
    var z = w.opis;
    var f = stan();
    f.widziane[z.id] = 1;
    f.obejrzane = (f.obejrzane || 0) + 1;
    ostatniTyp = z.typ;
    if (w.reset) lista.appendChild(komunikat(T().odNowa));
    lista.appendChild(budowniczowie[z.typ](z));
    licznik.textContent = T().licznik + ' ' + f.obejrzane;
    return true;
  }
  function komunikat(t) {
    var s = N.el('section', 'feed-karta feed-info');
    s.innerHTML = '<div class="feed-cialo"><div class="feed-emoji" aria-hidden="true">🎉</div><p class="feed-pytanie">' + N.e(t) + '</p></div>';
    return s;
  }
  function dodajWiele(n) { for (var i = 0; i < n; i++) if (!dodajKarte()) break; N.zapisz(); }
  function pasekPoziomow() {
    var rzad = N.el('div', 'opcje wybor-poziomu feed-poziomy');
    [''].concat(KURS.poziomy.map(function (p) { return p.kod; })).forEach(function (k) {
      var b = N.el('button', 'opcja' + (k === poziom ? ' wybrana' : ''), N.e(k || T().wszystkie));
      b.type = 'button';
      b.onclick = function () { poziom = k; ostatniTyp = ''; otworz(); };
      rzad.appendChild(b);
    });
    return rzad;
  }
  /* the feed fills the screen down to the bottom edge */
  function dopasuj() {
    if (!kontener || !document.body.classList.contains('feed-pelny')) return;
    var gora = kontener.getBoundingClientRect().top + window.pageYOffset;
    kontener.style.height = Math.max(300, window.innerHeight - gora) + 'px';
  }
  function zamknij() {
    if (location.hash.indexOf('#/feed') === 0) return;
    document.body.classList.remove('feed-pelny');
    window.removeEventListener('hashchange', zamknij);
    window.removeEventListener('resize', dopasuj);
    kontener = null;
  }
  function otworz() {
    var tresc = N.tresc;
    tresc.innerHTML = '';
    tresc.appendChild(N.el('h1', 'feed-tytul', '🎬 ' + N.e(T().tytul)));
    tresc.appendChild(pasekPoziomow());
    licznik = N.el('p', 'feed-licznik', '');
    tresc.appendChild(licznik);
    kontener = N.el('div', 'feed');
    kontener.setAttribute('tabindex', '0');
    lista = kontener;
    tresc.appendChild(kontener);
    document.body.classList.add('feed-pelny');
    window.scrollTo(0, 0);
    window.addEventListener('resize', dopasuj);
    window.addEventListener('hashchange', zamknij);
    dopasuj();
    dodajWiele(5);
    dopasuj();
    setTimeout(dopasuj, 300);
    var wczytuje = false;
    kontener.addEventListener('scroll', function () {
      if (wczytuje) return;
      if (kontener.scrollTop + kontener.clientHeight * 3 > kontener.scrollHeight) {
        wczytuje = true;
        dodajWiele(4);
        wczytuje = false;
      }
    });
    kontener.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); kontener.scrollBy({ top: (ev.key === 'ArrowDown' ? 1 : -1) * kontener.clientHeight, behavior: 'smooth' }); }
    });
  }

  return {
    ustaw: function (narzedzia) { N = narzedzia; },
    obsluz: function (dzial) {
      if (dzial !== 'feed') return false;
      N.tytul(T().tytul);
      pula = null;
      otworz();
      return true;
    }
  };
})();
