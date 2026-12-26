/* Extra study pages shared by both sites: reading, writing, common mistakes, progress chart, spelling tolerance.
   All visible words come from KURS.napisy (defined in dane/czytanie.js), so this file is identical in both languages. */
window.DODATKI = (function () {
  'use strict';

  var N;
  function T() { return KURS.napisy; }
  function P() {
    var p = N.postepy();
    p.czytanie = p.czytanie || { przeczytane: {}, dodane: 0 };
    p.pisanie = p.pisanie || { zadania: {}, poziom: '' };
    return p;
  }
  function guzik(klasa, napis, akcja) {
    var p = N.el('button', klasa, napis);
    p.type = 'button';
    p.onclick = akcja;
    return p;
  }
  function wyborPoziomu(wybrany, poZmianie) {
    var rzad = N.el('div', 'opcje wybor-poziomu');
    rzad.setAttribute('role', 'group');
    KURS.poziomy.forEach(function (p) {
      var b = guzik('opcja' + (p.kod === wybrany ? ' wybrana' : ''), '<span aria-hidden="true">' + p.obrazek + '</span> ' + p.kod, function () { poZmianie(p.kod); });
      b.setAttribute('aria-pressed', String(p.kod === wybrany));
      rzad.appendChild(b);
    });
    return rzad;
  }

  /* ---------- spelling tolerance ----------
     A typo is accepted only when the word is at least 5 letters long and the mistake is not in the last two letters,
     because endings are grammar and must stay correct. Returns the correct answer or null. */
  /* A typo is accepted only inside ONE word: the word has 5+ letters, the first letter is right,
     the mistake is one letter (changed, missing, extra or swapped) and it is not in the last two letters
     (endings are grammar and must stay exact). Returns the correct answer, or null. */
  function literowka(moja, dobre) {
    var m = moja.split(' ');
    for (var k = 0; k < dobre.length; k++) {
      var d = dobre[k], dw = d.split(' ');
      if (dw.length !== m.length) continue;
      var rozne = [];
      for (var j = 0; j < dw.length; j++) if (dw[j] !== m[j]) rozne.push(j);
      if (rozne.length !== 1) continue;
      var w = dw[rozne[0]], x = m[rozne[0]];
      if (w.length < 5 || Math.abs(w.length - x.length) > 1) continue;
      var i = 0;
      while (i < w.length && i < x.length && w.charAt(i) === x.charAt(i)) i++;
      if (i < 1 || i >= w.length - 2) continue;
      var r1 = w.slice(i), r2 = x.slice(i);
      var ok = r1.slice(1) === r2.slice(1) || r1.slice(1) === r2 || r1 === r2.slice(1) ||
        (r1.length > 1 && r2.length > 1 && r1.charAt(0) === r2.charAt(1) && r1.charAt(1) === r2.charAt(0) && r1.slice(2) === r2.slice(2));
      if (ok) return d;
    }
    return null;
  }

  /* ---------- progress chart: the last 14 days ---------- */
  function wykres() {
    var dni = N.postepy().dni, dzisiaj = N.dzis(), lista = [], najwiecej = 20;
    for (var x = dzisiaj - 13; x <= dzisiaj; x++) { lista.push([x, dni[x] || 0]); najwiecej = Math.max(najwiecej, dni[x] || 0); }
    var aktywne = lista.filter(function (w) { return w[1] > 0; }).length;
    var h = '<h2>📈 ' + N.e(T().wykres.tytul) + '</h2><p>' + N.e(T().wykres.opis) + ' <strong>' + aktywne + ' / 14</strong></p>' +
      '<div class="wykres" role="img" aria-label="' + N.e(T().wykres.tytul) + '"><div class="wykres-cel" style="bottom:' + Math.round(100 * 20 / najwiecej) + '%"><span>' + N.e(T().wykres.cel) + '</span></div>';
    lista.forEach(function (w) {
      var data = new Date(w[0] * 86400000 + new Date().getTimezoneOffset() * 60000);
      h += '<div class="slupek"><div class="slupek-pole"><i class="' + (w[1] >= 20 ? 'cel' : '') + '" style="height:' + Math.round(100 * w[1] / najwiecej) + '%" title="' + w[1] + '"></i></div>' +
        '<small>' + data.toLocaleDateString(T().loc, { weekday: 'narrow' }) + '</small><small class="liczba">' + (w[1] || '') + '</small></div>';
    });
    return h + '</div>';
  }

  /* ---------- recommended lessons after the placement test ---------- */
  function polecone(kod) {
    var p = N.znajdzPoziom(kod.toLowerCase());
    if (!p) return '';
    var lista = [];
    p.lekcje.forEach(function (l, i) { if (!N.postepy().lekcje[p.kod + '-' + i] && lista.length < 3) lista.push([i, l]); });
    if (!lista.length) return '';
    return '<h3>' + N.e(T().polecone) + '</h3><ul class="przyklady">' + lista.map(function (w) {
      return '<li><a href="#/lekcja/' + p.kod.toLowerCase() + '/' + (w[0] + 1) + '">' + w[1].obrazek + ' ' + p.kod + ' · ' + (w[0] + 1) + '. ' + N.e(w[1].tytul) + '</a></li>';
    }).join('') + '</ul>';
  }

  /* ---------- reading ---------- */
  var indeks = null;
  function budujIndeks() {
    indeks = {};
    KURS.slownik.forEach(function (h) { indeks[h.haslo.toLocaleLowerCase(T().loc)] = h; });
  }
  function znajdzSlowo(slowo, tekst) {
    var m = slowo.toLocaleLowerCase(T().loc).replace(/[‘’ʼ]/g, "'");
    var krzywy = m.replace(/'/g, '’');
    if (tekst.slowa && (tekst.slowa[m] || tekst.slowa[krzywy])) return tekst.slowa[m] || tekst.slowa[krzywy];
    if (!indeks) budujIndeks();
    if (KURS.slowaPomocnicze && KURS.slowaPomocnicze[m]) return KURS.slowaPomocnicze[m];
    var kandydaci = [m];
    if (T().loc === 'en') {
      [['ies', 'y'], ['ied', 'y'], ['es', ''], ['s', ''], ['ed', ''], ['ed', 'e'], ['ing', ''], ['ing', 'e'], ['ly', ''], ['er', ''], ['est', '']].forEach(function (r) {
        if (m.length > r[0].length + 2 && m.slice(-r[0].length) === r[0]) {
          var b = m.slice(0, -r[0].length) + r[1];
          kandydaci.push(b);
          if (r[0] === 'ing' || r[0] === 'ed') kandydaci.push(b.slice(0, -1));
        }
      });
    }
    for (var i = 0; i < kandydaci.length; i++) {
      var h = indeks[kandydaci[i]];
      if (h) return [h.obrazek, h.haslo, h.definicja];
    }
    return null;
  }

  function listaTekstow(kod) {
    var teksty = KURS.teksty[kod] || [];
    var tresc = N.tresc, c = T().czyt;
    tresc.innerHTML = '<h1>📚 ' + N.e(c.tytul) + '</h1><p>' + N.e(c.intro) + '</p>';
    tresc.appendChild(wyborPoziomu(kod, function (k) { location.hash = '#/czytanie/' + k.toLowerCase(); }));
    tresc.appendChild(N.el('p', '', '<strong>' + N.e(c.slowZapisanych) + ': ' + P().czytanie.dodane + '</strong> · <a href="#/powtorki">' + N.e(c.doPowtorek) + '</a>'));
    var siatka = N.el('div', 'siatka');
    teksty.forEach(function (t, i) {
      var id = kod + '-' + i, ok = P().czytanie.przeczytane[id];
      siatka.appendChild(N.el('a', 'kafel' + (ok ? ' zaliczone' : ''),
        '<span class="ikona" aria-hidden="true">' + t.obrazek + '</span><strong>' + N.e(t.tytul) + (ok ? ' ✅' : '') + '</strong><small>' + t.tekst.split(/\s+/).length + ' ' + N.e(c.slow) + '</small>'));
      siatka.lastChild.href = '#/czytanie/' + kod.toLowerCase() + '/' + (i + 1);
    });
    tresc.appendChild(siatka);
  }

  function tekst(kod, nr) {
    var t = (KURS.teksty[kod] || [])[nr - 1];
    if (!t) return N.brak();
    var tresc = N.tresc, c = T().czyt, id = kod + '-' + (nr - 1);
    N.tytul(t.tytul);
    tresc.innerHTML = '<p class="okruszki"><a href="#/czytanie/' + kod.toLowerCase() + '">' + N.e(c.tytul) + ' ' + kod + '</a> › ' + N.e(t.tytul) + '</p><h1>' + t.obrazek + ' ' + N.e(t.tytul) + '</h1>' +
      '<div class="wskazowka">👆 ' + N.e(c.klik) + '</div>';
    var panel = N.el('div', 'czyt-panel', '<span class="czyt-pusty">' + N.e(c.panelPusty) + '</span>');
    panel.setAttribute('aria-live', 'polite');
    var obszar = N.el('div', 'czyt-tekst');
    t.tekst.split('\n').forEach(function (akapit) {
      var p = N.el('p');
      var wzor = /[A-Za-zÀ-ſ’'\-]+/g, ostatni = 0, m;
      while ((m = wzor.exec(akapit))) {
        if (m.index > ostatni) p.appendChild(document.createTextNode(akapit.slice(ostatni, m.index)));
        (function (slowo) {
          var b = N.el('button', 'czyt-slowo', N.e(slowo));
          b.type = 'button';
          b.onclick = function () {
            Array.prototype.forEach.call(obszar.querySelectorAll('.czyt-slowo.wybrane'), function (x) { x.classList.remove('wybrane'); });
            b.classList.add('wybrane');
            pokazSlowo(panel, slowo, t);
          };
          p.appendChild(b);
        })(m[0]);
        ostatni = m.index + m[0].length;
      }
      if (ostatni < akapit.length) p.appendChild(document.createTextNode(akapit.slice(ostatni)));
      obszar.appendChild(p);
    });
    tresc.appendChild(obszar);
    tresc.appendChild(panel);

    tresc.appendChild(N.el('h2', '', '❓ ' + N.e(c.pytania)));
    var zrobione = 0, dobre = 0;
    var wynik = N.el('div', 'ramka');
    wynik.setAttribute('aria-live', 'polite');
    t.pytania.forEach(function (q, i) {
      tresc.appendChild(N.cwiczenie(['w'].concat(q), i + 1, function (ok) {
        zrobione++;
        if (ok) dobre++;
        if (zrobione === t.pytania.length) {
          if (dobre >= 2) { P().czytanie.przeczytane[id] = true; N.zapisz(); }
          wynik.innerHTML = '<span class="wynik">' + (dobre >= 2 ? '🎉 ' + N.e(c.zaliczone) : '💪 ' + N.e(c.jeszczeRaz)) + ' ' + dobre + ' / ' + zrobione + '</span>';
        }
      }));
    });
    tresc.appendChild(wynik);
    var dalej = (KURS.teksty[kod] || [])[nr];
    tresc.appendChild(N.el('div', 'nawigacja-lekcji', '<a class="przycisk drugi" href="#/czytanie/' + kod.toLowerCase() + '">← ' + N.e(c.wszystkie) + '</a>' +
      (dalej ? '<a class="przycisk" href="#/czytanie/' + kod.toLowerCase() + '/' + (nr + 1) + '">' + N.e(c.nastepny) + ' →</a>' : '')));
  }

  function pokazSlowo(panel, slowo, t) {
    var c = T().czyt, w = znajdzSlowo(slowo, t);
    panel.innerHTML = '';
    if (w) {
      panel.appendChild(N.el('div', 'czyt-karta', '<span class="ikona" aria-hidden="true">' + w[0] + '</span><div><strong>' + N.e(slowo) + '</strong>' + (w[1].toLocaleLowerCase(T().loc) !== slowo.toLocaleLowerCase(T().loc) ? ' <span class="odznaka">' + N.e(w[1]) + '</span>' : '') +
        '<br>' + N.e(w[2]) + '</div>'));
      var baza = w[1];
      var dodaj = guzik('przycisk', '➕ ' + c.dodaj, function () {
        var powt = N.postepy().powtorki;
        if (powt[baza]) { dodaj.textContent = '✅ ' + c.juzJest; dodaj.disabled = true; return; }
        powt[baza] = { p: 1, k: NAUKA.dzis(), o: w[0], z: w[2] };
        P().czytanie.dodane++;
        N.zapisz();
        dodaj.textContent = '✅ ' + c.dodano;
        dodaj.disabled = true;
      });
      panel.appendChild(dodaj);
    } else {
      panel.appendChild(N.el('div', 'czyt-karta', '<span class="ikona" aria-hidden="true">🔎</span><div><strong>' + N.e(slowo) + '</strong><br>' + N.e(c.brakHasla) + ' <a href="#/slownik">' + N.e(c.doSlownika) + '</a></div>'));
      var notatka = N.el('input', 'pole');
      notatka.type = 'text';
      notatka.placeholder = c.wlasna;
      notatka.setAttribute('aria-label', c.wlasna);
      panel.appendChild(notatka);
      var wlasne = guzik('przycisk drugi', '➕ ' + c.dodaj, function () {
        if (!notatka.value.trim()) { notatka.focus(); return; }
        var powt = N.postepy().powtorki, klucz = slowo.toLocaleLowerCase(T().loc);
        if (!powt[klucz]) P().czytanie.dodane++;
        powt[klucz] = { p: 1, k: NAUKA.dzis(), o: '📝', z: notatka.value.trim() };
        N.zapisz();
        wlasne.textContent = '✅ ' + c.dodano;
        wlasne.disabled = true;
      });
      panel.appendChild(wlasne);
    }
    if (window.SLOWO) SLOWO.hasla(slowo).slice(0, 3).forEach(function (h) { panel.appendChild(guzik('przycisk drugi', (SLOWO.maTabele(h) ? '🧮 Odmiana: ' : '📖 Zobacz: ') + N.e(h), function () { SLOWO.otworz(h); })); });
  }

  function czytanie(czesci) {
    var kod = (czesci[1] || P().czytanie.poziom || 'a1').toUpperCase();
    if (!KURS.teksty[kod]) kod = 'A1';
    if (czesci[2]) return tekst(kod, Number(czesci[2]));
    N.tytul(T().czyt.tytul);
    listaTekstow(kod);
  }

  /* ---------- writing ---------- */
  function zdania(t) {
    return t.split(/[.!?…]+/).filter(function (s) { return s.replace(/\s/g, '').length > 1; }).length;
  }
  function pisanie(czesci) {
    var c = T().pis, tresc = N.tresc;
    var kod = (czesci[1] || P().pisanie.poziom || 'a1').toUpperCase();
    if (!KURS.pisanie[kod]) kod = 'A1';
    var zadania = KURS.pisanie[kod];
    var poz = KURS.poziomy.map(function (p) { return p.kod; }).indexOf(kod);
    var dzisiejsze = (NAUKA.dzis() + poz) % zadania.length;
    var nr = czesci[2] ? Number(czesci[2]) - 1 : dzisiejsze;
    if (!zadania[nr]) nr = dzisiejsze;
    var z = zadania[nr], id = kod + '-' + nr;
    var stan = P().pisanie.zadania[id] = P().pisanie.zadania[id] || { tekst: '', lista: [], gotowe: false };
    P().pisanie.poziom = kod.toLowerCase();
    N.tytul(c.tytul);
    tresc.innerHTML = '<h1>✍️ ' + N.e(c.tytul) + '</h1><p>' + N.e(c.intro) + '</p>';
    tresc.appendChild(wyborPoziomu(kod, function (k) { location.hash = '#/pisanie/' + k.toLowerCase(); }));
    tresc.appendChild(N.el('p', 'okruszki', (nr === dzisiejsze ? '⭐ ' + N.e(c.dzis) : N.e(c.zadanie) + ' ' + (nr + 1) + ' / ' + zadania.length)));
    tresc.appendChild(N.el('div', 'ramka', '<h2>' + z.obrazek + ' ' + N.e(z.temat) + '</h2><p>' + N.e(z.polecenie) + '</p><ul>' + z.wskazowki.map(function (w) { return '<li>' + N.e(w) + '</li>'; }).join('') + '</ul><p><strong>' + N.e(c.minimum) + ': ' + z.min + ' ' + N.e(c.zdan) + '</strong></p>'));
    var pole = N.el('textarea', 'pole pole-pisania');
    pole.rows = 7;
    pole.value = stan.tekst;
    pole.placeholder = c.zacznij;
    pole.setAttribute('aria-label', c.twojTekst);
    pole.spellcheck = false;
    var licznik = N.el('p', 'licznik');
    licznik.setAttribute('aria-live', 'polite');
    function licz() { licznik.textContent = zdania(pole.value) + ' ' + c.zdan + ' · ' + (pole.value.trim() ? pole.value.trim().split(/\s+/).length : 0) + ' ' + c.slow; }
    pole.oninput = function () { stan.tekst = pole.value; N.zapisz(); licz(); };
    tresc.appendChild(pole);
    tresc.appendChild(licznik);
    licz();
    tresc.appendChild(N.el('h3', '', '✅ ' + N.e(c.lista)));
    var lista = N.el('div', 'lista-kontrolna');
    KURS.pisanieLista[kod].forEach(function (punkt, i) {
      var et = N.el('label', 'punkt-listy');
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!stan.lista[i];
      cb.onchange = function () { stan.lista[i] = cb.checked; N.zapisz(); };
      et.appendChild(cb);
      et.appendChild(N.el('span', '', ' ' + N.e(punkt)));
      lista.appendChild(et);
    });
    tresc.appendChild(lista);
    var info = N.el('div', 'odpowiedz');
    info.setAttribute('aria-live', 'polite');
    var wzor = N.el('div');
    function pokazWzor() {
      wzor.innerHTML = '<div class="ramka"><h3>💡 ' + N.e(c.wzor) + '</h3><p>' + N.e(z.wzor).replace(/\n/g, '<br>') + '</p><p><small>' + N.e(c.porownaj) + '</small></p></div>';
    }
    var gotowe = guzik('przycisk', stan.gotowe ? '✅ ' + c.juzGotowe : c.koniec, function () {
      if (zdania(pole.value) < z.min) { info.className = 'odpowiedz zla'; info.textContent = c.zaMalo + ' ' + z.min + ' ' + c.zdan + '.'; return; }
      if (!stan.gotowe) {
        stan.gotowe = true;
        var d = NAUKA.dzis();
        N.postepy().dni[d] = (N.postepy().dni[d] || 0) + 5;
        N.zapisz();
      }
      gotowe.textContent = '✅ ' + c.juzGotowe;
      info.className = 'odpowiedz dobra';
      info.textContent = '🎉 ' + c.brawo;
      pokazWzor();
    });
    tresc.appendChild(gotowe);
    if (window.ANALIZATOR) tresc.appendChild(ANALIZATOR.przycisk(pole, z.temat));
    tresc.appendChild(info);
    tresc.appendChild(wzor);
    if (stan.gotowe) pokazWzor();
    tresc.appendChild(N.el('h3', '', N.e(c.inne)));
    var inne = N.el('div', 'opcje');
    zadania.forEach(function (zz, i) {
      var ok = (P().pisanie.zadania[kod + '-' + i] || {}).gotowe;
      var a = N.el('a', 'opcja' + (i === nr ? ' wybrana' : ''), zz.obrazek + ' ' + N.e(zz.temat) + (ok ? ' ✅' : ''));
      a.href = '#/pisanie/' + kod.toLowerCase() + '/' + (i + 1);
      inne.appendChild(a);
    });
    tresc.appendChild(inne);
    tresc.appendChild(N.el('p', '', '<small>' + N.e(c.zapis) + '</small>'));
  }

  /* ---------- common mistakes ---------- */
  function bledy() {
    var c = T().bl, tresc = N.tresc;
    N.tytul(c.tytul);
    tresc.innerHTML = '<h1>⚠️ ' + N.e(c.tytul) + '</h1><p>' + N.e(c.intro) + '</p>';
    var quiz = N.el('div', 'ramka');
    quiz.appendChild(N.el('h2', '', '🎯 ' + N.e(c.testTytul)));
    var pole = N.el('div');
    var start = guzik('przycisk', c.start, function () { zagraj(); });
    quiz.appendChild(pole);
    quiz.appendChild(start);
    tresc.appendChild(quiz);
    function zagraj() {
      pole.innerHTML = '';
      start.textContent = c.jeszczeRaz;
      var wybrane = N.potasuj(KURS.bledy.reduce(function (a, g) { return a.concat(g.pozycje); }, [])).slice(0, 8), dobre = 0, zrobione = 0;
      var wynik = N.el('p', 'wynik');
      wybrane.forEach(function (b, i) {
        pole.appendChild(N.cwiczenie(['w', c.ktore, b[1], b[0]], i + 1, function (ok) {
          zrobione++;
          if (ok) dobre++;
          if (zrobione === wybrane.length) wynik.textContent = c.wynik + ' ' + dobre + ' / ' + zrobione;
        }));
      });
      pole.appendChild(wynik);
    }
    KURS.bledy.forEach(function (g) {
      tresc.appendChild(N.el('h2', '', g.obrazek + ' ' + N.e(g.tytul)));
      var siatka = N.el('div', 'siatka');
      g.pozycje.forEach(function (b) {
        var karta = N.el('div', 'kafel blad-karta');
        karta.innerHTML = '<p class="blad-zle">❌ <s>' + N.e(b[0]) + '</s></p>';
        var odp = N.el('div', 'blad-odp');
        odp.hidden = true;
        odp.innerHTML = '<p class="blad-dobrze">✅ <strong>' + N.e(b[1]) + '</strong></p><small>' + N.e(b[2]) + '</small>';
        var p = guzik('przycisk drugi maly', c.pokaz, function () { odp.hidden = !odp.hidden; p.textContent = odp.hidden ? c.pokaz : c.ukryj; });
        karta.appendChild(p);
        karta.appendChild(odp);
        siatka.appendChild(karta);
      });
      tresc.appendChild(siatka);
    });
  }

  var trasy = { czytanie: czytanie, pisanie: pisanie, bledy: bledy };
  return {
    ustaw: function (narzedzia) { N = narzedzia; },
    obsluz: function (dzial, czesci) { if (trasy[dzial]) { trasy[dzial](czesci); return true; } return false; },
    literowka: literowka,
    wykres: wykres,
    polecone: polecone
  };
})();
