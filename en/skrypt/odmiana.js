/* Visual verb tables: coloured changes, example sentences and a cover mode for self-testing. */
window.ODMIANA = (function () {
  'use strict';

  function e(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Words equal to the “you” form stay grey; the part that changes is coloured. */
  function zmiana(forma, baza) {
    var a = forma.split(' '), b = baza.split(' ');
    return a.map(function (slowo, i) {
      var wzor = b[i] || '';
      if (slowo === wzor) return '<span class="pien">' + e(slowo) + '</span>';
      var k = 0;
      while (k < slowo.length && k < wzor.length && slowo.charAt(k) === wzor.charAt(k)) k++;
      if (k < 2) return '<b class="kon">' + e(slowo) + '</b>';
      return '<span class="pien">' + e(slowo.slice(0, k)) + '</span><b class="kon">' + e(slowo.slice(k)) + '</b>';
    }).join(' ');
  }

  function zdanie(i, forma, koniec) {
    var pierwsze = KURS.osobyZdanie[i];
    return e(pierwsze) + ' <mark>' + e(forma) + '</mark> ' + e(koniec) + '.';
  }

  function widok(tresc, tytul) {
    tytul('Verb tables');
    var czasy = Object.keys(KURS.czasyOpis);
    var wybrany = 0, czas = czasy[0], zakryte = false;
    tresc.innerHTML =
      '<h1>🧮 Verb tables</h1>' +
      '<p>Choose a verb and a tense. The <strong>grey</strong> part of the verb stays the same. The <strong class="kon" style="color:var(--akcent)">coloured part</strong> changes. Each person has its own colour.</p>' +
      '<div class="odm-wybor" id="odm-wybor" role="group" aria-label="Choose a verb"></div>' +
      '<div class="odm-pasek"><div class="odm-liczba odm-czasy" id="odm-czasy" role="group" aria-label="Choose a tense"></div>' +
      '<button type="button" class="przycisk drugi" id="odm-zakryj">🙈 Cover the forms and test yourself</button></div>' +
      '<div id="odm-karta"></div>' +
      '<h2>All verbs side by side</h2><p>See how different verbs behave in the same tense. Slide the table sideways to see every verb.</p><div id="odm-macierz"></div>';

    var wybor = document.getElementById('odm-wybor');
    var pasekCzasow = document.getElementById('odm-czasy');
    var karta = document.getElementById('odm-karta');
    var macierz = document.getElementById('odm-macierz');
    var przyciskZakryj = document.getElementById('odm-zakryj');

    KURS.czasowniki.forEach(function (w, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span class="odm-emoji" aria-hidden="true">' + w.obrazek + '</span><span>' + e(w.nazwa) + '</span>';
      b.onclick = function () { wybrany = i; rysuj(); };
      wybor.appendChild(b);
    });
    czasy.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = c;
      b.onclick = function () { czas = c; rysuj(); };
      pasekCzasow.appendChild(b);
    });

    function rysuj() {
      var w = KURS.czasowniki[wybrany];
      /* if this verb does not have the chosen tense, use its first one */
      if (!w.formy[czas]) czas = Object.keys(w.formy)[0];
      Array.prototype.forEach.call(wybor.children, function (b, i) {
        b.classList.toggle('aktywny', i === wybrany);
        b.setAttribute('aria-pressed', String(i === wybrany));
      });
      Array.prototype.forEach.call(pasekCzasow.children, function (b, i) {
        var jest = !!w.formy[czasy[i]];
        b.disabled = !jest;
        b.classList.toggle('aktywny', czasy[i] === czas);
      });
      var formy = w.formy[czas], baza = formy[1];
      var h = '<div class="odm-karta' + (zakryte ? ' zakryte' : '') + '"><div class="odm-glowa"><span class="odm-duzy" aria-hidden="true">' + w.obrazek + '</span>' +
        '<div><h2>' + (w.modalny ? '' : 'to ') + e(w.nazwa) + '</h2><small>' + e(czas) + '</small></div></div>' +
        '<p class="odm-uwaga odm-opis">' + e(KURS.czasyOpis[czas]) + '</p>';
      KURS.osoby.forEach(function (o, i) {
        h += '<div class="odm-wiersz" style="--k:var(--' + o[2] + ')">' +
          '<div class="odm-nazwa"><span class="odm-odznaka">' + e(o[0]) + '</span></div>' +
          '<div class="odm-tresc"><button type="button" class="odm-forma" aria-label="Show the form">' + zmiana(formy[i], baza) + '</button>' +
          '<div class="odm-zdanie">' + zdanie(i, formy[i], w.przyklad[czas]) + '</div></div></div>';
      });
      h += '</div>';
      karta.innerHTML = h;
      Array.prototype.forEach.call(karta.querySelectorAll('.odm-forma'), function (b) {
        b.onclick = function () { b.classList.toggle('odkryta'); };
      });
      rysujMacierz();
    }

    function rysujMacierz() {
      var lista = KURS.czasowniki.filter(function (w) { return !!w.formy[czas]; });
      var h = '<div class="przewijanie"><table class="odm-macierz"><thead><tr><th scope="col">' + e(czas) + '</th>' +
        lista.map(function (w) { return '<th scope="col"><span aria-hidden="true">' + w.obrazek + '</span><br>' + e(w.nazwa) + '</th>'; }).join('') + '</tr></thead><tbody>';
      KURS.osoby.forEach(function (o, i) {
        h += '<tr style="--k:var(--' + o[2] + ')"><th scope="row"><span class="odm-odznaka">' + e(o[0]) + '</span></th>' +
          lista.map(function (w) { return '<td>' + zmiana(w.formy[czas][i], w.formy[czas][1]) + '</td>'; }).join('') + '</tr>';
      });
      macierz.innerHTML = h + '</tbody></table></div>';
    }

    przyciskZakryj.onclick = function () {
      zakryte = !zakryte;
      przyciskZakryj.textContent = zakryte ? '👁️ Show the forms' : '🙈 Cover the forms and test yourself';
      rysuj();
    };
    rysuj();
    rysujMacierz();
  }

  return { widok: widok };
})();
