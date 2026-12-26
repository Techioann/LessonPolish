/* Silnik strony: nawigacja, wyświetlanie lekcji, ćwiczenia, słownik i zapis postępów. */
(function () {
  'use strict';

  var tresc = document.getElementById('tresc');
  var menu = document.getElementById('menu');
  var przyciskMenu = document.querySelector('.przycisk-menu');
  var KLUCZ = 'polski-od-a-do-z';
  var alfabetPolski = 'aąbcćdeęfghijklłmnńoópqrsśtuvwxyzźż';

  /* ---------- narzędzia ---------- */
  function bezpiecznie(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var e = bezpiecznie;

  function el(znacznik, klasa, html) {
    var w = document.createElement(znacznik);
    if (klasa) w.className = klasa;
    if (html !== undefined) w.innerHTML = html;
    return w;
  }
  function potasuj(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function porownajPoPolsku(a, b) { return a.localeCompare(b, 'pl'); }
  function oczysc(t) { return t.trim().replace(/\s+/g, ' ').toLocaleLowerCase('pl').replace(/[.!?]+$/, ''); }
  function bezOgonkow(t) {
    var mapa = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
    return t.replace(/[ąćęłńóśźż]/g, function (z) { return mapa[z]; });
  }

  /* ---------- postępy ---------- */
  function pustePostepy() { return { lekcje: {}, dobre: 0, wszystkie: 0, gwiazdki: {}, powtorki: {}, bledy: [], gram: {}, dni: {}, calosc: false, kolejnosc: KURS.kolejnosc ? KURS.kolejnosc.wersja : 1 }; }
  var postepy = pustePostepy();
  try {
    var zapis = JSON.parse(localStorage.getItem(KLUCZ));
    if (zapis && zapis.lekcje) { postepy.kolejnosc = 1; Object.keys(zapis).forEach(function (k) { postepy[k] = zapis[k]; }); }
  } catch (blad) { /* brak zapisu — zaczynamy od zera */ }
  /* powtórki gramatyki: stare błędy z zeszytu wchodzą do harmonogramu (raz) */
  if (!postepy.gram) {
    postepy.gram = {};
    (postepy.bledy || []).forEach(function (c) { postepy.gram[JSON.stringify(c)] = { c: c, p: 1, k: NAUKA_DZIS() }; });
  }
  function NAUKA_DZIS() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000); }
  /* nowa kolejność lekcji: przenosimy zaliczone lekcje i gwiazdki pod nowe numery (raz) */
  (function () {
    var k = KURS.kolejnosc;
    if (!k || (postepy.kolejnosc || 1) >= k.wersja) return;
    ['lekcje', 'gwiazdki'].forEach(function (pole) {
      var stare = postepy[pole] || {}, nowe = {};
      Object.keys(stare).forEach(function (klucz) {
        var m = klucz.match(/^([A-C][12])-(\d+)$/), perm = m && k[m[1]];
        if (!perm) { nowe[klucz] = stare[klucz]; return; }
        nowe[m[1] + '-' + perm.indexOf(+m[2])] = stare[klucz];
      });
      postepy[pole] = nowe;
    });
    postepy.kolejnosc = k.wersja;
    zapisz();
  })();
  function zapisz() {
    try { localStorage.setItem(KLUCZ, JSON.stringify(postepy)); } catch (blad) { /* przeglądarka nie pozwala zapisywać */ }
  }
  function policz(czyDobrze) {
    postepy.wszystkie++;
    if (czyDobrze) postepy.dobre++;
    var d = NAUKA.dzis();
    postepy.dni[d] = (postepy.dni[d] || 0) + 1;
    zapisz();
  }
  function znajdzPoziom(kod) {
    return KURS.poziomy.filter(function (p) { return p.kod.toLowerCase() === kod; })[0];
  }
  function ileZaliczonych(poziom) {
    return poziom.lekcje.filter(function (l, i) { return postepy.lekcje[poziom.kod + '-' + i]; }).length;
  }
  function pasek(ile, z) {
    return '<div class="pasek" role="img" aria-label="Ukończono ' + ile + ' z ' + z + '"><i style="width:' + (z ? Math.round(100 * ile / z) : 0) + '%"></i></div>';
  }

  /* ---------- bloki treści ---------- */
  function tabela(tytul, naglowki, wiersze, rodzaj) {
    var h = '<h3>' + e(tytul) + '</h3><div class="przewijanie"><table><thead><tr>' +
      naglowki.map(function (n) { return '<th scope="col">' + e(n) + '</th>'; }).join('') + '</tr></thead><tbody>';
    wiersze.forEach(function (w) {
      var klasa = rodzaj === 'przypadki' ? ' class="p-' + e(w[0]) + '"' : '';
      h += '<tr' + klasa + '>' + w.map(function (k) { return '<td>' + e(k) + '</td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }

  function blok(b) {
    var d = el('div', 'blok');
    switch (b[0]) {
      case 't': d.innerHTML = '<p>' + e(b[1]) + '</p>'; break;
      case 'w': d.innerHTML = '<div class="wskazowka">💡 <strong>Wskazówka:</strong> ' + e(b[1]) + '</div>'; break;
      case 'u': d.innerHTML = '<div class="uwaga">⚠️ <strong>Uwaga:</strong> ' + e(b[1]) + '</div>'; break;
      case 'k': d.innerHTML = '<div class="siatka mala">' + b[1].map(function (k) {
        return '<div class="kafel"><span class="ikona" aria-hidden="true">' + e(k[0]) + '</span><strong>' + e(k[1]) + '</strong><small>' + e(k[2]) + '</small></div>';
      }).join('') + '</div>'; break;
      case 'tab': d.innerHTML = tabela(b[1], b[2], b[3], b[4]); break;
      case 'd': d.innerHTML = '<h3>💬 Rozmowa</h3>' + b[1].map(function (k) {
        return '<div class="dymek"><span class="twarz" aria-hidden="true">' + e(k[0]) + '</span><div><b>' + e(k[1]) + '</b>' + e(k[2]) + '</div></div>';
      }).join(''); break;
      case 'p': d.innerHTML = '<h3>📝 Przykłady</h3><ul class="przyklady">' + b[1].map(function (p) { return '<li>' + e(p) + '</li>'; }).join('') + '</ul>'; break;
      case 'z': d.innerHTML = '<div class="zdanie">' + b[1].map(function (s) {
        var kolor = s[2] ? ' style="--kolor: var(--' + s[2] + ')"' : '';
        var przypadek = s[2] ? ' · ' + s[2] : '';
        return '<div class="klocek"' + kolor + '><b>' + e(s[0]) + '</b><small>' + e(s[1] + przypadek) + '</small></div>';
      }).join('') + '</div>'; break;
      case 'os': d.innerHTML = '<div class="os">' + b[1].map(function (o) {
        return '<div style="--kolor:' + o[2] + '"><strong>' + e(o[0]) + '</strong><br>' + e(o[1]) + '</div>';
      }).join('') + '</div>'; break;
    }
    return d;
  }

  /* Przyciski wstawiające polskie litery do pola wskazanego przez funkcję „ktorePole”. */
  function polskieZnaki(ktorePole) {
    var znaki = el('div', 'opcje');
    'ąćęłńóśźż'.split('').forEach(function (z) {
      var p = el('button', 'opcja', z);
      p.type = 'button';
      p.setAttribute('aria-label', 'Wstaw literę ' + z);
      p.onclick = function () {
        var pole = ktorePole();
        if (!pole || pole.disabled) return;
        var od = pole.selectionStart, dok = pole.selectionEnd;
        pole.value = pole.value.slice(0, od) + z + pole.value.slice(dok);
        pole.focus();
        pole.setSelectionRange(od + 1, od + 1);
      };
      znaki.appendChild(p);
    });
    return znaki;
  }

  /* ---------- ćwiczenia ---------- */
  /* Błędnie rozwiązane zadania trafiają do zeszytu błędów, poprawnie rozwiązane z niego znikają. */
  function zeszyt(c, dobrze) {
    var klucz = JSON.stringify(c);
    postepy.bledy = postepy.bledy.filter(function (x) { return JSON.stringify(x) !== klucz; });
    if (!dobrze) postepy.bledy = postepy.bledy.concat([c]).slice(-200);
    /* powtórki w czasie: zły wynik → wraca jutro; dobry wynik → coraz później, po 35 dniach znika */
    var odstepy = [0, 1, 3, 7, 16, 35], dzien = NAUKA.dzis(), g = postepy.gram[klucz];
    if (!dobrze) postepy.gram[klucz] = { c: c, p: 1, k: dzien + 1 };
    else if (g) {
      g.p++;
      if (g.p >= odstepy.length) delete postepy.gram[klucz];
      else g.k = dzien + odstepy[g.p];
    }
  }

  /* ---------- „Dlaczego?” — wyjaśnienia do ćwiczeń z lekcji (dane/dlaczego.js) ---------- */
  var mapaPowodow = null;
  function kluczCwiczenia(c) { return c[0] === 'pary' ? 'pary|' + JSON.stringify(c[1]) : c[0] + '|' + c[1] + '|' + (c[2] || ''); }
  function powodDla(c) {
    if (!mapaPowodow) {
      mapaPowodow = {};
      var D = KURS.dlaczego || {};
      KURS.poziomy.forEach(function (p) {
        p.lekcje.forEach(function (l) {
          var w = D[l.tytul];
          if (w) l.cwiczenia.forEach(function (x, i) { if (w[i]) mapaPowodow[kluczCwiczenia(x)] = w[i]; });
        });
      });
    }
    var w = mapaPowodow[kluczCwiczenia(c)] || (typeof c[3] === 'string' && c[3].indexOf('z:') === 0 ? mapaPowodow[c[3].slice(2)] : null);
    if (!w) return null;
    return typeof w === 'string' ? { p: w, z: {} } : { p: w[0], z: w[1] || {} };
  }
  /* ramka po błędzie: twój wybór, poprawna odpowiedź, wyjaśnienie (wszystko jako zwykły tekst) */
  function ramkaDlaczego(twoj, dobry, powod) {
    var d = el('div', 'mapa-dlaczego', '<b>🔍 Dlaczego to błąd?</b>');
    [['❌', 'Twój wybór:', twoj], ['✅', 'Poprawnie:', dobry], ['💡', 'Wyjaśnienie:', powod]].forEach(function (w) {
      if (w[2]) d.appendChild(el('p', '', w[0] + ' <span>' + w[1] + '</span> ' + e(w[2])));
    });
    return d;
  }
  function ramkaPowodu(powod) { return el('p', 'mapa-powod', '💡 ' + e(powod)); }

  /* poOdpowiedzi(czyDobrze) wywoływane jest tylko raz — przy pierwszej próbie. */
  function cwiczenie(c, nr, poOdpowiedzi) {
    var d = el('div', 'cwiczenie');
    var info = el('div', 'odpowiedz');
    info.setAttribute('aria-live', 'polite');
    var ocenione = false;
    var powod = powodDla(c);
    var wyjasnienie = el('div', 'wyjasnienie-cw');
    /* dodatek: ramka „Dlaczego?” po błędzie albo krótkie „💡” po dobrej odpowiedzi */
    function ocen(dobrze, tekst, twoj, dobry) {
      info.className = 'odpowiedz ' + (dobrze ? 'dobra' : 'zla');
      info.textContent = tekst;
      wyjasnienie.innerHTML = '';
      if (powod && dobrze) wyjasnienie.appendChild(ramkaPowodu(powod.p));
      else if (powod) wyjasnienie.appendChild(ramkaDlaczego(twoj, dobry, (twoj && powod.z[twoj] ? powod.z[twoj] + ' ' : '') + powod.p));
      if (!ocenione) {
        ocenione = true;
        zeszyt(c, dobrze);
        policz(dobrze);
        if (poOdpowiedzi) poOdpowiedzi(dobrze);
      }
    }
    var przed = nr ? nr + '. ' : '';

    if (c[0] === 'w') {
      d.appendChild(el('p', '', e(przed + c[1])));
      var opcje = el('div', 'opcje');
      potasuj(c.slice(2)).forEach(function (o) {
        var p = el('button', 'opcja', e(o));
        p.type = 'button';
        p.onclick = function () {
          var dobrze = o === c[2];
          Array.prototype.forEach.call(opcje.children, function (x) {
            x.disabled = true;
            if (x.textContent === c[2]) x.classList.add('dobra');
          });
          if (!dobrze) p.classList.add('zla');
          ocen(dobrze, dobrze ? '✅ Świetnie!' : '❌ Poprawna odpowiedź: ' + c[2], o, c[2]);
        };
        opcje.appendChild(p);
      });
      d.appendChild(opcje);
    }

    if (c[0] === 'u') {
      d.appendChild(el('p', '', '✏️ ' + e(przed + c[1])));
      var formularz = el('form', 'wiersz');
      var pole = el('input', 'pole');
      pole.type = 'text';
      pole.autocomplete = 'off';
      pole.spellcheck = false;
      pole.setAttribute('aria-label', 'Twoja odpowiedź');
      pole.placeholder = 'Wpisz odpowiedź';
      var guzik = el('button', 'przycisk', 'Sprawdź');
      guzik.type = 'submit';
      var znaki = polskieZnaki(function () { return pole; });
      formularz.appendChild(pole);
      formularz.appendChild(guzik);
      formularz.onsubmit = function (zd) {
        zd.preventDefault();
        var moja = oczysc(pole.value);
        if (!moja) { info.className = 'odpowiedz'; info.textContent = 'Najpierw wpisz odpowiedź.'; return; }
        var dobre = c[2].split('|').map(oczysc);
        var dobrze = dobre.indexOf(moja) >= 0;
        var tylkoOgonki = !dobrze && dobre.map(bezOgonkow).indexOf(bezOgonkow(moja)) >= 0;
        var literowka = !dobrze && !tylkoOgonki && window.DODATKI ? DODATKI.literowka(moja, dobre) : null;
        pole.style.borderColor = dobrze || literowka ? 'var(--dobrze)' : 'var(--zle)';
        if (literowka) ocen(true, '✅ Prawie! Uważaj na pisownię: ' + literowka);
        else if (dobrze) ocen(true, '✅ Bardzo dobrze!');
        else if (tylkoOgonki) ocen(false, '🔎 Prawie! Sprawdź polskie znaki. Poprawnie: ' + c[2].replace(/\|/g, ' lub '), pole.value.trim(), c[2].replace(/\|/g, ' lub '));
        else ocen(false, '❌ Poprawna odpowiedź: ' + c[2].replace(/\|/g, ' lub '), pole.value.trim(), c[2].replace(/\|/g, ' lub '));
      };
      d.appendChild(formularz);
      d.appendChild(znaki);
    }

    if (c[0] === 'z') {
      d.appendChild(el('p', '', '🧩 ' + e(przed) + 'Ułóż zdanie z rozsypanych słów.'));
      var ulozone = el('div', 'ulozone');
      var zapas = el('div', 'opcje');
      /* po znaku „|” mogą stać inne poprawne szyki zdania */
      var warianty = c[1].split('|');
      var wzorcowe = warianty[0];
      var wzor = wzorcowe.split(' ');
      var rozsypane = potasuj(wzor);
      for (var proba = 0; proba < 10 && rozsypane.join(' ') === wzorcowe; proba++) rozsypane = potasuj(wzor);
      rozsypane.forEach(function (s) {
        var p = el('button', 'opcja', e(s));
        p.type = 'button';
        p.onclick = function () {
          (p.parentNode === zapas ? ulozone : zapas).appendChild(p);
          info.textContent = '';
          if (!zapas.children.length) {
            var moje = Array.prototype.map.call(ulozone.children, function (x) { return x.textContent; }).join(' ');
            if (warianty.indexOf(moje) >= 0) ocen(true, '✅ Doskonale: ' + moje);
            else ocen(false, '❌ Wzorcowe zdanie: ' + wzorcowe + ' (kliknij słowo, aby je cofnąć i spróbować ponownie)', moje, wzorcowe);
          }
        };
        zapas.appendChild(p);
      });
      d.appendChild(ulozone);
      d.appendChild(zapas);
    }

    if (c[0] === 'pary') {
      d.appendChild(el('p', '', '🔗 ' + e(przed) + 'Połącz w pary.'));
      var siatka = el('div', 'pary');
      var lewa = el('div'), prawa = el('div');
      var wybrany = null, zostalo = c[1].length, pomylki = 0;
      potasuj(c[1]).forEach(function (para) {
        var p = el('button', 'opcja', e(para[0]));
        p.type = 'button';
        p.dataset.klucz = para[1];
        p.onclick = function () {
          Array.prototype.forEach.call(lewa.children, function (x) { x.classList.remove('wybrana', 'zla'); });
          p.classList.add('wybrana');
          wybrany = p;
          info.textContent = '';
        };
        lewa.appendChild(p);
      });
      potasuj(c[1]).forEach(function (para) {
        var p = el('button', 'opcja', e(para[1]));
        p.type = 'button';
        p.onclick = function () {
          if (!wybrany) { info.className = 'odpowiedz'; info.textContent = 'Najpierw wybierz słowo z lewej strony.'; return; }
          if (wybrany.dataset.klucz === para[1]) {
            [wybrany, p].forEach(function (x) { x.classList.remove('wybrana'); x.classList.add('dobra'); x.disabled = true; });
            wybrany = null;
            zostalo--;
            if (!zostalo) wyjasnienie.innerHTML = '';
            if (!zostalo) ocen(!pomylki, pomylki ? '✅ Wszystko połączone. Liczba pomyłek: ' + pomylki : '✅ Bezbłędnie!');
          } else {
            pomylki++;
            wybrany.classList.add('zla');
            info.className = 'odpowiedz zla';
            info.textContent = '❌ To nie ta para. Spróbuj jeszcze raz.';
            /* wyjaśnienie: do czego naprawdę pasuje kliknięte słowo z prawej */
            var wlasciwa = c[1].filter(function (x) { return x[1] === para[1]; })[0];
            wyjasnienie.innerHTML = '';
            wyjasnienie.appendChild(ramkaDlaczego(wybrany.textContent + ' → ' + para[1], '„' + para[1] + '” pasuje do: „' + wlasciwa[0] + '”', ''));
          }
        };
        prawa.appendChild(p);
      });
      siatka.appendChild(lewa);
      siatka.appendChild(prawa);
      d.appendChild(siatka);
    }

    d.appendChild(info);
    d.appendChild(wyjasnienie);
    return d;
  }

  /* ---------- widoki ---------- */
  function tytulKarty(t) { document.title = t ? t + ' · Polski od A do Ż' : 'Polski od A do Ż'; }

  function kafelPoziomu(p) {
    var ile = ileZaliczonych(p);
    return '<a class="kafel" href="#/poziom/' + p.kod.toLowerCase() + '"><span class="ikona" aria-hidden="true">' + p.obrazek + '</span>' +
      '<span class="odznaka" style="background:' + p.kolor + '">' + p.kod + '</span><strong>' + e(p.nazwa) + '</strong><small>' + e(p.opis) + '</small>' +
      pasek(ile, p.lekcje.length) + '<small>Ukończone lekcje: ' + ile + ' z ' + p.lekcje.length + '</small></a>';
  }

  function slowoDnia() {
    var dzien = Math.floor(Date.now() / 86400000);
    return KURS.slownik[dzien % KURS.slownik.length];
  }

  /* Ile dni z rzędu była nauka i ile zadań zrobiono dzisiaj (cel: 20). */
  function seria() {
    var d = NAUKA.dzis(), dzisiaj = postepy.dni[d] || 0, ile = 0;
    for (var x = dzisiaj ? d : d - 1; postepy.dni[x]; x--) ile++;
    var czeka = NAUKA.doPowtorki().length + NAUKA.doGramatyki().length;
    return '<div class="siatka"><div class="kafel"><span class="ikona" aria-hidden="true">🔥</span><strong>Seria dni: ' + ile + '</strong><small>Ucz się codziennie, aby rosła.</small></div>' +
      '<div class="kafel"><span class="ikona" aria-hidden="true">🎯</span><strong>Cel na dziś: ' + Math.min(dzisiaj, 20) + ' z 20 zadań</strong>' + pasek(Math.min(dzisiaj, 20), 20) + '</div>' +
      '<a class="kafel" href="#/powtorki"><span class="ikona" aria-hidden="true">🔁</span><strong>Powtórki na dziś: ' + czeka + '</strong><small>Zeszyt błędów: ' + postepy.bledy.length + '</small></a></div>';
  }

  function widokStart() {
    var s = slowoDnia();
    var lekcji = KURS.poziomy.reduce(function (a, p) { return a + p.lekcje.length; }, 0);
    tresc.innerHTML =
      '<section class="baner"><h1>Naucz się polskiego od A do Ż</h1>' +
      '<p>Jasne wyjaśnienia, kolorowe tablice, rozmowy i ćwiczenia. Od pierwszego „cześć” do mistrzowskiej polszczyzny — wszystko po polsku.</p>' +
      '<a class="przycisk" href="#/alfabet">Zacznij od alfabetu</a><a class="przycisk drugi" href="#/test">Sprawdź swój poziom</a></section>' +
      seria() + '<h2>Twoja droga: od A1 do C2</h2><div class="siatka">' + KURS.poziomy.map(kafelPoziomu).join('') + '</div>' +
      '<h2>Słowo dnia</h2><div class="ramka haslo"><span class="ikona" aria-hidden="true">' + s.obrazek + '</span><div><h3>' + e(s.haslo) + '</h3>' +
      '<p>' + e(s.definicja) + '</p><p><em>„' + e(s.przyklad) + '”</em></p></div></div>' +
      '<h2>Co tu znajdziesz?</h2><div class="siatka">' +
      [['#/poziomy', '🎓', lekcji + ' lekcji', 'z rozmowami, tablicami i ćwiczeniami'],
        ['#/slownik', '📖', 'Słownik: ' + KURS.slownik.length + ' haseł', 'każde z objaśnieniem i przykładem'],
        ['#/gramatyka', '🧩', 'Gramatyka w kolorach', 'siedem przypadków, czasy, liczebniki'],
        ['#/feed', '🎬', 'Feed', 'przewijaj w górę: za każdym razem nowa karta'],
        ['#/czytanie', '📚', 'Czytanie', 'krótkie teksty: kliknij słowo i dodaj je do fiszek'],
        ['#/pisanie', '✍️', 'Pisanie', 'małe zadanie na każdy dzień z listą kontrolną'],
        ['#/analizator', '🔎', 'Analizator tekstu', 'napisz 25 słów, a znajdę błędy i pokażę lekcję'],
        ['#/bledy', '⚠️', 'Częste błędy', 'najpierw zdanie błędne, potem poprawne'],
        ['#/cwiczenia', '🎯', 'Trening', 'fiszki, quiz słówek i odmiana']].map(function (k) {
        return '<a class="kafel" href="' + k[0] + '"><span class="ikona" aria-hidden="true">' + k[1] + '</span><strong>' + k[2] + '</strong><small>' + k[3] + '</small></a>';
      }).join('') + '</div>';
  }

  function widokAlfabet() {
    tytulKarty('Alfabet');
    var h = '<h1>🔤 Alfabet polski</h1><p>Polski alfabet ma <strong>32 litery</strong>. Dziewięć z nich to litery z polskimi znakami: ą, ć, ę, ł, ń, ó, ś, ź, ż (wyróżnione kolorem). Liter <strong>q, v, x</strong> nie ma w polskim alfabecie — spotkasz je w wyrazach obcych i nazwach.</p>';
    h += '<div class="litery">' + KURS.alfabet.map(function (l) {
      var polska = 'ąćęłńóśźż'.indexOf(l[0]) >= 0 ? ' polska' : '';
      return '<div class="litera' + polska + '"><b>' + l[0].toLocaleUpperCase('pl') + ' ' + l[0] + '</b><span aria-hidden="true">' + l[2] + '</span><small>' + e(l[1]) + '</small></div>';
    }).join('') + '</div>';
    h += '<h2>Samogłoski i spółgłoski</h2><div class="ramka"><p><strong>Samogłoski (9 liter):</strong> ' + KURS.samogloski.join(', ') + '</p><p><strong>Spółgłoski (23 litery):</strong> ' +
      KURS.alfabet.map(function (l) { return l[0]; }).filter(function (l) { return KURS.samogloski.indexOf(l) < 0; }).join(', ') + '</p></div>';
    h += '<h2>Dwuznaki</h2><p>Dwie litery zapisywane razem jako jedna całość. Przy przenoszeniu wyrazu nie rozdzielamy ich.</p><div class="litery">' + KURS.dwuznaki.map(function (d) {
      return '<div class="litera"><b>' + d[0] + '</b><span aria-hidden="true">' + d[2] + '</span><small>' + e(d[1]) + '</small></div>';
    }).join('') + '</div>';
    h += '<h2>Ortografia w obrazkach</h2><div class="siatka">' + KURS.ortografia.map(function (o) {
      return '<div class="kafel"><strong>' + e(o.tytul) + '</strong><ul>' + o.zasady.map(function (z) { return '<li>' + e(z) + '</li>'; }).join('') +
        '</ul><div class="opcje">' + o.slowa.map(function (s) { return '<span class="odznaka">' + e(s) + '</span>'; }).join('') + '</div></div>';
    }).join('') + '</div><h2>Ćwiczenia z alfabetu</h2>';
    tresc.innerHTML = h;
    [['w', 'Ile liter ma polski alfabet?', '32', '26', '35'],
      ['w', 'Która litera jest po „l”?', 'ł', 'm', 'k'],
      ['w', 'Której litery nie ma w polskim alfabecie?', 'v', 'w', 'ź'],
      ['w', 'Który wyraz zaczyna się dwuznakiem?', 'szalik', 'słońce', 'zegar'],
      ['u', '___aba skacze po łące. (uzupełnij literę)', 'ż'],
      ['u', 'g___ra (wysoka, ze szczytem)', 'ó'],
      ['w', 'Poprawna pisownia:', 'rzeka', 'żeka', 'rzeca'],
      ['w', 'Poprawna pisownia:', 'chleb', 'hleb', 'chlep'],
      ['pary', [['A', 'a'], ['Ą', 'ą'], ['Ł', 'ł'], ['Ż', 'ż'], ['Ź', 'ź']]],
      ['w', 'Które słowa stoją w kolejności alfabetycznej?', 'lak, las, łan', 'łan, lak, las', 'las, łan, lak']
    ].forEach(function (c, i) { tresc.appendChild(cwiczenie(c, i + 1)); });
  }

  function widokPoziomy() {
    tytulKarty('Lekcje');
    tresc.innerHTML = '<h1>🎓 Lekcje od A1 do C2</h1><p>Wybierz swój poziom. Nie wiesz, który? <a href="#/test">Rozwiąż test poziomujący</a>.</p><div class="siatka">' +
      KURS.poziomy.map(kafelPoziomu).join('') + '</div>';
  }

  function widokGramatyka() {
    tytulKarty('Gramatyka');
    tresc.innerHTML = '<h1>🧩 Gramatyka w kolorach</h1><h2>Siedem przypadków</h2><p>Każdy przypadek ma w całej stronie swój kolor.</p><div class="siatka">' +
      KURS.przypadki.map(function (p) {
        return '<div class="kafel" style="border-top:8px solid var(--' + p[0] + ')"><span class="odznaka" style="background:var(--' + p[0] + ');color:#fff">' + p[0] + '</span><strong>' + p[1] + ' — ' + p[2] + '</strong><small>' + e(p[3]) + '</small><small><em>' + e(p[4]) + '</em></small></div>';
      }).join('') + '</div><div class="ramka"><h2>🧮 Tablice odmiany</h2><p>Kolorowe tablice z przykładami w zdaniach. Możesz zakryć formy i sprawdzić się.</p><a class="przycisk" href="#/odmiana">Otwórz tablice odmiany</a></div>';
    KURS.gramatyka.forEach(function (t) {
      tresc.appendChild(el('h2', '', t.obrazek + ' ' + e(t.tytul)));
      t.bloki.forEach(function (b) { tresc.appendChild(blok(b)); });
    });
  }

  function widokSlownik() {
    tytulKarty('Słownik');
    var tematy = [];
    KURS.slownik.forEach(function (h) { if (tematy.indexOf(h.temat) < 0) tematy.push(h.temat); });
    var litera = '';
    tresc.innerHTML = '<h1>📖 Słownik języka polskiego dla uczących się</h1><p>Haseł w słowniku: <strong>' + KURS.slownik.length + '</strong>. Każde słowo ma objaśnienie po polsku i przykład.</p><div class="wskazowka">👆 Kliknij słowo, aby zobaczyć jego część mowy, użycie i pełną odmianę. Rzeczowniki i przymiotniki mają tabelę 7 przypadków, a czasowniki tabele czasów. Możesz też wpisać odmienioną formę, na przykład „psem” albo „poszłam”.</div>' +
      '<div class="filtry"><input id="szukaj" class="pole" type="search" placeholder="Szukaj słowa lub znaczenia…" aria-label="Szukaj w słowniku">' +
      '<select id="temat" class="pole" aria-label="Temat"><option value="">Wszystkie tematy</option>' + tematy.map(function (t) { return '<option>' + e(t) + '</option>'; }).join('') + '</select>' +
      '<select id="stopien" class="pole" aria-label="Poziom"><option value="">Wszystkie poziomy</option>' + KURS.poziomy.map(function (p) { return '<option>' + p.kod + '</option>'; }).join('') + '</select></div>' +
      '<div class="indeks" id="indeks"></div><p id="licznik" aria-live="polite"></p><div class="siatka" id="hasla"></div><div id="wiecej"></div>';
    var szukaj = document.getElementById('szukaj'), temat = document.getElementById('temat'), stopien = document.getElementById('stopien');
    var indeks = document.getElementById('indeks'), ile = 60;
    var litery = alfabetPolski.split('').filter(function (l) {
      return KURS.slownik.some(function (h) { return h.haslo.charAt(0).toLocaleLowerCase('pl') === l; });
    });
    [''].concat(litery).forEach(function (l) {
      var p = el('button', l === '' ? 'aktywny' : '', l === '' ? 'Wszystkie' : l.toLocaleUpperCase('pl'));
      p.type = 'button';
      p.onclick = function () {
        litera = l; ile = 60;
        Array.prototype.forEach.call(indeks.children, function (x) { x.classList.toggle('aktywny', x === p); });
        rysuj();
      };
      indeks.appendChild(p);
    });
    function rysuj() {
      var fraza = bezOgonkow(oczysc(szukaj.value)), zFormy = fraza ? SLOWO.hasla(oczysc(szukaj.value)) : [];
      var wynik = KURS.slownik.filter(function (h) {
        return (!temat.value || h.temat === temat.value) && (!stopien.value || h.poziom === stopien.value) &&
          (!litera || h.haslo.charAt(0).toLocaleLowerCase('pl') === litera) &&
          (!fraza || bezOgonkow((h.haslo + ' ' + h.definicja + ' ' + h.formy).toLocaleLowerCase('pl')).indexOf(fraza) >= 0 || zFormy.indexOf(h.haslo) >= 0);
      }).sort(function (a, b) { return porownajPoPolsku(a.haslo, b.haslo); });
      if (fraza) {
        /* najpierw hasła, które zaczynają się od szukanego tekstu */
        var poczatek = function (h) { return zFormy.indexOf(h.haslo) >= 0 ? 0 : bezOgonkow(h.haslo.toLocaleLowerCase('pl')).indexOf(fraza) === 0 ? 1 : 2; };
        wynik.sort(function (a, b) { return poczatek(a) - poczatek(b); });
      }
      document.getElementById('licznik').textContent = wynik.length ? 'Znaleziono: ' + wynik.length : 'Nie znaleziono takiego hasła. Spróbuj innego słowa.';
      document.getElementById('hasla').innerHTML = wynik.slice(0, ile).map(function (h) {
        return '<article class="kafel haslo" data-haslo="' + e(h.haslo) + '"><span class="ikona" aria-hidden="true">' + h.obrazek + '</span><div><h3><button type="button" class="haslo-otworz">' + e(h.haslo) + '</button></h3>' +
          '<p class="gram">' + e(h.czesc) + (h.formy ? ' · ' + e(h.formy) : '') + ' · ' + h.poziom + '</p><p>' + e(h.definicja) + '</p><p><em>„' + e(h.przyklad) + '”</em></p><p class="haslo-wiecej" aria-hidden="true">🧮 Odmiana i użycie →</p></div></article>';
      }).join('');
      var wiecej = document.getElementById('wiecej');
      wiecej.innerHTML = '';
      if (wynik.length > ile) {
        var p = el('button', 'przycisk', 'Pokaż więcej');
        p.type = 'button';
        p.onclick = function () { ile += 60; rysuj(); };
        wiecej.appendChild(p);
      }
    }
    document.getElementById('hasla').onclick = function (zd) { var k = zd.target.closest('.haslo'); if (k) SLOWO.otworz(k.getAttribute('data-haslo')); };
    szukaj.oninput = temat.onchange = stopien.onchange = function () { ile = 60; rysuj(); };
    rysuj();
  }

  function widokCwiczenia() {
    tytulKarty('Ćwiczenia');
    tresc.innerHTML = '<h1>🎯 Trening</h1><div class="filtry"><label for="zakres">Poziom słówek: </label><select id="zakres" class="pole"><option value="">Wszystkie</option>' +
      KURS.poziomy.map(function (p) { return '<option>' + p.kod + '</option>'; }).join('') + '</select></div>' +
      '<h2>🃏 Fiszki</h2><p>Przeczytaj objaśnienie, zgadnij słowo i kliknij kartę.</p><div id="fiszki"></div>' +
      '<h2>❓ Quiz słówek</h2><div id="quiz"></div><h2>🔁 Odmiana przez przypadki</h2><div id="odmiana"></div>';
    var zakres = document.getElementById('zakres');
    function pula() { return KURS.slownik.filter(function (h) { return !zakres.value || h.poziom === zakres.value; }); }

    function fiszka() {
      var miejsce = document.getElementById('fiszki');
      var h = potasuj(pula())[0];
      var odkryta = false;
      miejsce.innerHTML = '';
      var karta = el('button', 'fiszka', '<span class="duza" aria-hidden="true">' + h.obrazek + '</span><span>' + e(h.definicja) + '</span><small>Kliknij, aby odkryć słowo</small>');
      karta.type = 'button';
      karta.onclick = function () {
        odkryta = !odkryta;
        karta.innerHTML = odkryta
          ? '<span class="duza" aria-hidden="true">' + h.obrazek + '</span><strong>' + e(h.haslo) + '</strong><small>' + e(h.czesc + (h.formy ? ' · ' + h.formy : '')) + '</small><span>„' + e(h.przyklad) + '”</span>'
          : '<span class="duza" aria-hidden="true">' + h.obrazek + '</span><span>' + e(h.definicja) + '</span><small>Kliknij, aby odkryć słowo</small>';
      };
      var dalej = el('button', 'przycisk', 'Następna fiszka');
      dalej.type = 'button';
      dalej.onclick = fiszka;
      miejsce.appendChild(karta);
      miejsce.appendChild(dalej);
    }

    function quiz() {
      var miejsce = document.getElementById('quiz');
      var wybrane = potasuj(pula()).slice(0, 4);
      var h = wybrane[0];
      miejsce.innerHTML = '';
      miejsce.appendChild(cwiczenie(['w', 'Które słowo pasuje do objaśnienia: „' + h.definicja + '”?'].concat(wybrane.map(function (x) { return x.haslo; })), 0));
      var dalej = el('button', 'przycisk', 'Następne pytanie');
      dalej.type = 'button';
      dalej.onclick = quiz;
      miejsce.appendChild(dalej);
    }

    function odmiana() {
      var miejsce = document.getElementById('odmiana');
      var w = potasuj(KURS.wzory.slice(0, 7))[0];
      var mnoga = Math.random() < 0.5;
      var i = 1 + Math.floor(Math.random() * 5);
      var p = KURS.przypadki[i];
      var forma = (mnoga ? w.lm : w.lp)[i];
      var slowo = w.lp[0];
      miejsce.innerHTML = '';
      miejsce.appendChild(cwiczenie(['u', w.obrazek + ' Słowo „' + slowo + '”: ' + p[1].toLowerCase() + ' (' + p[2] + '), liczba ' + (mnoga ? 'mnoga' : 'pojedyncza') + ' → ___', forma], 0));
      var dalej = el('button', 'przycisk', 'Następne słowo');
      dalej.type = 'button';
      dalej.onclick = odmiana;
      miejsce.appendChild(dalej);
    }

    zakres.onchange = function () { fiszka(); quiz(); };
    fiszka();
    quiz();
    odmiana();
  }

  function widokTest() {
    tytulKarty('Test poziomujący');
    var ZAMKNIETE = 6, OTWARTE = 4;
    var kody = KURS.poziomy.map(function (p) { return p.kod; });
    var pytania = [];
    kody.forEach(function (kod) {
      var baza = KURS.test[kod];
      potasuj(baza.z).slice(0, ZAMKNIETE).forEach(function (q) { pytania.push({ poziom: kod, otwarte: false, tresc: q[0], dobra: q[1], opcje: potasuj(q.slice(1)) }); });
      potasuj(baza.o).slice(0, OTWARTE).forEach(function (q) { pytania.push({ poziom: kod, otwarte: true, tresc: q[0], dobra: q[1] }); });
    });
    tresc.innerHTML = '<h1>🧭 Test poziomujący</h1><div class="ramka"><p><strong>' + pytania.length + ' pytań, od najłatwiejszych do bardzo trudnych:</strong> zamknięte (wybierz odpowiedź) i otwarte (wpisz sam). Zaplanuj około 25 minut.</p>' +
      '<ul><li>Nie korzystaj ze słownika ani z lekcji.</li><li>Nie zgaduj — jeśli nie znasz odpowiedzi, wybierz „Nie wiem” albo zostaw puste pole.</li><li>W pytaniach otwartych liczą się polskie znaki.</li><li>Wynik i poprawne odpowiedzi zobaczysz dopiero na końcu.</li></ul></div>';

    var formularz = el('form');
    formularz.noValidate = true;
    var ostatniePole = null;
    pytania.forEach(function (q, n) {
      var d = el('fieldset', 'cwiczenie pytanie-testu');
      d.appendChild(el('legend', '', 'Pytanie ' + (n + 1) + ' z ' + pytania.length + (q.otwarte ? ' · otwarte ✏️' : ' · zamknięte ☑️')));
      if (q.otwarte) {
        var etykieta = el('label', '', e(q.tresc));
        etykieta.htmlFor = 'odp' + n;
        var pole = el('input', 'pole');
        pole.type = 'text';
        pole.id = 'odp' + n;
        pole.autocomplete = 'off';
        pole.spellcheck = false;
        pole.setAttribute('autocapitalize', 'off');
        pole.placeholder = 'Wpisz odpowiedź';
        pole.onfocus = function () { ostatniePole = pole; };
        d.appendChild(etykieta);
        d.appendChild(pole);
        d.appendChild(polskieZnaki(function () { ostatniePole = pole; return pole; }));
        q.pole = pole;
      } else {
        d.appendChild(el('p', '', e(q.tresc)));
        q.opcje.concat('Nie wiem').forEach(function (o) {
          var wybor = el('label', 'wybor', '<input type="radio" name="odp' + n + '"> <span>' + e(o) + '</span>');
          wybor.firstChild.value = o;
          d.appendChild(wybor);
        });
      }
      q.ramka = d;
      formularz.appendChild(d);
    });

    var uwaga = el('div', 'odpowiedz');
    uwaga.setAttribute('aria-live', 'polite');
    var koniec = el('button', 'przycisk', 'Zakończ test i pokaż wynik');
    koniec.type = 'submit';
    formularz.appendChild(uwaga);
    formularz.appendChild(koniec);
    var wynik = el('div');
    wynik.setAttribute('aria-live', 'polite');
    var potwierdzone = false;

    function mojaOdpowiedz(q) {
      if (q.otwarte) return q.pole.value.trim();
      var zaznaczona = q.ramka.querySelector('input:checked');
      return zaznaczona && zaznaczona.value !== 'Nie wiem' ? zaznaczona.value : '';
    }
    function czyDobra(q, moja) {
      if (!q.otwarte) return moja === q.dobra;
      var bezPrzecinkow = function (t) { return oczysc(t.replace(/,/g, '')); };
      return q.dobra.split('|').map(bezPrzecinkow).indexOf(bezPrzecinkow(moja)) >= 0;
    }

    formularz.onsubmit = function (zd) {
      zd.preventDefault();
      var puste = pytania.filter(function (q) {
        return q.otwarte ? !q.pole.value.trim() : !q.ramka.querySelector('input:checked');
      }).length;
      if (puste && !potwierdzone) {
        potwierdzone = true;
        uwaga.className = 'odpowiedz zla';
        uwaga.textContent = 'Pytania bez odpowiedzi: ' + puste + '. Uzupełnij je albo kliknij jeszcze raz, aby zakończyć.';
        return;
      }
      var punkty = {}, otwarte = {}, bledy = '';
      kody.forEach(function (k) { punkty[k] = 0; otwarte[k] = 0; });
      pytania.forEach(function (q, n) {
        var moja = mojaOdpowiedz(q);
        var dobrze = czyDobra(q, moja);
        if (dobrze) {
          punkty[q.poziom]++;
          if (q.otwarte) otwarte[q.poziom]++;
        } else {
          bledy += '<li><strong>' + (n + 1) + '. (' + q.poziom + ')</strong> ' + e(q.tresc) + '<br>Twoja odpowiedź: <em>' + e(moja || 'brak') +
            '</em><br>Poprawnie: <strong>' + e(q.dobra.replace(/\|/g, ' lub ')) + '</strong></li>';
        }
        q.ramka.classList.add(dobrze ? 'dobrze' : 'zle');
        q.ramka.disabled = true;
      });
      /* poziom zaliczony: co najmniej 8 z 10, w tym co najmniej 2 z 4 pytań otwartych.
         Poziom z lukami (co najmniej 6 z 10) nie zatrzymuje, jeśli następny poziom jest zaliczony. */
      function zdany(i) { return i < kody.length && punkty[kody[i]] >= 8 && otwarte[kody[i]] >= 2; }
      var osiagniety = -1, luki = [], czekajace = [];
      for (var i = 0; i < kody.length; i++) {
        if (zdany(i)) { osiagniety = i; luki = luki.concat(czekajace); czekajace = []; }
        else if (punkty[kody[i]] >= 6 && zdany(i + 1)) czekajace.push(kody[i]);
        else break;
      }
      var cel = luki.length ? kody.indexOf(luki[0]) : Math.min(osiagniety + 1, kody.length - 1);
      var nastepny = KURS.poziomy[cel];
      var naglowek = osiagniety >= 0 ? '🎓 Twój poziom: ' + kody[osiagniety] : '🌱 Jesteś na początku drogi — przed Tobą poziom A1.';
      var rada = luki.length ? 'Masz luki na poziomie: ' + luki.join(', ') + '. Najpierw je uzupełnij.'
        : osiagniety === kody.length - 1 ? 'Wszystkie poziomy zaliczone. Utrwalaj C2.'
        : 'Zacznij naukę od poziomu ' + nastepny.kod + ' — ' + nastepny.nazwa + '.';
      var wiersze = KURS.poziomy.map(function (p) {
        var ok = punkty[p.kod] >= 8 && otwarte[p.kod] >= 2;
        var stan = ok ? '✅ tak' : luki.indexOf(p.kod) >= 0 ? '⚠️ z lukami' : '❌ nie';
        return '<tr><td><strong>' + p.kod + '</strong></td><td>' + punkty[p.kod] + ' z ' + (ZAMKNIETE + OTWARTE) + '</td><td>' + otwarte[p.kod] + ' z ' + OTWARTE + '</td><td>' + stan + '</td></tr>';
      }).join('');
      wynik.innerHTML = '<div class="ramka"><p class="wynik">' + naglowek + '</p><p>' + e(rada) + '</p>' +
        '<div class="przewijanie"><table><thead><tr><th>Poziom</th><th>Punkty</th><th>W tym otwarte</th><th>Zaliczony? (min. 8 pkt, w tym 2 otwarte)</th></tr></thead><tbody>' + wiersze + '</tbody></table></div>' +
        '<p><small>Test sprawdza gramatykę i słownictwo. Nie ocenia rozmowy, słuchania ani dłuższego pisania, więc wynik jest orientacyjny.</small></p>' +
        '<a class="przycisk" href="#/poziom/' + nastepny.kod.toLowerCase() + '">Przejdź do lekcji ' + nastepny.kod + '</a>' + DODATKI.polecone(nastepny.kod) + '</div>' +
        (bledy ? '<h2>🔎 Twoje błędy</h2><ul class="przyklady">' + bledy + '</ul>' : '');
      var znow = el('button', 'przycisk drugi', 'Rozwiąż nowy test');
      znow.type = 'button';
      znow.onclick = pokaz;
      wynik.firstChild.appendChild(znow);
      uwaga.textContent = '';
      koniec.hidden = true;
      wynik.scrollIntoView();
    };

    tresc.appendChild(formularz);
    tresc.appendChild(wynik);
  }

  function widokPostepy() {
    tytulKarty('Postępy');
    var razem = 0, zrobione = 0;
    KURS.poziomy.forEach(function (p) { razem += p.lekcje.length; zrobione += ileZaliczonych(p); });
    var procent = postepy.wszystkie ? Math.round(100 * postepy.dobre / postepy.wszystkie) : 0;
    tresc.innerHTML = '<h1>🏆 Twoje postępy</h1><div class="siatka">' +
      [['📚', zrobione + ' z ' + razem, 'ukończonych lekcji'], ['✅', String(postepy.dobre), 'poprawnych odpowiedzi'], ['📝', String(postepy.wszystkie), 'rozwiązanych zadań'], ['🎯', procent + '%', 'skuteczność']].map(function (k) {
        return '<div class="kafel"><span class="ikona" aria-hidden="true">' + k[0] + '</span><strong class="wynik">' + k[1] + '</strong><small>' + k[2] + '</small></div>';
      }).join('') + '</div>' + DODATKI.wykres() +
      KURS.poziomy.map(function (p) {
        return '<h3>' + p.obrazek + ' ' + p.kod + ' — ' + e(p.nazwa) + ': ' + ileZaliczonych(p) + ' z ' + p.lekcje.length + '</h3>' + pasek(ileZaliczonych(p), p.lekcje.length);
      }).join('') +
      '<p>Postępy zapisują się tylko w tej przeglądarce.</p>';
    var zeruj = el('button', 'przycisk drugi', 'Usuń moje postępy');
    zeruj.type = 'button';
    zeruj.onclick = function () {
      if (!zeruj.dataset.pewnie) {
        zeruj.dataset.pewnie = '1';
        zeruj.textContent = 'Na pewno? Kliknij jeszcze raz. Nie można tego cofnąć.';
        return;
      }
      postepy = pustePostepy();
      zapisz();
      pokaz();
    };
    var kopia = el('div', 'ramka', '<h3>💾 Kopia postępów</h3><p>Zapisz postępy do pliku. Gdy wyczyścisz przeglądarkę albo zmienisz telefon, wczytasz je z powrotem.</p>');
    var zapiszKopie = el('button', 'przycisk', 'Zapisz kopię do pliku');
    zapiszKopie.type = 'button';
    zapiszKopie.onclick = function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(postepy)], { type: 'application/json' }));
      a.download = 'polski-postepy-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
    };
    var wczytajPole = el('input'); wczytajPole.type = 'file'; wczytajPole.accept = '.json,application/json'; wczytajPole.hidden = true;
    var wczytajGuzik = el('button', 'przycisk drugi', 'Wczytaj kopię z pliku');
    wczytajGuzik.type = 'button';
    wczytajGuzik.onclick = function () { wczytajPole.click(); };
    var komunikat = el('p', 'odpowiedz', '');
    wczytajPole.onchange = function () {
      var plik = wczytajPole.files[0];
      if (!plik) return;
      var r = new FileReader();
      r.onload = function () {
        try { JSON.parse(r.result); if (!confirm('Wczytanie kopii zastąpi obecne postępy. Kontynuować?')) return; narzedzia.wczytaj(r.result); location.reload(); }
        catch (blad) { komunikat.className = 'odpowiedz zla'; komunikat.textContent = '❌ To nie jest poprawny plik z kopią postępów.'; }
      };
      r.readAsText(plik);
    };
    kopia.appendChild(zapiszKopie); kopia.appendChild(document.createTextNode(' ')); kopia.appendChild(wczytajGuzik); kopia.appendChild(wczytajPole); kopia.appendChild(komunikat);
    tresc.appendChild(kopia);
    tresc.appendChild(zeruj);
  }

  function widokBrak() {
    tytulKarty('Nie znaleziono strony');
    tresc.innerHTML = '<h1>🧐 Nie ma takiej strony</h1><p><a class="przycisk" href="#/">Wróć na początek</a></p>';
  }

  /* ---------- nawigacja ---------- */
  function pokaz() {
    var czesci = location.hash.replace(/^#\/?/, '').split('/');
    var dzial = czesci[0] || '';
    tytulKarty('');
    tresc.innerHTML = '';
    if (dzial === '') widokStart();
    else if (dzial === 'alfabet') widokAlfabet();
    else if (dzial === 'poziomy') widokPoziomy();
    else if (dzial === 'poziom') NAUKA.mapaPoziomu(czesci[1]);
    else if (dzial === 'lekcja') NAUKA.lekcja(czesci[1], czesci[2]);
    else if (dzial === 'powtorki') NAUKA.powtorki();
    else if (dzial === 'gramatyka') MAPA.pokaz(czesci);
    else if (dzial === 'odmiana') ODMIANA.widok(tresc, tytulKarty);
    else if (dzial === 'analizator') ANALIZATOR.widok();
    else if (dzial === 'slownik') widokSlownik();
    else if (dzial === 'cwiczenia') widokCwiczenia();
    else if (dzial === 'test') widokTest();
    else if (dzial === 'postepy') widokPostepy();
    else if (FEED.obsluz(dzial) || DODATKI.obsluz(dzial, czesci)) { /* czytanie, pisanie, najczęstsze błędy */ }
    else widokBrak();

    var aktywny = dzial === 'poziom' || dzial === 'lekcja' ? 'poziomy' : dzial;
    Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) {
      var tak = a.dataset.dzial === aktywny;
      a.classList.toggle('aktywny', tak);
      if (tak) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    menu.classList.remove('otwarte');
    przyciskMenu.setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
  }

  przyciskMenu.onclick = function () {
    var otwarte = menu.classList.toggle('otwarte');
    przyciskMenu.setAttribute('aria-expanded', String(otwarte));
  };
  var narzedzia = {
    el: el, e: e, potasuj: potasuj, oczysc: oczysc, polskieZnaki: polskieZnaki, blok: blok, cwiczenie: cwiczenie,
    policz: policz, zapisz: zapisz, postepy: function () { return postepy; }, znajdzPoziom: znajdzPoziom,
    tytul: tytulKarty, brak: widokBrak, tresc: tresc,
    dzis: function () { return NAUKA.dzis(); },
    kopia: function () { return JSON.stringify(postepy); },
    wczytaj: function (tekst) { var d = JSON.parse(tekst); if (!d || !d.lekcje) throw new Error('zły plik'); postepy = d; if (!postepy.gram) postepy.gram = {}; zapisz(); }
  };
  NAUKA.ustaw(narzedzia);
  DODATKI.ustaw(narzedzia);
  FEED.ustaw(narzedzia);
  MAPA.ustaw(narzedzia);
  ANALIZATOR.ustaw(narzedzia);
  window.addEventListener('hashchange', pokaz);
  pokaz();
})();
