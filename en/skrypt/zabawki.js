/* Interactive toys for lessons. Each function gets the tools, the toy description and a “star” function. */
window.ZABAWKI = (function () {
  'use strict';

  var JEDNOSCI = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var DZIESIATKI = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  /* Numbers from 0 to 999 in words. */
  function slownie(n) {
    if (n < 20) return JEDNOSCI[n];
    if (n < 100) return DZIESIATKI[Math.floor(n / 10)] + (n % 10 ? '-' + JEDNOSCI[n % 10] : '');
    return JEDNOSCI[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + slownie(n % 100) : '');
  }
  /* Choice of form: 1 dollar, 2 dollars. */
  function forma(n, jeden, wiele) { return n === 1 ? jeden : wiele; }

  function przyciski(N, opcje, poKliknieciu, wybrany) {
    var rzad = N.el('div', 'opcje');
    opcje.forEach(function (o, i) {
      var p = N.el('button', 'opcja duza-opcja' + (i === wybrany ? ' wybrana' : ''), '<span aria-hidden="true">' + o[0] + '</span> ' + N.e(o[1]));
      p.type = 'button';
      p.setAttribute('aria-pressed', String(i === wybrany));
      p.onclick = function () {
        Array.prototype.forEach.call(rzad.children, function (x) { x.classList.remove('wybrana'); x.setAttribute('aria-pressed', 'false'); });
        p.classList.add('wybrana');
        p.setAttribute('aria-pressed', 'true');
        poKliknieciu(i);
      };
      rzad.appendChild(p);
    });
    return rzad;
  }
  function ekran(N) {
    var d = N.el('div', 'ekran-zabawy');
    d.setAttribute('aria-live', 'polite');
    return d;
  }
  function napis(N, scena, zdanie, opis) {
    return '<div class="scena" aria-hidden="true">' + scena + '</div><div class="wielkie-zdanie">' + N.e(zdanie) + '</div>' +
      (opis ? '<div class="dopisek">' + N.e(opis) + '</div>' : '');
  }

  var Z = {};

  Z.wybor = function (N, def, d) {
    var wybrane = def.grupy.map(function () { return 0; });
    var okno = ekran(N);
    function rysuj() {
      var w = def.wyniki;
      wybrane.forEach(function (i) { w = w[i]; });
      okno.innerHTML = napis(N, w[0], w[1], w[2]);
    }
    def.grupy.forEach(function (g, nr) {
      d.appendChild(N.el('h3', '', N.e(g.nazwa)));
      d.appendChild(przyciski(N, g.opcje, function (i) { wybrane[nr] = i; rysuj(); }, 0));
    });
    d.appendChild(okno);
    rysuj();
  };

  Z.sortuj = function (N, def, d, gwiazdka) {
    var kolejka = N.potasuj(def.rzeczy), bledy = 0;
    var okno = ekran(N);
    var kosze = N.el('div', 'kosze');
    var polki = def.kosze.map(function (nazwa, nr) {
      var kosz = N.el('button', 'kosz', '<strong>' + N.e(nazwa) + '</strong>');
      kosz.type = 'button';
      var polka = N.el('span', 'polka');
      kosz.appendChild(polka);
      kosz.onclick = function () {
        if (!kolejka.length) return;
        var r = kolejka[0];
        if (r[2] === nr) {
          kolejka.shift();
          polka.appendChild(N.el('span', 'zeton', r[0] + ' ' + N.e(r[1])));
          rysuj('✅ Correct!');
        } else {
          bledy++;
          rysuj('❌ Try another basket.');
        }
      };
      kosze.appendChild(kosz);
      return polka;
    });
    function rysuj(komunikat) {
      if (kolejka.length) {
        okno.innerHTML = napis(N, kolejka[0][0], kolejka[0][1], komunikat || 'Click the right basket.');
      } else {
        okno.innerHTML = napis(N, '🏆', 'Everything is sorted!', 'Mistakes: ' + bledy);
        gwiazdka();
      }
    }
    var znow = N.el('button', 'przycisk drugi', 'Start again');
    znow.type = 'button';
    znow.onclick = function () {
      kolejka = N.potasuj(def.rzeczy);
      bledy = 0;
      polki.forEach(function (p) { p.innerHTML = ''; });
      rysuj();
    };
    d.appendChild(okno);
    d.appendChild(kosze);
    d.appendChild(znow);
    rysuj();
  };

  Z.liczby = function (N, def, d) {
    var suwak = N.el('input', 'suwak');
    suwak.type = 'range';
    suwak.min = 0;
    suwak.max = 100;
    suwak.value = 21;
    suwak.setAttribute('aria-label', 'Choose a number from 0 to 100');
    var okno = ekran(N);
    function rysuj() {
      var n = Number(suwak.value);
      var klocki = '';
      for (var i = 0; i < Math.floor(n / 10); i++) klocki += '<span class="dziesiatka"></span>';
      for (var j = 0; j < n % 10; j++) klocki += '<span class="jednosc"></span>';
      var wiek = n === 0 ? '' : 'I am ' + slownie(n) + ' ' + forma(n, 'year', 'years') + ' old.';
      okno.innerHTML = '<div class="scena">' + n + '</div><div class="wielkie-zdanie">' + slownie(n) + '</div>' +
        '<div class="klocki" aria-hidden="true">' + klocki + '</div>' + (wiek ? '<div class="dopisek">🎂 ' + wiek + '</div>' : '');
    }
    function krok(o) { suwak.value = Number(suwak.value) + o; rysuj(); }
    var rzad = N.el('div', 'wiersz sterowanie');
    var mniej = N.el('button', 'przycisk drugi', '− 1'), wiecej = N.el('button', 'przycisk drugi', '+ 1');
    mniej.type = wiecej.type = 'button';
    mniej.onclick = function () { krok(-1); };
    wiecej.onclick = function () { krok(1); };
    suwak.oninput = rysuj;
    rzad.appendChild(mniej);
    rzad.appendChild(suwak);
    rzad.appendChild(wiecej);
    d.appendChild(okno);
    d.appendChild(rzad);
    rysuj();
  };

  Z.zegar = function (N, def, d) {
    var GODZINY = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
    var godzina = 7, minuta = 30;
    var okno = ekran(N);
    /* “half past seven”, “a quarter to eight”, “seven o’clock” */
    function zdanieCzasu() {
      var g = GODZINY[godzina - 1], nast = GODZINY[godzina % 12];
      if (minuta === 0) return g + ' o’clock';
      if (minuta === 15) return 'a quarter past ' + g;
      if (minuta === 30) return 'half past ' + g;
      if (minuta === 45) return 'a quarter to ' + nast;
      return minuta < 30 ? slownie(minuta) + ' past ' + g : slownie(60 - minuta) + ' to ' + nast;
    }
    function cyfrowo() {
      if (minuta === 0) return GODZINY[godzina - 1] + ' o’clock';
      return GODZINY[godzina - 1] + ' ' + (minuta < 10 ? 'oh ' : '') + slownie(minuta);
    }
    function wskazowka(kat, dlugosc, grubosc, kolor) {
      var r = (kat - 90) * Math.PI / 180;
      return '<line x1="100" y1="100" x2="' + (100 + dlugosc * Math.cos(r)) + '" y2="' + (100 + dlugosc * Math.sin(r)) +
        '" stroke="' + kolor + '" stroke-width="' + grubosc + '" stroke-linecap="round"/>';
    }
    function rysuj() {
      var cyfry = '';
      for (var i = 1; i <= 12; i++) {
        var r = (i * 30 - 90) * Math.PI / 180;
        cyfry += '<text x="' + (100 + 76 * Math.cos(r)) + '" y="' + (106 + 76 * Math.sin(r)) + '" text-anchor="middle" fill="currentColor" font-size="17" font-weight="700">' + i + '</text>';
      }
      var czas = godzina + ':' + (minuta < 10 ? '0' : '') + minuta;
      okno.innerHTML = '<svg class="tarcza" viewBox="0 0 200 200" role="img" aria-label="The clock shows ' + czas + '">' +
        '<circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" stroke-width="5"/>' + cyfry +
        wskazowka(godzina * 30 + minuta / 2, 48, 8, 'var(--akcent)') + wskazowka(minuta * 6, 68, 4, 'var(--M)') +
        '<circle cx="100" cy="100" r="6" fill="currentColor"/></svg>' +
        '<div class="wielkie-zdanie">It’s ' + zdanieCzasu() + '.</div>' +
        '<div class="dopisek">' + czas + ' — “It’s ' + cyfrowo() + '.” · At what time? At ' + zdanieCzasu() + '.</div>';
    }
    function para(etykieta, zmiana) {
      var rzad = N.el('div', 'wiersz sterowanie');
      rzad.appendChild(N.el('strong', '', etykieta));
      [[-1, '−'], [1, '+']].forEach(function (k) {
        var p = N.el('button', 'przycisk drugi', k[1]);
        p.type = 'button';
        p.setAttribute('aria-label', etykieta + (k[0] > 0 ? ' more' : ' less'));
        p.onclick = function () { zmiana(k[0]); rysuj(); };
        rzad.appendChild(p);
      });
      return rzad;
    }
    d.appendChild(okno);
    d.appendChild(para('Hour', function (o) { godzina = (godzina - 1 + o + 12) % 12 + 1; }));
    d.appendChild(para('Minutes', function (o) { minuta = (minuta + o * 5 + 60) % 60; }));
    rysuj();
  };

  Z.pokoj = function (N, def, d) {
    /* [preposition, sentence, note, cat x, cat y, behind the table?, cat size] */
    var M = [
      ['on', 'The cat is on the table.', 'on = touching the top of something', 160, 78, false],
      ['under', 'The cat is under the table.', 'under = below something', 160, 188, false],
      ['in front of', 'The cat is in front of the table.', 'in front of = nearer to you than the table', 112, 236, false, 66],
      ['behind', 'The cat is behind the table.', 'behind = on the far side of something', 219, 176, true, 42],
      ['next to', 'The cat is next to the table.', 'next to = beside, at the side', 275, 188, false]
    ];
    var okno = ekran(N);
    function rysuj(i) {
      var m = M[i];
      var kot = '<text class="kot" x="' + m[3] + '" y="' + m[4] + '" font-size="' + (m[6] || 52) + '" text-anchor="middle"' + (m[5] ? ' opacity=".75"' : '') + '>🐈</text>';
      var stol = '<rect x="80" y="86" width="160" height="22" rx="5" fill="#b7791f"/><rect x="94" y="108" width="14" height="94" fill="#975a16"/><rect x="212" y="108" width="14" height="94" fill="#975a16"/>';
      okno.innerHTML = '<svg class="pokoj" viewBox="0 0 320 250" role="img" aria-label="' + m[1] + '">' +
        '<line x1="0" y1="204" x2="320" y2="204" stroke="currentColor" stroke-width="2" opacity=".35"/>' +
        (m[5] ? kot + stol : stol + kot) + '</svg><div class="wielkie-zdanie">' + m[1] + '</div><div class="dopisek">' + m[2] + '</div>';
    }
    d.appendChild(przyciski(N, M.map(function (m) { return ['🐈', m[0]]; }), rysuj, 0));
    d.appendChild(okno);
    rysuj(0);
  };

  Z.mapa = function (N, def, d, gwiazdka) {
    var ROZMIAR = 5;
    /* [picture, name, with article, column, row] */
    var B = [['🏫', 'school', 'the school', 0, 0], ['🏥', 'hospital', 'the hospital', 4, 0],
      ['💊', 'pharmacy', 'the pharmacy', 2, 1], ['🏦', 'bank', 'the bank', 0, 3],
      ['🏪', 'shop', 'the shop', 4, 3], ['🚉', 'station', 'the station', 3, 0]];
    var STRZALKI = ['⬆️', '➡️', '⬇️', '⬅️'], KROK = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    var x, y, kier, cel, koniec, komunikat;
    var okno = ekran(N);
    function nowy() {
      x = 2; y = ROZMIAR - 1; kier = 0; koniec = false;
      cel = B[Math.floor(Math.random() * B.length)];
      komunikat = 'You are at the bottom of the map, looking up.';
      rysuj();
    }
    function rysuj() {
      var pola = '';
      for (var r = 0; r < ROZMIAR; r++) for (var k = 0; k < ROZMIAR; k++) {
        var budynek = B.filter(function (b) { return b[3] === k && b[4] === r; })[0];
        var tu = x === k && y === r;
        pola += '<span class="pole-mapy' + (tu ? ' tu' : '') + '"' + (budynek ? ' title="' + budynek[1] + '"' : '') + '>' +
          (tu ? '<span class="piechur">🚶</span><span>' + STRZALKI[kier] + '</span>' : budynek ? budynek[0] + '<small>' + budynek[1] + '</small>' : '') + '</span>';
      }
      okno.innerHTML = '<div class="wielkie-zdanie">' + (koniec ? '🎉 Great! You are at ' + cel[2] + '.' : cel[0] + ' Walk to ' + cel[2] + '.') + '</div>' +
        '<div class="mapa">' + pola + '</div><div class="dopisek">' + N.e(komunikat) + '</div>';
    }
    function ruch(co) {
      if (koniec) return;
      if (co === 'lewo') { kier = (kier + 3) % 4; komunikat = 'You turn left.'; }
      else if (co === 'prawo') { kier = (kier + 1) % 4; komunikat = 'You turn right.'; }
      else {
        var nx = x + KROK[kier][0], ny = y + KROK[kier][1];
        if (nx < 0 || ny < 0 || nx >= ROZMIAR || ny >= ROZMIAR) komunikat = 'The town ends here. Turn!';
        else {
          x = nx; y = ny; komunikat = 'You go straight on.';
          if (x === cel[3] && y === cel[4]) { koniec = true; gwiazdka(); }
        }
      }
      rysuj();
    }
    var rzad = N.el('div', 'opcje sterowanie');
    [['lewo', '⬅️ turn left'], ['prosto', '⬆️ go straight'], ['prawo', 'turn right ➡️']].forEach(function (k) {
      var p = N.el('button', 'opcja duza-opcja', k[1]);
      p.type = 'button';
      p.onclick = function () { ruch(k[0]); };
      rzad.appendChild(p);
    });
    var znow = N.el('button', 'przycisk drugi', 'New goal');
    znow.type = 'button';
    znow.onclick = nowy;
    d.appendChild(okno);
    d.appendChild(rzad);
    d.appendChild(znow);
    nowy();
  };

  Z.koszyk = function (N, def, d, gwiazdka) {
    var wybrane = [];
    var okno = ekran(N);
    function lista(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
    var polki = N.el('div', 'opcje');
    def.towary.forEach(function (t, i) {
      var p = N.el('button', 'opcja towar', '<span aria-hidden="true">' + t[0] + '</span>$' + t[2]);
      p.type = 'button';
      p.setAttribute('aria-label', t[1] + ', price ' + t[2] + ' ' + forma(t[2], 'dollar', 'dollars'));
      p.setAttribute('aria-pressed', 'false');
      p.onclick = function () {
        var gdzie = wybrane.indexOf(i);
        if (gdzie < 0) wybrane.push(i); else wybrane.splice(gdzie, 1);
        p.classList.toggle('wybrana', gdzie < 0);
        p.setAttribute('aria-pressed', String(gdzie < 0));
        rysuj();
      };
      polki.appendChild(p);
    });
    function suma() { return wybrane.reduce(function (s, i) { return s + def.towary[i][2]; }, 0); }
    function rysuj(zaplacone) {
      if (!wybrane.length) { okno.innerHTML = napis(N, '🧺', 'The basket is empty.', 'Click an item to add it.'); return; }
      var s = suma();
      okno.innerHTML = napis(N, wybrane.map(function (i) { return def.towary[i][0]; }).join(' '),
        zaplacone ? 'Thank you, goodbye!' : 'I’d like ' + lista(wybrane.map(function (i) { return def.towary[i][1]; })) + ', please.',
        'Total: $' + s + ' — ' + slownie(s) + ' ' + forma(s, 'dollar', 'dollars') + '.');
    }
    var plac = N.el('button', 'przycisk', '💳 Pay');
    plac.type = 'button';
    plac.onclick = function () { if (wybrane.length) { rysuj(true); gwiazdka(); } };
    d.appendChild(polki);
    d.appendChild(okno);
    d.appendChild(plac);
    rysuj();
  };

  return { rodzaje: Z, slownie: slownie, forma: forma };
})();
