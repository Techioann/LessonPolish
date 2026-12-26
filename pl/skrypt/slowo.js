/* Okno słowa: część mowy, znaczenie, pełna odmiana, przykłady i słowa z tego samego tematu.
   Formy tworzy wspólna baza z Analizatora, a wyjątki są w dane/slowo.js. */
window.SLOWO = (function () {
  'use strict';
  var PRZ = ['M', 'D', 'C', 'B', 'N', 'Ms', 'W'];
  var OPIS = { M: ['Mianownik', 'kto? co?'], D: ['Dopełniacz', 'kogo? czego?'], C: ['Celownik', 'komu? czemu?'], B: ['Biernik', 'kogo? co?'], N: ['Narzędnik', 'z kim? z czym?'], Ms: ['Miejscownik', 'o kim? o czym?'], W: ['Wołacz', 'hej! o!'] };
  var OSOBY = ['ja', 'ty', 'on / ona / ono', 'my', 'wy', 'oni / one'];
  var BEDE = ['będę', 'będziesz', 'będzie', 'będziemy', 'będziecie', 'będą'];
  var RZAD = { B: 'biernikiem (kogo? co?)', D: 'dopełniaczem (kogo? czego?)', C: 'celownikiem (komu? czemu?)', N: 'narzędnikiem (kim? czym?)' };
  var dane = null, okno = null, wrocDo = null, wHistorii = false;

  function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function para(napis) { var o = {}; napis.split(' ').forEach(function (x) { var c = x.split(':'); o[c[0]] = c[1]; }); return o; }
  function przygotuj() {
    if (dane) return dane;
    var S = KURS.slowo;
    dane = { rozkaz: para(S.rozkaz), odslownik: para(S.odslownik), przym: {}, uzycie: {}, formy: {}, hasla: {} };
    S.przymiotniki.split('\n').forEach(function (w) { var c = w.split('|'); dane.przym[c[0]] = c; });
    S.uzycie.split('\n').forEach(function (w) { var c = w.split('|'); dane.uzycie[c[0]] = c; });
    dane.pary = {};
    KURS.slownik.forEach(function (h) { dane.hasla[h.haslo] = h; var p = /(?:ndk; dk|dk; ndk) ([^;]+)/.exec(h.formy || ''); if (p) dane.pary[bezSie(p[1])] = h.haslo; });
    return dane;
  }
  function bezSie(h) { return h.replace(/ (się|sobie)$/, ''); }
  function leksem(h) {
    var L = ANALIZATOR.baza().leksem, k = h.czesc === 'czasownik' ? bezSie(h.haslo) + ':v' : h.haslo.toLowerCase() + (h.czesc === 'przymiotnik' || /^(który|każdy)$/.test(h.haslo) ? ':a' : ':r');
    var o = Object.prototype.hasOwnProperty.call(L, k) ? L[k] : null;
    /* „łódź” (statek) to nie miasto Łódź: zwykłe słowo nie bierze odmiany od nazwy własnej */
    if (o && o.f && o.f.M && o.f.M[0] && h.haslo === h.haslo.toLowerCase() && o.f.M[0] !== o.f.M[0].toLowerCase()) return null;
    return o;
  }

  /* ---------- formy ---------- */
  function rzeczownik(h) {
    /* → {p: [7 form] albo null, m: [7 form] albo null} */
    var S = KURS.slowo, t = S.tabele[h.haslo];
    if (t) return { p: t[0] ? t[0].split(', ') : null, m: t[1] ? t[1].split(', ') : null };
    if (S.nieodmienne.indexOf(h.haslo) >= 0) { var x = PRZ.map(function () { return h.haslo; }); return { p: x, m: S.tylkoPojedyncza.indexOf(h.haslo) >= 0 ? null : x }; }
    var o = leksem(h) || nowyRzeczownik(h);
    if (o && o.gotowe) return o.gotowe;
    if (!o || !o.f) return null;
    function kol(mn) {
      return PRZ.map(function (p) {
        var f = o.f[p + (mn ? 'l' : '')] || [];
        if (p === 'B' && !mn && o.r === 'mr') f = f.slice(0, 1);
        if (S.wyjatki[h.haslo] && S.wyjatki[h.haslo][p + (mn ? 'l' : '')]) f = [S.wyjatki[h.haslo][p + (mn ? 'l' : '')]];
        return f.join(' / ');
      });
    }
    return { p: o.r === 'lm' ? null : kol(false), m: S.tylkoPojedyncza.indexOf(h.haslo) >= 0 ? null : kol(true), r: o.r };
  }
  /* słowa z dużego słownika: rodzaj i dopełniacz są w haśle, wyjątki w dane/odmiana-plus.js */
  function nowyRzeczownik(h) {
    var O = KURS.odmiana, A = ANALIZATOR.odmien, S = KURS.slowo;
    if (!h.bezOdmiany || !O) return null;
    var w = O.wyrazenia[h.haslo];
    if (w) return { gotowe: wyrazenie(h, w) };
    if (O.jakPrzymiotnik[h.haslo]) return { gotowe: jakPrzymiotnik(h, O.jakPrzymiotnik[h.haslo]) };
    var r = /^(m|ż|n|lm)(?=;|$)/.exec(h.formy || ''), d = /D\. ([^;]+)/.exec(h.formy || ''), lm = /lm ([^;]+)/.exec(h.formy || '');
    if (!r || !d && r[1] !== 'lm') return null;
    r = r[1];
    if (r === 'm') r = O.rodzaj[h.haslo] || (h.temat === 'Zwierzęta' ? 'mz' : lm ? 'mo' : 'mr');
    var wyj = O.wyjatki[h.haslo] || '', nowe = /(?:^|;)lm=([^;]+)/.exec(wyj);
    return { r: r, f: A.rzeczownik({ l: h.haslo, r: r, d: d ? d[1] : '', lm: nowe ? nowe[1] : lm ? lm[1] : '', w: wyj }) };
  }
  function jakPrzymiotnik(h, r) {
    var f = ANALIZATOR.odmien.przymiotnik(r === 'ż' ? h.haslo.replace(/a$/, /[kg]a$/.test(h.haslo) ? 'i' : 'y') : h.haslo);
    var p = PRZ.map(function (x) { return f[x + ' p ' + r]; }), m = PRZ.map(function (x) { return f[x + ' m ' + (r === 'mo' ? 'mo' : 'x')]; });
    if (/^(królowa|krawcowa)$/.test(h.haslo)) p[6] = h.haslo.replace(/a$/, 'o');
    return { p: p, m: m, r: r };
  }
  function wyrazenie(h, w) {
    /* „liść laurowy”: odmieniamy rzeczownik i przymiotnik; „pasta do zębów”: tylko rzeczownik */
    var A = ANALIZATOR.odmien, r = w[1], cz = h.haslo.split(' '), najpierw = /^(Wielka|sztuczna) /.test(h.haslo), hot = /przed=(\S+)/.exec(w[4]);
    var glowa = najpierw || hot ? cz[1] : cz[0], reszta = w[3] === '-' && !hot ? ' ' + cz.slice(1).join(' ') : '';
    var f = A.rzeczownik({ l: glowa, r: r, d: w[2], w: /=/.test(w[4]) && !hot ? w[4] : '' }), a = w[3] === '-' ? null : A.przymiotnik(w[3]);
    function kol(mn) {
      return PRZ.map(function (p) {
        var s = f[p + (mn ? 'l' : '')][0], q = a ? a[p + (mn ? ' m x' : ' p ' + r)] : '';
        if (/^(Wielka|Stany)/.test(h.haslo)) q = q.charAt(0).toUpperCase() + q.slice(1);
        if (p === 'B' && !mn && r === 'mr' && hot) s = f.D[0];
        return hot ? hot[1] + ' ' + s : a ? (najpierw ? q + ' ' + s : s + ' ' + q) : s + reszta;
      });
    }
    return { p: r === 'lm' ? null : kol(false), m: w[4] === 'poj' ? null : kol(true), r: r };
  }
  function nowyCzasownik(h) {
    var O = KURS.odmiana;
    if (!h.bezOdmiany || !O) return null;
    var linia = O.czasowniki[h.haslo];
    if (!linia) {
      var c = h.formy.split(';'), f = c[c.length - 1].replace(/ (się|sobie)(?=,|$)/g, '').trim().split(', '), ja = f[0], ty = f[1];
      if (!ty) ty = /am$/.test(ja) ? ja.replace(/m$/, 'sz') : /[uae]ję$/.test(ja) ? ja.replace(/ę$/, 'esz') : '';
      if (!ty || !/(am|ę)$/.test(ja)) return null;
      linia = [bezSie(h.haslo), ja, ty, /^dk/.test(h.formy) ? 'd' : 'n', ''].join('|');
    }
    return ANALIZATOR.odmien.czasownik(linia);
  }
  function czasownik(h) {
    var d = przygotuj(), o = leksem(h) || nowyCzasownik(h), inf = bezSie(h.haslo), sie = (/ (się|sobie)$/.exec(h.haslo) || [''])[0], z = {};
    if (!o || !o.prz) return null;
    function s(f) { return f + sie; }
    z.dk = o.dk; z.sie = sie; z.rzad = o.rzad;
    z.ter = o.ter.map(s); z.zenska = o.prz['p3ż'];
    var p = o.prz;
    z.prz = [[p.p1m, p['p1ż']], [p.p2m, p['p2ż']], [p.p3m, p['p3ż'], p.p3n], [p.m1m, p['m1ż']], [p.m2m, p['m2ż']], [p.m3m, p['m3ż']]].map(function (w) { return w.map(s); });
    if (!o.dk) z.przy = inf === 'być' ? BEDE.slice() : BEDE.map(function (b, i) { return b + sie + ' ' + (/^(móc|musieć|chcieć)$/.test(inf) ? '' : inf + ' / ') + (i < 3 ? p.p3m : p.m3m); });   /* „będę mógł”, nie „będę móc” */
    /* tryb przypuszczający */
    var mn = p.m3m, zn = p['p3ż'].slice(0, -1);
    z.przyp = [[p.p3m + 'bym', p['p3ż'] + 'bym'], [p.p3m + 'byś', p['p3ż'] + 'byś'], [p.p3m + 'by', p['p3ż'] + 'by', zn + 'oby'], [mn + 'byśmy', zn + 'ybyśmy'], [mn + 'byście', zn + 'ybyście'], [mn + 'by', zn + 'yby']].map(function (w) { return w.map(s); });
    /* tryb rozkazujący */
    var r = d.rozkaz[inf];
    if (!r) r = /am$/.test(o.ter[0]) || /awać$/.test(inf) ? inf.replace(/ć$/, 'j') : /uję$/.test(o.ter[0]) ? o.ter[0].replace(/ę$/, '') : '-';
    z.roz = r === '-' ? null : [['ty', r + sie], ['on / ona', 'niech' + sie + ' ' + (inf === 'być' ? 'będzie' : o.ter[2])], ['my', r + 'my' + sie], ['wy', r + 'cie' + sie], ['oni / one', 'niech' + sie + ' ' + (inf === 'być' ? 'będą' : o.ter[5])]];
    /* formy bez osoby */
    z.inne = [['bezokolicznik', h.haslo]];
    if (o.dk) z.inne.push(['co zrobiwszy? (imiesłów, książkowe)', p.p3m.replace(/([aeiouyąęó])ł$/, '$1wszy').replace(/ł$/, 'łszy') + sie]);
    else {
      var im = inf === 'być' ? 'będąc' : o.ter[5] + 'c';
      z.inne.push(['co robiąc? (imiesłów przysłówkowy)', im + sie]);
      z.inne.push(['jaki? co robiący? (imiesłów przymiotnikowy)', im + 'y' + sie]);
    }
    var od = d.odslownik[inf] || (/ać$/.test(inf) ? inf.slice(0, -1) + 'nie' : '-');
    if (od !== '-') z.inne.push(['rzeczownik od czasownika', od + sie]);
    return z;
  }
  function przymiotnik(h) {
    var o = leksem(h), f = o ? o.f : (h.bezOdmiany && KURS.odmiana ? ANALIZATOR.odmien.przymiotnik(h.haslo) : null), n = h.haslo;
    if (!f) return null;
    return PRZ.map(function (p) {
      var m = p === 'B' ? f['B p mr'] + ' / ' + f['B p mo'] : f[p + ' p mo'];
      return [p, m, f[p + ' p ż'], f[p + ' p n'], f[p + ' m mo'], f[p + ' m x']].map(function (x) { return x || n; });
    });
  }

  /* formy słów z dużego słownika: „żyrafie” → żyrafa (Analizator ich nie zna) */
  var nowe = null;
  function noweFormy() {
    if (nowe) return nowe;
    nowe = {};
    KURS.slownik.forEach(function (h) {
      if (!h.bezOdmiany) return;
      var html = odmianaHtml(h), O = KURS.odmiana, wszystkie = [], x;
      function dopisz(t) { if (typeof t === 'string') wszystkie.push(t); else if (t && typeof t === 'object') Object.keys(t).forEach(function (k) { dopisz(t[k]); }); }
      if (html.indexOf('<table') < 0) return;
      if (h.czesc === 'czasownik') { x = czasownik(h); dopisz([h.haslo, x.ter, x.prz, x.przyp, x.roz ? [x.roz[0][1], x.roz[2][1], x.roz[3][1]] : '']); }
      else if (O.kolumny[h.haslo]) dopisz(O.kolumny[h.haslo].map(function (k) { return k[1]; }));
      else if (h.czesc === 'przymiotnik' || O.jakPrzymiotnikCale.indexOf(h.haslo) >= 0) dopisz(przymiotnik(h).map(function (w) { return w.slice(1); }));
      else { x = rzeczownik(h); dopisz([x.p, x.m]); }
      wszystkie.forEach(function (t) { t.split(/, | \/ /).forEach(function (f) {
        f = bezSie(f).toLowerCase();
        if (f === '—' || !f) return;
        if (!Object.prototype.hasOwnProperty.call(nowe, f)) nowe[f] = [];
        if (nowe[f].indexOf(h.haslo) < 0) nowe[f].push(h.haslo);
      }); });
    });
    return nowe;
  }

  /* z jakich haseł może pochodzić ta forma: „kotu” → kot */
  function hasla(forma) {
    var d = przygotuj(), f = String(forma).toLowerCase().trim(), wynik = [], B = ANALIZATOR.baza();
    if (!f) return wynik;
    function dodaj(x) { if (Object.prototype.hasOwnProperty.call(d.hasla, x) && wynik.indexOf(x) < 0) wynik.push(x); }
    dodaj(f);
    (Object.prototype.hasOwnProperty.call(B.formy, f) ? B.formy[f] : []).forEach(function (a) {
      var l = B.leksem[a.l]; if (!l) return;
      var cz = { N: 'rzeczownik', A: 'przymiotnik', V: 'czasownik', I: 'czasownik' }[a.c];
      [l.l, l.l + ' się'].forEach(function (x) { if (Object.prototype.hasOwnProperty.call(d.hasla, x) && (d.hasla[x].czesc === cz || d.hasla[x].czesc === 'zaimek')) dodaj(x); });
      /* „poszłam” → pójść → para: iść */
      if ((a.c === 'V' || a.c === 'I') && Object.prototype.hasOwnProperty.call(d.pary, l.l)) dodaj(d.pary[l.l]);
    });
    if (Object.prototype.hasOwnProperty.call(noweFormy(), f)) nowe[f].forEach(dodaj);
    /* „lepszy”, „najlepszy” → dobry */
    Object.keys(d.przym).forEach(function (k) { var w = d.przym[k][1]; if (w.length > 1 && (f === w || f === 'naj' + w)) dodaj(k); });
    Object.keys(KURS.slowo.tabele).forEach(function (k) { if (KURS.slowo.tabele[k].join(', ').split(/, | \/ /).indexOf(f) >= 0) dodaj(k); });
    return wynik;
  }

  /* ---------- rysowanie ---------- */
  function koncowka(forma, haslo) {
    return forma.split(' / ').map(function (c) {
      var i = 0; while (i < c.length && i < haslo.length && c.charAt(i) === haslo.charAt(i)) i++;
      return i ? '<span class="pien">' + e(c.slice(0, i)) + '</span><b class="kon">' + e(c.slice(i)) + '</b>' : '<b class="kon">' + e(c) + '</b>';
    }).join(' <span class="lub">/</span> ');
  }
  function sekcja(tytul, tresc) { return '<section><h3>' + tytul + '</h3>' + tresc + '</section>'; }
  function tabela(naglowki, wiersze) {
    return '<div class="przewijanie"><table class="slowo-tabela"><thead><tr>' + naglowki.map(function (n) { return '<th scope="col">' + n + '</th>'; }).join('') + '</tr></thead><tbody>' + wiersze.join('') + '</tbody></table></div>';
  }
  function nazwaPrz(p) { return '<th scope="row" style="--k:var(--' + p + ')"><strong>' + OPIS[p][0] + '</strong><small>' + OPIS[p][1] + '</small></th>'; }

  var RODZAJ = { mo: 'męski (osoba)', mz: 'męski (zwierzę)', mr: 'męski (rzecz)', 'ż': 'żeński', n: 'nijaki', m: 'męski' };
  function widokRzeczownika(h) {
    var f = rzeczownik(h), html = '', baza = h.haslo;
    if (!f) return '';
    var zaimek = h.czesc === 'zaimek';
    if (!zaimek) {
      var r = f.r && f.r !== 'lm' ? f.r : (/^(m|ż|n)\b|^(m|ż|n);/.exec(h.formy) || [''])[0].replace(';', '');
      if (/^ż/.test(h.formy)) r = 'ż';
      html += '<p class="slowo-cechy">' + (f.p ? '<span class="odznaka">rodzaj ' + RODZAJ[r] + '</span>' : '<span class="odznaka">' + (KURS.slowo.jedna[baza] ? 'zwykle liczba mnoga' : 'tylko liczba mnoga') + '</span>' + (KURS.slowo.jedna[baza] ? ' <span class="odznaka">liczba pojedyncza: ' + e(KURS.slowo.jedna[baza]) + '</span>' : '')) + (f.p && !f.m ? ' <span class="odznaka">zwykle tylko liczba pojedyncza</span>' : '') + (KURS.slowo.nieodmienne.indexOf(baza) >= 0 ? ' <span class="odznaka">nieodmienny: zawsze ta sama forma</span>' : '') + '</p>';
    }
    var nag = ['Przypadek'].concat(f.p ? ['Liczba pojedyncza'] : [], f.m ? ['Liczba mnoga'] : []);
    html += sekcja('🧮 Odmiana przez 7 przypadków', tabela(nag, PRZ.map(function (p, i) {
      return '<tr>' + nazwaPrz(p) + (f.p ? '<td>' + koncowka(f.p[i], f.p[0]) + '</td>' : '') + (f.m ? '<td>' + koncowka(f.m[i], f.p ? f.p[0] : f.m[0]) + '</td>' : '') + '</tr>';
    })));
    if (zaimek) return html;
    var k = f.p || f.m, a = function (i) { return k[i].split(' / ')[0]; }, mnoga = !f.p;
    var zd = [['M', mnoga ? 'To są ' : 'To jest ', a(0), '.'], ['D', 'Nie ma ', a(1), '.'], ['C', 'Przyglądam się ', a(2), '.'], ['B', 'Mam na myśli ', a(3), '.'], ['N', 'Interesuję się ', a(4), '.'], ['Ms', 'Myślę o ', a(5), '.']];
    if (/^mnie/.test(a(5))) zd[5][1] = 'Myślę o ';
    html += sekcja('💬 Przypadki w zdaniach', '<ul class="slowo-zdania">' + zd.map(function (z) { return '<li style="--k:var(--' + z[0] + ')"><span class="odznaka">' + z[0] + '</span> ' + e(z[1]) + '<mark>' + e(z[2]) + '</mark>' + z[3] + '</li>'; }).join('') + '</ul><p><small>Wołacz służy do wołania osób i zwierząt. Wołacz rzeczy spotykamy głównie w poezji.</small></p>');
    return html;
  }
  function widokPrzymiotnika(h) {
    var f = przymiotnik(h), d = przygotuj().przym[h.haslo], html = '';
    if (!f) return '';
    if (d) {
      var st = d[1] === '-' ? '<p>Tego przymiotnika zwykle nie stopniujemy.</p>' : '<div class="slowo-stopnie">' + (d[1] === 'b' ? [h.haslo, 'bardziej ' + h.haslo, 'najbardziej ' + h.haslo] : [h.haslo, d[1], 'naj' + d[1]]).map(function (x, i) { return '<div><small>' + ['równy', 'wyższy', 'najwyższy'][i] + '</small><strong>' + e(x) + '</strong></div>'; }).join('<span aria-hidden="true">→</span>') + '</div>';
      html += sekcja('📈 Stopniowanie', st);
    }
    html += sekcja('🧮 Odmiana: liczba pojedyncza', tabela(['Przypadek', 'męski', 'żeński', 'nijaki'], f.map(function (w) { return '<tr>' + nazwaPrz(w[0]) + [1, 2, 3].map(function (i) { return '<td>' + koncowka(w[i], h.haslo) + '</td>'; }).join('') + '</tr>'; })) +
      '<p><small>Biernik męski ma dwie formy: „' + e(f[3][1].split(' / ')[0]) + '” dla rzeczy, „' + e(f[3][1].split(' / ')[1]) + '” dla osób i zwierząt.</small></p>');
    if (h.haslo !== 'każdy') html += sekcja('🧮 Odmiana: liczba mnoga', tabela(['Przypadek', 'grupa z mężczyzną', 'inne grupy i rzeczy'], f.map(function (w) { return '<tr>' + nazwaPrz(w[0]) + [4, 5].map(function (i) { return '<td>' + koncowka(w[i], h.haslo) + '</td>'; }).join('') + '</tr>'; })));
    if (d && (d[2] !== '-' || d[3] !== '-')) html += sekcja('🔗 Słowa obok', '<ul>' + (d[2] !== '-' ? '<li>Przysłówek (jak?): <strong>' + e(d[2]) + '</strong></li>' : '') + (d[3] !== '-' ? '<li>Przeciwieństwo: <strong>' + e(d[3]) + '</strong></li>' : '') + '</ul>');
    return html;
  }
  function widokCzasownika(h) {
    var z = czasownik(h), html = '';
    if (!z) return '';
    var druga = /(?:^|; )(?:ndk; dk|dk; ndk) ([^;]+)/.exec(h.formy || ''), rz = Object.prototype.hasOwnProperty.call(KURS.slowo.laczy, h.haslo) ? KURS.slowo.laczy[h.haslo] : RZAD[z.rzad];
    html += '<p class="slowo-cechy"><span class="odznaka">' + (z.dk ? 'dokonany: co zrobić?' : 'niedokonany: co robić?') + '</span>' + (druga ? ' <span class="odznaka">para: ' + e(druga[1]) + ' (' + (z.dk ? 'niedokonany' : 'dokonany') + ')</span>' : '') + '</p>';
    if (rz) html += '<p>🔗 Z czym się łączy? Najczęściej z: <strong>' + e(rz) + '</strong></p>';
    if (KURS.slowo.trzecia[h.haslo]) html += '<div class="wskazowka">' + e(KURS.slowo.trzecia[h.haslo]) + '</div>';
    var tylko = KURS.odmiana ? KURS.odmiana.tylko3[h.haslo] : 0;
    if (tylko) html += '<div class="wskazowka">Tego czasownika używamy tylko w 3. osobie' + (tylko === 1 ? ' liczby pojedynczej' : '') + ': „' + e(z.ter[2]) + '”' + (tylko === 2 ? ', „' + e(z.ter[5]) + '”' : '') + '.</div>';
    function osoby(kolumny, wiersz) { return tabela(kolumny, OSOBY.map(function (o, i) { return tylko && i !== 2 && !(tylko === 2 && i === 5) ? '' : '<tr><th scope="row">' + o + '</th>' + wiersz(i) + '</tr>'; })); }
    function dwa(t) {
      return osoby(['Osoba', 'męski / grupa z mężczyzną', 'żeński / inne grupy'], function (i) { return '<td>' + e(t[i][0]) + '</td><td>' + e(t[i][1]) + (t[i][2] ? '<br><small>nijaki:</small> ' + e(t[i][2]) : '') + '</td>'; });
    }
    html += sekcja(z.dk ? '⏩ Czas przyszły' : '⏱️ Czas teraźniejszy', osoby(['Osoba', 'Forma'], function (i) { return '<td>' + e(z.ter[i]) + '</td>'; }) + (z.dk ? '<p><small>Czasownik dokonany nie ma czasu teraźniejszego.</small></p>' : ''));
    html += sekcja('⏪ Czas przeszły', dwa(z.prz));
    if (z.przy) html += sekcja('⏩ Czas przyszły', osoby(['Osoba', 'Forma'], function (i) { return '<td>' + e(z.przy[i]) + '</td>'; }) + (h.haslo === 'być' || tylko ? '' : '<p><small>' + (/^(móc|musieć|chcieć)$/.test(h.haslo) ? 'Forma w tabeli jest męska.' : 'Druga forma w tabeli jest męska.') + ' Kobieta mówi: „będę' + z.sie + ' ' + e(z.zenska) + '”.</small></p>'));
    html += sekcja('📢 Tryb rozkazujący', z.roz ? tabela(['Osoba', 'Forma'], z.roz.map(function (w) { return '<tr><th scope="row">' + w[0] + '</th><td>' + e(w[1]) + '</td></tr>'; })) : '<p>Tego czasownika rzadko używamy w trybie rozkazującym.</p>');
    html += sekcja('💭 Tryb przypuszczający', dwa(z.przyp));
    html += sekcja('🧱 Inne formy', '<ul>' + z.inne.map(function (w) { return '<li>' + e(w[0]) + ': <strong>' + e(w[1]) + '</strong></li>'; }).join('') + '</ul>');
    return html;
  }
  function widokUzycia(h) {
    var u = przygotuj().uzycie[h.haslo], html = '';
    if (!u) return '';
    if (!/^(zaimek)$/.test(h.czesc)) html += '<div class="wskazowka">🔒 To słowo jest <strong>nieodmienne</strong>. Nie ma przypadków, liczby ani rodzaju: zawsze piszemy „' + e(h.haslo) + '”.' + (h.haslo === 'gdyby' ? ' Dodajemy tylko końcówkę osoby.' : /^(często|rzadko)$/.test(h.haslo) ? ' Można je tylko stopniować.' : '') + '</div>';
    html += sekcja('✍️ Jak używać?', '<p>' + e(u[2]) + '</p><p><em>„' + e(u[3]) + '”</em></p>');
    if (u[1] !== '-') html += sekcja('🔗 Słowa o podobnym znaczeniu', '<p class="slowo-chipy">' + u[1].split(', ').map(chip).join(' ') + '</p>');
    return html;
  }
  function chip(x) { return Object.prototype.hasOwnProperty.call(przygotuj().hasla, x) ? '<button type="button" class="opcja" data-slowo="' + e(x) + '">' + e(x) + '</button>' : '<span class="odznaka">' + e(x) + '</span>'; }
  /* liczebniki i zaimki: tabela z kilkoma kolumnami */
  function widokKolumn(h, k) {
    return sekcja('🧮 Odmiana przez 7 przypadków', tabela(['Przypadek'].concat(k.map(function (x) { return x[0]; })), PRZ.map(function (p, i) {
      return '<tr>' + nazwaPrz(p) + k.map(function (x) { var f = x[1].split(', '); return '<td>' + koncowka(f[i], f[0].split(' / ')[0]) + '</td>'; }).join('') + '</tr>';
    })) + (h.czesc === 'liczebnik' && k.length === 2 && k[0][0].indexOf('grupa') === 0 ? '<p><small>„Grupa z mężczyzną” to osoby, wśród których jest mężczyzna, na przykład: studenci, rodzice.</small></p>' : ''));
  }
  function odmianaHtml(h) {
    var O = h.bezOdmiany && KURS.odmiana;
    if (O) {
      if (Object.prototype.hasOwnProperty.call(O.kolumny, h.haslo)) return widokKolumn(h, O.kolumny[h.haslo]);
      if (O.jakPrzymiotnikCale.indexOf(h.haslo) >= 0) return widokPrzymiotnika(h);
      if (Object.prototype.hasOwnProperty.call(O.uwagi, h.haslo)) return '<div class="wskazowka">🔒 ' + e(O.uwagi[h.haslo]) + '</div>';
    }
    if (h.czesc === 'czasownik') return widokCzasownika(h);
    if (h.czesc === 'przymiotnik') return widokPrzymiotnika(h);
    if (h.czesc === 'rzeczownik' || h.czesc === 'wyrażenie') return widokRzeczownika(h);
    if (h.czesc === 'zaimek') return (/^(który|każdy)$/.test(h.haslo) ? widokPrzymiotnika(h) : widokRzeczownika(h)) + widokUzycia(h);
    return widokUzycia(h);
  }

  /* formy zapisane przy haśle: pokazujemy je, gdy nie ma tabeli odmiany (większość słów z dużego słownika) */
  function widokForm(h) {
    if (!h.formy) return '';
    var RODZ = { m: 'rodzaj męski', 'ż': 'rodzaj żeński', n: 'rodzaj nijaki', lm: 'tylko liczba mnoga' }, linie = [];
    var czesci = h.formy.split(';').map(function (x) { return x.trim(); });
    function w(opis, forma) { linie.push('<li>' + opis + (forma ? ': <strong>' + e(forma) + '</strong>' : '') + '</li>'); }
    czesci.forEach(function (x) {
      var m;
      if (Object.prototype.hasOwnProperty.call(RODZ, x)) w(RODZ[x]);
      else if (x === 'ndk') w('czasownik niedokonany (co robić?)');
      else if (x === 'dk') w('czasownik dokonany (co zrobić?)');
      else if ((m = /^(ndk|dk) (.+)$/.exec(x))) w('para ' + (m[1] === 'dk' ? 'dokonana' : 'niedokonana'), m[2]);
      else if ((m = /^D\. (.+?)(?:, C\. (.+))?$/.exec(x))) { w('dopełniacz (kogo? czego?)', m[1]); if (m[2]) w('celownik (komu? czemu?)', m[2]); }
      else if ((m = /^lm (.+)$/.exec(x))) w('liczba mnoga', m[1]);
      else if (/^z \S+em\b/.test(x)) w('łączy się ' + e(x));
      else if (h.czesc === 'czasownik') w(czesci[0] === 'dk' ? 'czas przyszły' : 'czas teraźniejszy', x);
      else if (h.czesc === 'przymiotnik') { var p = x.split(', '); w('rodzaj żeński', p[0]); if (p[1]) w('rodzaj nijaki', p[1]); }
      else w('inne formy', x);
    });
    return sekcja('🧾 Formy', '<ul>' + linie.join('') + '</ul>');
  }
  function odmianaLubFormy(h) {
    var html = odmianaHtml(h);
    return html.indexOf('<table') >= 0 ? html : widokForm(h) + html;
  }
  function maTabele(haslo) {
    var h = przygotuj().hasla[haslo];
    return !!h && odmianaHtml(h).indexOf('<table') >= 0;
  }

  function rysuj(haslo) {
    var h = przygotuj().hasla[haslo], temat = KURS.slownik.filter(function (x) { return x.temat === h.temat; }), i = temat.indexOf(h), obok = [];
    for (var n = 1; n <= 6 && n < temat.length; n++) obok.push(temat[(i + n) % temat.length].haslo);
    okno.setAttribute('aria-label', 'Słowo: ' + haslo);
    okno.innerHTML = '<div class="slowo-gora"><span class="ikona" aria-hidden="true">' + h.obrazek + '</span><h2 tabindex="-1">' + e(haslo) + '</h2><button type="button" class="slowo-zamknij" aria-label="Zamknij okno">✕</button></div>' +
      '<div class="slowo-tresc"><p class="slowo-cechy"><span class="odznaka slowo-czesc">' + e(h.czesc) + '</span> <span class="odznaka">poziom ' + h.poziom + '</span> <span class="odznaka">' + e(h.temat) + '</span></p>' +
      sekcja('📖 Znaczenie', '<p class="slowo-znaczenie">' + e(h.definicja) + '</p><p><em>„' + e(h.przyklad) + '”</em></p>') +
      odmianaLubFormy(h) +
      sekcja('🧩 Część mowy: ' + e(h.czesc),'<p>' + e(KURS.slowo.czesci[h.czesc] || '') + '</p>') +
      sekcja('📚 Inne słowa z tego tematu', '<p class="slowo-chipy">' + obok.map(chip).join(' ') + '</p>') +
      '<p><a href="https://sjp.pwn.pl/szukaj/' + encodeURIComponent(haslo) + '.html" target="_blank" rel="noopener noreferrer">🔎 Sprawdź „' + e(haslo) + '” także w Słowniku języka polskiego PWN ↗</a><br><small>To inna strona. Otworzy się w nowej karcie.</small></p></div>';
    okno.scrollTop = 0;
    okno.querySelector('.slowo-zamknij').onclick = zamknij;
    Array.prototype.forEach.call(okno.querySelectorAll('[data-slowo]'), function (b) { b.onclick = function () { rysuj(b.getAttribute('data-slowo')); }; });
    okno.querySelector('h2').focus();
  }
  function klawisz(zd) {
    if (zd.key === 'Escape') { zd.preventDefault(); zamknij(); }
    if (zd.key !== 'Tab') return;
    var f = okno.querySelectorAll('button, a[href]'), a = f[0], b = f[f.length - 1], x = document.activeElement;
    if (zd.shiftKey && (x === a || x.tagName === 'H2')) { zd.preventDefault(); b.focus(); }
    else if (!zd.shiftKey && x === b) { zd.preventDefault(); a.focus(); }
  }
  function schowaj() {
    if (!okno) return;
    document.removeEventListener('keydown', klawisz);
    okno.parentNode.parentNode.removeChild(okno.parentNode);
    okno = null; wHistorii = false;
    document.documentElement.classList.remove('okno-otwarte');
    if (wrocDo && document.contains(wrocDo)) wrocDo.focus({ preventScroll: true });
    wrocDo = null;
  }
  /* przycisk „wstecz” w telefonie zamyka okno, a nie stronę */
  function zamknij() { if (wHistorii) history.back(); else schowaj(); }
  window.addEventListener('popstate', schowaj);
  window.addEventListener('hashchange', schowaj);

  function otworz(haslo) {
    if (!Object.prototype.hasOwnProperty.call(przygotuj().hasla, haslo)) return;
    if (!okno) {
      wrocDo = document.activeElement;
      var tlo = document.createElement('div');
      tlo.className = 'slowo-tlo';
      okno = document.createElement('div');
      okno.className = 'slowo-okno';
      okno.setAttribute('role', 'dialog');
      okno.setAttribute('aria-modal', 'true');
      tlo.appendChild(okno);
      tlo.onclick = function (zd) { if (zd.target === tlo) zamknij(); };
      document.body.appendChild(tlo);
      document.documentElement.classList.add('okno-otwarte');
      document.addEventListener('keydown', klawisz);
      try { history.pushState({ slowo: 1 }, '', location.href); wHistorii = true; } catch (blad) { wHistorii = false; }
    }
    rysuj(haslo);
  }

  return { otworz: otworz, hasla: hasla, maTabele: maTabele, _test:{ rzeczownik: rzeczownik, czasownik: czasownik, przymiotnik: przymiotnik, html: odmianaHtml } };
})();
