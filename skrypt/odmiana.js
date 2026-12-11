/* Wizualne tablice odmiany: kolorowe końcówki, przykłady w zdaniach, zakrywanie do samosprawdzenia. */
window.ODMIANA = (function () {
  'use strict';

  function e(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Wspólny początek formy i hasła jest szary, końcówka — kolorowa. */
  function koncowka(forma, haslo) {
    return forma.split(' / ').map(function (czesc) {
      var i = 0;
      while (i < czesc.length && i < haslo.length && czesc.charAt(i) === haslo.charAt(i)) i++;
      var koniec = czesc.slice(i);
      return '<span class="pien">' + e(czesc.slice(0, i)) + '</span>' + (koniec ? '<b class="kon">' + e(koniec) + '</b>' : '');
    }).join(' <span class="lub">/</span> ');
  }

  /* Zdanie z wyróżnioną formą. */
  function zdanie(tekst, forma) {
    var male = tekst.toLocaleLowerCase('pl');
    var alt = forma.split(' / ');
    for (var i = 0; i < alt.length; i++) {
      var poz = male.indexOf(alt[i].toLocaleLowerCase('pl'));
      if (poz >= 0) {
        return e(tekst.slice(0, poz)) + '<mark>' + e(tekst.slice(poz, poz + alt[i].length)) + '</mark>' + e(tekst.slice(poz + alt[i].length));
      }
    }
    return e(tekst);
  }

  function klucz(nazwa) { return nazwa.split(' ')[0]; }

  function widok(tresc, tytul) {
    tytul('Tablice odmiany');
    var liczba = 'lp', wybrany = 0, zakryte = false;
    tresc.innerHTML =
      '<h1>🧮 Tablice odmiany</h1>' +
      '<p>Wybierz słowo, a zobaczysz, jak zmienia się w siedmiu przypadkach. <strong>Szara</strong> część słowa zostaje taka sama. <strong class="kon" style="color:var(--akcent)">Kolorowa końcówka</strong> się zmienia.</p>' +
      '<div class="odm-wybor" id="odm-wybor" role="group" aria-label="Wybierz słowo"></div>' +
      '<div class="odm-pasek"><div class="odm-liczba" role="group" aria-label="Liczba">' +
      '<button type="button" data-l="lp" class="aktywny">🧍 Liczba pojedyncza</button><button type="button" data-l="lm">👥 Liczba mnoga</button></div>' +
      '<button type="button" class="przycisk drugi" id="odm-zakryj">🙈 Zakryj formy i sprawdź się</button></div>' +
      '<div id="odm-karta"></div>' +
      '<h2>Wszystkie wzory obok siebie</h2><p>Zobacz, że podobne słowa mają podobne końcówki. Przesuń tabelę w bok, żeby zobaczyć wszystkie.</p><div id="odm-macierz"></div>';

    var wybor = document.getElementById('odm-wybor');
    var karta = document.getElementById('odm-karta');
    var macierz = document.getElementById('odm-macierz');
    var przyciskZakryj = document.getElementById('odm-zakryj');

    KURS.wzory.forEach(function (w, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span class="odm-emoji" aria-hidden="true">' + w.obrazek + '</span><span>' + e(klucz(w.nazwa)) + '</span>';
      b.onclick = function () { wybrany = i; rysuj(); };
      wybor.appendChild(b);
    });

    function rysuj() {
      var w = KURS.wzory[wybrany];
      var formy = w[liczba], haslo = w.lp[0];
      var zdania = KURS.odmianaZdania[klucz(w.nazwa)] || [];
      var uwaga = KURS.odmianaUwagi[klucz(w.nazwa)];
      Array.prototype.forEach.call(wybor.children, function (b, i) {
        b.classList.toggle('aktywny', i === wybrany);
        b.setAttribute('aria-pressed', String(i === wybrany));
      });
      var h = '<div class="odm-karta' + (zakryte ? ' zakryte' : '') + '"><div class="odm-glowa"><span class="odm-duzy" aria-hidden="true">' + w.obrazek + '</span>' +
        '<div><h2>' + e(w.nazwa) + '</h2><small>' + (liczba === 'lp' ? 'liczba pojedyncza' : 'liczba mnoga') + '</small></div></div>';
      KURS.przypadki.forEach(function (p, i) {
        h += '<div class="odm-wiersz" style="--k:var(--' + p[0] + ')">' +
          '<div class="odm-nazwa"><span class="odm-odznaka">' + e(p[0]) + '</span><div><strong>' + e(p[1]) + '</strong><small>' + e(p[2]) + '</small></div></div>' +
          '<div class="odm-tresc"><button type="button" class="odm-forma" aria-label="Pokaż formę">' + koncowka(formy[i], haslo) + '</button>';
        if (liczba === 'lp' && zdania[i]) h += '<div class="odm-zdanie">' + zdanie(zdania[i], formy[i]) + '</div>';
        else if (liczba === 'lm') h += '<div class="odm-zdanie odm-cichy">' + e(p[3]) + '</div>';
        h += '</div></div>';
      });
      if (uwaga && liczba === 'lp') h += '<p class="odm-uwaga">💡 ' + e(uwaga) + '</p>';
      h += '</div>';
      karta.innerHTML = h;
      Array.prototype.forEach.call(karta.querySelectorAll('.odm-forma'), function (b) {
        b.onclick = function () { b.classList.toggle('odkryta'); };
      });
    }

    function rysujMacierz() {
      var h = '<div class="przewijanie"><table class="odm-macierz"><thead><tr><th scope="col">Przypadek</th>' +
        KURS.wzory.map(function (w) { return '<th scope="col"><span aria-hidden="true">' + w.obrazek + '</span><br>' + e(klucz(w.nazwa)) + '</th>'; }).join('') + '</tr></thead><tbody>';
      KURS.przypadki.forEach(function (p, i) {
        h += '<tr style="--k:var(--' + p[0] + ')"><th scope="row"><span class="odm-odznaka">' + e(p[0]) + '</span> <small>' + e(p[1]) + '</small></th>' +
          KURS.wzory.map(function (w) { return '<td>' + koncowka(w[liczba][i], w.lp[0]) + '</td>'; }).join('') + '</tr>';
      });
      macierz.innerHTML = h + '</tbody></table></div>';
    }

    Array.prototype.forEach.call(tresc.querySelectorAll('.odm-liczba button'), function (b) {
      b.onclick = function () {
        liczba = b.getAttribute('data-l');
        Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.toggle('aktywny', x === b); });
        rysuj();
        rysujMacierz();
      };
    });
    przyciskZakryj.onclick = function () {
      zakryte = !zakryte;
      przyciskZakryj.textContent = zakryte ? '👁️ Pokaż formy' : '🙈 Zakryj formy i sprawdź się';
      rysuj();
    };
    rysuj();
    rysujMacierz();
  }

  return { widok: widok };
})();
