/* Analizator tekstu: szuka błędów gramatyki i odmiany, tłumaczy je i prowadzi do lekcji.
   Zasada: zgłaszamy błąd tylko wtedy, gdy znamy wszystkie słowa i ŻADNA ich forma nie pasuje do zdania.
   Nieznane słowo = cisza. Tekst nie opuszcza przeglądarki. */
window.ANALIZATOR = (function () {
  'use strict';

  var LITERY = 'a-ząćęłńóśźżA-ZĄĆĘŁŃÓŚŹŻ';
  var PRZ = ['M', 'D', 'C', 'B', 'N', 'Ms', 'W'];
  var NAZWY = { M: 'mianownik (kto? co?)', D: 'dopełniacz (kogo? czego?)', C: 'celownik (komu? czemu?)', B: 'biernik (kogo? co?)', N: 'narzędnik (z kim? z czym?)', Ms: 'miejscownik (o kim? o czym?)', W: 'wołacz' };
  var LEKCJA_PRZ = { M: 'rodzaj', D: 'dopelniacz', C: 'celownik', B: 'biernik', N: 'narzednik', Ms: 'miejscownik' };
  var pary = {}, stale = {}, rdzenie = {}, wgDlugosci = {}, A, formy, leksem, wlasne, dokonane, bezZnakow, znane;

  function jest(tab, x) { return tab.indexOf(x) >= 0; }
  function zbior(napis) { return napis.split(' '); }
  function konczy(s, k) { return s.slice(-k.length) === k; }
  function dodaj(f, a) {
    if (!f || f === 'x') return;
    var k = f.toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(formy, k)) formy[k] = [];
    formy[k].push(a);
  }
  function anal(f) { return Object.prototype.hasOwnProperty.call(formy, f) ? formy[f] : []; }

  /* ---------- odmiana rzeczownika ---------- */
  var MIEKKO = [['st', 'ście'], ['zd', 'ździe'], ['sł', 'śle'], ['sn', 'śnie'], ['ch', 'sze'], ['k', 'ce'], ['g', 'dze'], ['r', 'rze'], ['ł', 'le'], ['t', 'cie'], ['d', 'dzie'], ['s', 'sie'], ['z', 'zie'], ['n', 'nie'], ['m', 'mie'], ['b', 'bie'], ['p', 'pie'], ['w', 'wie'], ['f', 'fie']];
  function zmiekcz(t) {
    for (var i = 0; i < MIEKKO.length; i++) if (konczy(t, MIEKKO[i][0])) return t.slice(0, -MIEKKO[i][0].length) + MIEKKO[i][1];
    return t + 'ie';
  }
  function miekki(t) { return /(i|j|l|c|cz|sz|rz|ż|dz)$/.test(t); }
  function zero(t) {
    /* dopełniacz liczby mnogiej bez końcówki: książk- → książek, mieszkani- → mieszkań */
    var m = { 'ni': 'ń', 'ci': 'ć', 'si': 'ś', 'zi': 'ź', 'dzi': 'dź' };
    if (konczy(t, 'dzi')) return t.slice(0, -3) + 'dź';
    if (/(n|c|s|z)i$/.test(t)) return t.slice(0, -2) + m[t.slice(-2)];
    if (konczy(t, 'i')) return t.slice(0, -1);
    if (/isk$/.test(t)) return t;
    if (/[^aeiouyąęó]k$/.test(t)) return (konczy(t, 'ńk') ? t.slice(0, -2) + 'nek' : t.slice(0, -1) + 'ek');
    return t;
  }
  function odmien(h) {
    /* h: {l, r, d, lm, w} → {M:[..], D:[..], ..., Ml:[..], ...} */
    var l = h.l, r = h.r, d = h.d, f = {}, t, m, pl, tp;
    function u(k, v) { f[k] = [].concat(v); }
    if (r === 'lm') {
      t = l.replace(/[yiea]$/, '');
      if (konczy(l, 'ie')) t = l.slice(0, -1);
      if (/[kg]i$/.test(l)) t = l.slice(0, -1);
      if (/i$/.test(l) && !/[kg]i$/.test(l)) t = l;
      u('Ml', l); u('Dl', d); u('Cl', t + 'om'); u('Bl', l === 'rodzice' ? d : l); u('Nl', t + 'ami'); u('Msl', t + 'ach'); u('Wl', l);
    } else {
      u('M', l); u('D', d);
      var zA = /a$/.test(l) && r !== 'n';
      if (r === 'ż' && !zA) {                                  /* noc, miłość, sól */
        t = d.slice(0, -1); tp = /i$/.test(d) && !/li$/.test(d) ? d : t;
        u('C', d); u('B', l); u('N', tp + 'ą'); u('Ms', d); u('W', d);
        pl = h.lm || (konczy(l, 'ść') ? d : tp + 'e');
        u('Ml', pl); u('Dl', d); u('Cl', tp + 'om'); u('Bl', pl); u('Nl', tp + 'ami'); u('Msl', tp + 'ach'); u('Wl', pl);
      } else if (zA) {                                         /* kobieta, kuchnia, kolega */
        t = l.slice(0, -1);
        m = miekki(t);
        u('C', m ? d : zmiekcz(t)); u('B', t + 'ę'); u('N', t + 'ą'); u('Ms', f.C); u('W', t + 'o');
        pl = h.lm || (m ? t + 'e' : (/[kg]$/.test(t) ? t + 'i' : t + 'y'));
        u('Ml', pl); u('Cl', t + 'om'); u('Nl', t + 'ami'); u('Msl', t + 'ach'); u('Wl', pl);
        if (r !== 'ż') u('Dl', t + 'ów');
        else if (/(j|[^aeouyąęó]i|gi|fi)$/.test(t) && /i$/.test(d) && !/(ci|zi|si|bi)$/.test(t)) u('Dl', d);
        else u('Dl', zero(t));
        u('Bl', r === 'mo' ? f.Dl : pl);
      } else if (r === 'n') {
        if (konczy(l, 'um')) { t = l.slice(0, -2); ['C', 'B', 'N', 'Ms', 'W'].forEach(function (p) { u(p, l); }); u('D', l); }
        else {
          t = d.slice(0, -1);
          u('C', t + 'u'); u('B', l); u('N', (/[kg]$/.test(t) ? t + 'i' : t) + 'em'); u('W', l);
          u('Ms', miekki(t) || /(k|g|ch)$/.test(t) ? t + 'u' : zmiekcz(t));
        }
        pl = h.lm || t + 'a';
        tp = pl.replace(/[aie]$/, '');
        u('Ml', pl); u('Dl', konczy(l, 'um') ? tp + 'ów' : zero(tp)); u('Cl', tp + 'om'); u('Bl', pl); u('Nl', tp + 'ami'); u('Msl', tp + 'ach'); u('Wl', pl);
      } else {                                                 /* męskie */
        t = d.slice(0, -1); m = miekki(t);
        u('C', t + 'owi');
        u('B', r === 'mr' ? (/a$/.test(d) ? [l, d] : [l]) : d);
        u('N', (/[kg]$/.test(t) ? t + 'i' : t) + 'em');
        u('Ms', m || /(k|g|ch)$/.test(t) ? t + 'u' : zmiekcz(t)); u('W', f.Ms);
        pl = h.lm || (m ? t + 'e' : (/[kg]$/.test(t) ? t + 'i' : t + 'y'));
        u('Ml', pl);
        if (/(j|c)$/.test(t) && !konczy(t, 'cz')) u('Dl', t + 'ów');
        else if (/i$/.test(t)) u('Dl', t);
        else if (konczy(t, 'l')) u('Dl', t + 'i');
        else if (m) u('Dl', t + 'y');
        else u('Dl', t + 'ów');
        u('Bl', r === 'mo' ? f.Dl : pl); u('Cl', t + 'om'); u('Nl', t + 'ami'); u('Msl', t + 'ach'); u('Wl', pl);
      }
    }
    (h.w || '').split(';').forEach(function (x) {
      var p = x.split('=');
      if (p.length < 2 || p[0] === 'c' || p[0] === 'lm' || p[0] === 'Wx') return;
      f[p[0]] = p[1].split(',');
      if (p[0] === 'Dl' && r === 'mo') f.Bl = f.Dl;
      if (p[0] === 'Ms' && /^m/.test(r) && !/W=/.test(h.w)) f.W = f.Ms;
    });
    return f;
  }
  function dodajRzeczownik(l, r, d, lm, cechy, w) {
    var m = /(?:^|;)lm=([^;]+)/.exec(w || ''), c = /(?:^|;)c=([^;]+)/.exec(w || '');
    var o = { l: l, r: r, d: d, lm: (m && m[1]) || lm, w: w, cechy: (cechy || '') + (c ? c[1] : '') };
    o.f = odmien(o);
    var klucz = l.toLowerCase() + ':r';
    if (leksem[klucz]) return;
    leksem[klucz] = o;
    Object.keys(o.f).forEach(function (k) {
      var mn = konczy(k, 'l'), p = mn ? k.slice(0, -1) : k;
      o.f[k].forEach(function (f) {
        dodaj(f, { c: 'N', p: p, n: mn ? 'm' : 'p', r: r, l: klucz });
        if (/[gi]/.test(o.cechy) && f !== 'x') wlasne[f.toLowerCase()] = f;
      });
    });
  }

  /* ---------- odmiana przymiotnika ---------- */
  /* rodzaj w etykiecie: mo, mz, mr, ż, n (liczba p) albo mo, x (liczba m; x = niemęskoosobowy) */
  function mosobowa(l) {
    if (A.meskoosobowe[l]) return A.meskoosobowe[l];
    var t = l.replace(/[yi]$/, '');
    if (/i$/.test(l) && !/[kg]i$/.test(l)) return l;
    if (konczy(t, 'sł')) return t.slice(0, -2) + 'śli';
    var z = [['ch', 'si'], ['sz', 'si'], ['ż', 'zi'], ['k', 'cy'], ['g', 'dzy'], ['r', 'rzy'], ['ł', 'li'], ['st', 'ści'], ['t', 'ci'], ['d', 'dzi'], ['n', 'ni'], ['w', 'wi'], ['m', 'mi'], ['p', 'pi'], ['b', 'bi']];
    if (konczy(t, 'ony')) return t.slice(0, -3) + 'eni';
    for (var i = 0; i < z.length; i++) if (konczy(t, z[i][0])) return t.slice(0, -z[i][0].length) + z[i][1];
    return l;
  }
  function przymiotnik(l) {
    var zI = /i$/.test(l), kg = /[kg]i$/.test(l), t = l.slice(0, -1);
    var s = zI && !kg ? l : t;               /* tani- albo drog- albo now- */
    var e = zI ? l : t;                      /* przed -ego, -ej, -e */
    var y = zI ? l : t + 'y';
    return tabela(l, s + 'a', e + 'e', e + 'ego', e + 'emu', y + 'm', e + 'ej', s + 'ą', mosobowa(l), y + 'ch', y + 'mi', s + 'ą');
  }
  function tabela(mM, zM, nM, D, C, N, zD, zN, moM, lD, lN, zB) {
    var f = {};
    ['mo', 'mz', 'mr'].forEach(function (r) { f['M p ' + r] = mM; f['W p ' + r] = mM; f['B p ' + r] = r === 'mr' ? mM : D; });
    f['M p n'] = f['B p n'] = f['W p n'] = nM;
    ['mo', 'mz', 'mr', 'n'].forEach(function (r) { f['D p ' + r] = D; f['C p ' + r] = C; f['N p ' + r] = N; f['Ms p ' + r] = N; });
    f['M p ż'] = f['W p ż'] = zM; f['D p ż'] = f['C p ż'] = f['Ms p ż'] = zD; f['B p ż'] = zB; f['N p ż'] = zN;
    f['M m mo'] = f['W m mo'] = moM; f['M m x'] = f['W m x'] = f['B m x'] = nM; f['B m mo'] = lD;
    ['mo', 'x'].forEach(function (r) { f['D m ' + r] = lD; f['C m ' + r] = N; f['N m ' + r] = lN; f['Ms m ' + r] = lD; });
    return f;
  }
  function dodajPrzymiotnik(l, f, typ) {
    var klucz = l + ':a';
    if (leksem[klucz]) return;
    leksem[klucz] = { l: l, f: f, typ: typ || '' };
    Object.keys(f).forEach(function (k) {
      dodaj(f[k], { c: 'A', e: k, l: klucz, typ: typ || '' });
      if (k === 'B p mr') dodaj(f['D p mr'], { c: 'A', e: k, l: klucz, typ: typ || '' });
    });
  }
  function etykiety(a) {
    /* etykiety rzeczownika w tym samym zapisie co przymiotnik */
    if (a.l === 'rodzice:r') return [a.p + ' m mo'];
    if (a.n === 'm') return a.r === 'lm' ? [a.p + ' m x'] : [a.p + ' m ' + (a.r === 'mo' ? 'mo' : 'x')].concat(leksem[a.l].l === 'chłopak' ? [a.p + ' m mo'] : []);
    return [a.p + ' p ' + a.r];
  }

  /* ---------- odmiana czasownika ---------- */
  function przeszly(inf, P) {
    var p;
    if (P) p = P[1].split(',');
    else {
      var t = inf.replace(/ć$/, '');
      if (/ąć$/.test(inf)) p = [t + 'ł', inf.slice(0, -2) + 'ęła', inf.slice(0, -2) + 'ęli'];
      else if (/eć$/.test(inf)) p = [inf.slice(0, -2) + 'ał', inf.slice(0, -2) + 'ała', inf.slice(0, -2) + 'eli'];
      else p = [t + 'ł', t + 'ła', t + 'li'];
    }
    var z = p[1].slice(0, -1);
    var mt = /(szedł|szł)$/.test(p[0]) ? p[0].replace(/szedł$/, 'szedłe') : p[0].replace(/ó([bcdfghjklmnprstwzź]+ł)$/, 'o$1') + 'e';   /* mógł → mogłem */
    return { wzor: p, 'p1m': mt + 'm', 'p1ż': z + 'am', 'p2m': mt + 'ś', 'p2ż': z + 'aś', 'p3m': p[0], 'p3ż': p[1], 'p3n': z + 'o', 'm1m': p[2] + 'śmy', 'm1ż': z + 'yśmy', 'm2m': p[2] + 'ście', 'm2ż': z + 'yście', 'm3m': p[2], 'm3ż': z + 'y' };
  }
  function dodajCzasownik(linia, naSucho) {
    var c = linia.split('|');
    if (c.length < 4) return;
    var inf = c[0], ja = c[1], ty = c[2], w = c[5] || '', ter, T = /T=([^;]+)/.exec(w), P = /P=([^;]+)/.exec(w);
    var klucz = inf + ':v', rzad = c[4] || '';
    if (naSucho !== true && leksem[klucz]) return;
    var on = ty.slice(0, -2);
    ter = [ja, ty].concat(T ? T[1].split(',') : [on, on + 'my', on + 'cie', (/asz$/.test(ty) ? on + 'ją' : ja.replace(/ę$/, 'ą'))]);
    var o = { l: inf, dk: c[3] === 'd', rzad: rzad, ter: ter, prz: null };
    o.prz = przeszly(inf, P);
    if (naSucho === true) return o;
    leksem[klucz] = o;
    ter.forEach(function (f, i) { dodaj(f, { c: 'V', cz: 't', o: i % 3 + 1, n: i < 3 ? 'p' : 'm', l: klucz }); });
    dodaj(inf, { c: 'I', l: klucz, dk: o.dk });
    if (o.dk) dokonane[inf] = 1;
    var p = o.prz.wzor, z = p[1].slice(0, -1);
    delete o.prz.wzor;
    Object.keys(o.prz).forEach(function (k) { dodaj(o.prz[k], { c: 'V', cz: 'p', n: k[0], o: Number(k[1]), r: k[2], l: klucz }); });
    var wb = { 'p1m': p[0] + 'bym', 'p1ż': p[1] + 'bym', 'p2m': p[0] + 'byś', 'p2ż': p[1] + 'byś', 'p3m': p[0] + 'by', 'p3ż': p[1] + 'by', 'p3n': z + 'oby', 'm1m': p[2] + 'byśmy', 'm1ż': z + 'ybyśmy', 'm2m': p[2] + 'byście', 'm2ż': z + 'ybyście', 'm3m': p[2] + 'by', 'm3ż': z + 'yby' };
    Object.keys(wb).forEach(function (k) { dodaj(wb[k], { c: 'V', cz: 'w', n: k[0], o: Number(k[1]), r: k[2], l: klucz }); });
  }

  var PORA = /^(wieczorem|nocą|latem|zimą|wiosną|jesienią|czasem|razem)$/;
  var KLITYKI = zbior('się mi ci mu go cię nam wam im je ją mnie');
  var PRZYSL = zbior('bardzo teraz już jeszcze też także zawsze często nigdy czasem dzisiaj dziś jutro wczoraj codziennie zwykle dobrze tylko właśnie rzadko długo szybko chętnie potem później');
  var LICZ24 = zbior('dwa dwie trzy cztery'), LICZ5 = zbior('pięć sześć siedem osiem dziewięć dziesięć jedenaście dwanaście trzynaście czternaście piętnaście szesnaście siedemnaście osiemnaście dziewiętnaście dwadzieścia trzydzieści czterdzieści pięćdziesiąt sześćdziesiąt siedemdziesiąt osiemdziesiąt dziewięćdziesiąt sto');
  var ILOSC = zbior('dużo mało wiele kilka kilkanaście ile tyle trochę niewiele');
  var ZAIMKI = {
    ja: { D: 'mnie', C: 'mnie', B: 'mnie', N: 'mną', Ms: 'mnie' }, ty: { D: 'ciebie', C: 'tobie', B: 'ciebie', N: 'tobą', Ms: 'tobie' },
    on: { D: 'niego', C: 'niemu', B: 'niego', N: 'nim', Ms: 'nim' }, ona: { D: 'niej', C: 'niej', B: 'nią', N: 'nią', Ms: 'niej' },
    my: { D: 'nas', C: 'nam', B: 'nas', N: 'nami', Ms: 'nas' }, wy: { D: 'was', C: 'wam', B: 'was', N: 'wami', Ms: 'was' },
    oni: { D: 'nich', C: 'nim', B: 'nich', N: 'nimi', Ms: 'nich' }, one: { D: 'nich', C: 'nim', B: 'nie', N: 'nimi', Ms: 'nich' }
  };
  var ZAIMEK_OD = { mi: 'ja', ci: 'ty', cię: 'ty', mu: 'on', go: 'on' };
  var OSOBA = { ja: ['p', 1], ty: ['p', 2], on: ['p', 3, 'm'], ona: ['p', 3, 'ż'], ono: ['p', 3, 'n'], my: ['m', 1], wy: ['m', 2], oni: ['m', 3, 'm'], one: ['m', 3, 'ż'] };

  /* ---------- przygotowanie bazy (raz, przy pierwszym użyciu) ---------- */
  function przygotuj() {
    if (formy) return;
    A = KURS.analizator; formy = {}; leksem = {}; wlasne = {}; dokonane = {}; bezZnakow = {}; znane = {};
    A.rzeczowniki.forEach(function (x) {
      var c = x.split('|');
      if (c[1] !== 'x') dodajRzeczownik(c[0], c[1], c[2], c[3], c[4], c[5]);
    });
    KURS.slownik.forEach(function (s) {
      if (s.bezOdmiany) return;   /* duży słownik: słowo znamy, ale nie tworzymy z niego niesprawdzonej odmiany */
      if (s.czesc === 'rzeczownik') {
        if (/ /.test(s.haslo) || jest(A.pomin, s.haslo)) return;
        var r = /^(m|ż|n|lm)/.exec(s.formy || ''), d = /D\. ([^;]+)/.exec(s.formy || ''), lm = /lm ([^;]+)/.exec(s.formy || '');
        if (!r) return;
        r = r[1];
        if (r === 'm') r = jest(A.zwierzeta, s.haslo) ? 'mz' : (lm && /(ia|i|y|owie|e|ie)$/.test(lm[1]) && !/^(psy|koty|konie|zęby|dni|tygodnie|miesiące|lata|napoje|obowiązki)$/.test(lm[1]) ? 'mo' : 'mr');
        if (/r=mo/.test(A.poprawki[s.haslo] || '')) r = 'mo';
        dodajRzeczownik(s.haslo, r, d ? d[1] : s.haslo, lm ? lm[1] : '', '', A.poprawki[s.haslo] || '');
      } else if (s.czesc === 'czasownik') {
        var dk = /^ndk; dk ([^ ;]+)/.exec(s.formy || '');
        if (dk) pary[dk[1]] = s.haslo.replace(' się', '');
      } else if (s.czesc === 'przymiotnik') dodajPrzymiotnik(s.haslo, przymiotnik(s.haslo));
    });
    A.odmienneJakPrzymiotnik.forEach(function (x) {
      var c = x.split('|'), r = c[1], f = przymiotnik(r === 'ż' ? c[0].replace(/a$/, 'y') : c[0]), o = leksem[c[0] + ':r'] = { l: c[0], r: r, cechy: c[3] || '', f: {} };
      PRZ.forEach(function (p) {
        [p + ' p ' + r, p + ' m ' + (r === 'mo' ? 'mo' : 'x')].forEach(function (k, i) {
          var forma = k === 'M m mo' || k === 'W m mo' ? c[2] : f[k];
          o.f[p + (i ? 'l' : '')] = [forma];
          dodaj(forma, { c: 'N', p: p, n: i ? 'm' : 'p', r: r, l: c[0] + ':r' });
        });
      });
    });
    A.przymiotniki.forEach(function (l) { if (l !== 'super') dodajPrzymiotnik(l, przymiotnik(l)); });
    /* zaimki i liczebniki odmienne jak przymiotnik */
    [['mój', 'moj'], ['twój', 'twoj'], ['swój', 'swoj']].forEach(function (x) {
      var t = x[1]; dodajPrzymiotnik(x[0], tabela(x[0], t + 'a', t + 'e', t + 'ego', t + 'emu', t.slice(0, -1) + 'im', t + 'ej', t + 'ą', t.slice(0, -1) + 'i', t.slice(0, -1) + 'ich', t.slice(0, -1) + 'imi', t + 'ą'), 'z');
    });
    ['nasz', 'wasz'].forEach(function (t) { dodajPrzymiotnik(t, tabela(t, t + 'a', t + 'e', t + 'ego', t + 'emu', t + 'ym', t + 'ej', t + 'ą', t.slice(0, -2) + 'si', t + 'ych', t + 'ymi', t + 'ą'), 'z'); });
    dodajPrzymiotnik('ten', tabela('ten', 'ta', 'to', 'tego', 'temu', 'tym', 'tej', 'tą', 'ci', 'tych', 'tymi', 'tę'), 'z');
    leksem['ten:a'].f['M m x'] = leksem['ten:a'].f['B m x'] = leksem['ten:a'].f['W m x'] = 'te';
    formy.to = formy.to.filter(function (a) { return !/ m /.test(a.e || ''); });
    ['M m x', 'B m x', 'W m x'].forEach(function (k) { dodaj('te', { c: 'A', e: k, l: 'ten:a', typ: 'z' }); });
    dodajPrzymiotnik('jeden', tabela('jeden', 'jedna', 'jedno', 'jednego', 'jednemu', 'jednym', 'jednej', 'jedną', 'jedni', 'jednych', 'jednymi', 'jedną'), 'z');
    leksem['jeden:a'].f['M m x'] = 'jedne';
    ['M m x', 'B m x'].forEach(function (k) { dodaj('jedne', { c: 'A', e: k, l: 'jeden:a', typ: 'z' }); });
    dodajPrzymiotnik('każdy', przymiotnik('każdy'), 'q');
    dodajPrzymiotnik('żaden', tabela('żaden', 'żadna', 'żadne', 'żadnego', 'żadnemu', 'żadnym', 'żadnej', 'żadną', 'żadni', 'żadnych', 'żadnymi', 'żadną'), 'z');
    dodajPrzymiotnik('który', przymiotnik('który'), 'k');
    dodajPrzymiotnik('jaki', przymiotnik('jaki'), 'k');
    dodajPrzymiotnik('taki', przymiotnik('taki'), 'z');
    leksem['wszystkie:a'] = { l: 'wszystkie', typ: 'z', f: { 'M m mo': 'wszyscy', 'M m x': 'wszystkie', 'B m x': 'wszystkie', 'B m mo': 'wszystkich', 'D m mo': 'wszystkich', 'D m x': 'wszystkich', 'Ms m mo': 'wszystkich', 'Ms m x': 'wszystkich', 'C m mo': 'wszystkim', 'C m x': 'wszystkim', 'N m mo': 'wszystkimi', 'N m x': 'wszystkimi' } };
    Object.keys(leksem['wszystkie:a'].f).forEach(function (k) { dodaj(leksem['wszystkie:a'].f[k], { c: 'A', e: k, l: 'wszystkie:a', typ: 'z' }); });

    A.czasowniki.forEach(dodajCzasownik);
    ['będę', 'będziesz', 'będzie', 'będziemy', 'będziecie', 'będą'].forEach(function (f, i) { dodaj(f, { c: 'V', cz: 'f', o: i % 3 + 1, n: i < 3 ? 'p' : 'm', l: 'być:v' }); });
    leksem['być:v'].przy = ['będę', 'będziesz', 'będzie', 'będziemy', 'będziecie', 'będą'];

    /* słowa z poprawnych tekstów na stronie: znamy je, więc nie zgadujemy przy nich polskich liter */
    function zbieraj(o) {
      if (typeof o === 'string') (o.toLowerCase().match(new RegExp('[' + LITERY + ']+', 'g')) || []).forEach(function (w) { znane[w] = 1; });
      else if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { zbieraj(o[k]); });
    }
    (KURS.poziomy || []).forEach(function (p) { zbieraj(p.lekcje.map(function (l) { return l.bloki.filter(function (b) { return b[0] !== 'w' && b[0] !== 'u'; }); })); });
    zbieraj(KURS.teksty); zbieraj(KURS.pisanie); zbieraj(KURS.mapa);
    KURS.slownik.forEach(function (s) { zbieraj([s.haslo, s.przyklad, s.definicja]); });
    zbieraj(A.nieodmienne);
    A.nieodmienne.forEach(function (x) { stale[x] = 1; });
    [KLITYKI, PRZYSL, LICZ24, LICZ5, ILOSC, Object.keys(A.przyimki)].forEach(function (l) { l.forEach(function (x) { stale[x] = 1; }); });
    zbieraj([KLITYKI, PRZYSL, LICZ24, LICZ5, ILOSC, Object.keys(A.przyimki)]);
    Object.keys(leksem).forEach(function (k) {
      var o = leksem[k];
      if (!/:r$/.test(k) || o.r === 'lm' || !o.f.D || /[gi]/.test(o.cechy)) return;
      [o.l.replace(/[aeo]$/, ''), o.f.D[0].slice(0, -1)].forEach(function (t) { if (t.length > 3) { rdzenie[t] = rdzenie[t] || []; if (!jest(rdzenie[t], k)) rdzenie[t].push(k); } });
    });
    var wszystko = {};
    Object.keys(formy).concat(Object.keys(znane)).forEach(function (f) { wszystko[f] = 1; });
    Object.keys(wszystko).forEach(function (f) { var g = golo(f); (bezZnakow[g] = bezZnakow[g] || []).push(f); });
    Object.keys(formy).concat(Object.keys(stale)).forEach(function (f) { if (f.length > 4 && !wlasne[f]) { var k = f.length + f[0]; (wgDlugosci[k] = wgDlugosci[k] || []).push(f); } });
  }
  var ZN = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
  function golo(s) { return s.replace(/[ąćęłńóśźż]/g, function (z) { return ZN[z]; }); }

  /* ---------- rzeczowniki, które rozpoznajemy po końcówce: -anie, -enie, -cja, -ość ---------- */
  var NIE_RZECZOWNIK = /^(kamie|jele|korze|cie|płomie|pierście|strumie|kiesze|promie|grzebie|przestrze|jesie|zmie|sta|wsta|dosta|zosta|przesta|powsta|pozosta|nasta)ni/;
  function odgadnij(l) {
    if (l.length < 7 || formy.hasOwnProperty(l) || stale.hasOwnProperty(l) || NIE_RZECZOWNIK.test(l) || bezZnakow.hasOwnProperty(l)) return;
    var m = /^(.+[ae]ni)(e|a|u|em|om|ami|ach)$/.exec(l);
    if (m && (/([ij]|szcz|muzułm|cyg)ani$/.test(m[1]) || (m[2] === 'a' && !/(owa|cze|sze|że|rze|dze|wie|pie|bie)ni$/.test(m[1])))) return;
    if (m) return dodajRzeczownik(m[1] + 'e', 'n', m[1] + 'a', '', 'z', '');
    m = /^(.{2,}[csz]j)(a|i|ę|ą|e|om|ami|ach)$/.exec(l);
    if (m) return dodajRzeczownik(m[1] + 'a', 'ż', m[1] + 'i', '', 'z', '');
    m = /^(.{3,}oś)(ć|ci|cią|ciom|ciami|ciach)$/.exec(l);
    if (m && !/^(gość|jegomość|zazdrości$|zagości$|ugości$|uprości$)/.test(l)) dodajRzeczownik(m[1] + 'ć', 'ż', m[1] + 'ci', '', 'z', '');
  }
  /* odległość liter: 1 = jedna litera zmieniona, dodana, brakująca albo zamienione dwie sąsiednie */
  function bliskie(a, b) {
    if (a === b || Math.abs(a.length - b.length) > 1) return false;
    var i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    var x = a.slice(i), y = b.slice(i);
    return (x.slice(1) === y.slice(1) && /^(uó|óu|iy|yi|sz|zs|dt|td|bp|pb|wf|fw|gk|kg|żź|źż|ćc|oa|ao)$/.test(x[0] + y[0])) || x.slice(1) === y || x === y.slice(1) || (x.length > 1 && y.length > 1 && x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  }

  /* ---------- podział na słowa ---------- */
  function podziel(tekst) {
    var re = new RegExp('[' + LITERY + ']+|[0-9]+', 'g'), m, t = [], kon = 0;
    while ((m = re.exec(tekst))) {
      var mid = tekst.slice(kon, m.index);
      t.push({ t: m[0], l: m[0].toLowerCase(), od: m.index, do: m.index + m[0].length, przed: mid.replace(/[ \t\u00a0]+/g, ''), start: !t.length || /[.!?…\n:]/.test(mid) });
      kon = m.index + m[0].length;
    }
    return t;
  }

  function wielka(wzor, s) { return /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(wzor) && s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  /* ---------- analiza ---------- */
  function sprawdz(tekst) {
    przygotuj();
    tekst = tekst.normalize ? tekst.normalize('NFC') : tekst;
    var T = podziel(tekst);
    T.forEach(function (w) { odgadnij(w.l); });
    var styl = [], wynik = [], poznane = 0, nieznane = [];

    function polaczone(i) { return i > 0 && i < T.length && T[i].przed === ''; }     /* słowo i stoi zaraz po i−1, bez znaku */
    function N(i) { return T[i] ? anal(T[i].l).filter(function (a) { return a.c === 'N' && !(wlasne[T[i].l] && T[i].t === T[i].l && (/i/.test(leksem[a.l].cechy) || (/g/.test(leksem[a.l].cechy) && anal(T[i].l).some(function (b) { return b.c === 'A'; })))); }) : []; }
    function Ad(i) { return T[i] ? anal(T[i].l).filter(function (a) { return a.c === 'A'; }) : []; }
    function V(i) { return T[i] ? anal(T[i].l).filter(function (a) { return a.c === 'V'; }) : []; }
    function I(i) { return T[i] ? anal(T[i].l).filter(function (a) { return a.c === 'I'; }) : []; }
    function przedWyraz(i) { return polaczone(i) ? T[i - 1].l : ''; }
    function poczatek(i) { while (i > 0 && !T[i].start) i--; return i; }
    function klauzula(i) { while (i > 0 && T[i].przed === '' ) i--; return i; }
    function koniecKl(i) { while (i + 1 < T.length && T[i + 1].przed === '') i++; return i; }
    function wKlauzuli(i, re) { for (var k = klauzula(i), kk = koniecKl(i); k <= kk; k++) if (re.test(T[k].l)) return true; return false; }
    function wZdaniu(i, re) { for (var k = poczatek(i); k < T.length && (k === poczatek(i) || !T[k].start); k++) if (re.test(T[k].l)) return true; return false; }
    function maCzasownik(i) { for (var k = poczatek(i); k < T.length && (k === poczatek(i) || !T[k].start); k++) if (V(k).length) return true; return false; }
    function blad(od, doo, popraw, powod, lekcja, waga, dokladnie) {
      popraw = popraw.filter(function (x, i) { return x && x.indexOf('undefined') < 0 && popraw.indexOf(x) === i; });
      var zle = tekst.slice(T[od].od, T[doo].do);
      /* w Włoszech → we Włoszech, z szkoły → ze szkoły */
      popraw = popraw.map(function (p) { return p.replace(/^(w) (?=w[^aeiouyąęó])/i, '$1e ').replace(/^(z) (?=sz[^aeiouyąęó]|s[^aeiouyąęóz]|[zśźż][^aeiouyąęó])/i, '$1e '); });
      popraw = popraw.map(function (p) { return dokladnie ? p : wielka(zle, p); }).filter(function (p) { return p !== zle; });
      wynik.push({ od: T[od].od, do: T[doo].do, zle: zle, popraw: popraw, powod: powod, lekcja: lekcja, waga: waga || 5, typ: 'blad' });
    }
    function sprawdzTo(od, doo, popraw, powod, lekcja, waga) { blad(od, doo, popraw, powod, lekcja, waga || 2); wynik[wynik.length - 1].typ = 'sprawdz'; }

    /* grupa: przymiotniki + rzeczownik (+ przymiotnik typu „polski”) od słowa i */
    function fraza(i) {
      if (!T[i]) return null;
      var k = i, prz = [];
      while (Ad(k).length && polaczone(k + 1) && (Ad(k + 1).length || N(k + 1).length)) { prz.push(k); k++; }
      if (!N(k).length) return null;
      var rz = N(k);
      if (/^lat(a|ach|ami|om)?$/.test(T[k].l)) rz = rz.filter(function (a) { return a.l === 'rok:r'; }).concat(rz.filter(function (a) { return a.l !== 'rok:r'; }));
      if (T[k].l === 'niemcy') rz.sort(function (a, b) { return (b.l === 'niemcy:r') - (a.l === 'niemcy:r'); });
      var g = { od: i, rz: k, do: k, prz: prz, ana: rz };
      if (polaczone(k + 1) && Ad(k + 1).some(function (a) { return jest(A.poRzeczowniku, leksem[a.l].l); }) && !(polaczone(k + 2) && N(k + 2).length) && Ad(k + 1).some(function (a) { return rz.some(function (b) { return jest(etykiety(b), a.e); }); })) { prz.push(k + 1); g.do = k + 1; }
      var et = [];
      rz.forEach(function (a) { etykiety(a).forEach(function (e) { if (!jest(et, e)) et.push(e); }); });
      g.sam = et;
      g.et = et.filter(function (e) { return prz.every(function (p) { return Ad(p).some(function (a) { return a.e === e; }); }); });
      return g;
    }
    function przypadki(et) { var w = []; et.forEach(function (e) { var p = e.split(' ')[0]; if (!jest(w, p)) w.push(p); }); return w; }
    function maPrz(et, lista) { return et.some(function (e) { return jest(lista, e.split(' ')[0]); }); }
    function czysta(g) { for (var k = g.od; k <= g.do; k++) if (V(k).length || I(k).length) return false; return true; }
    function slowoPrz(k, e) {
      var a = Ad(k)[0], f = a && leksem[a.l].f[e];
      return f ? wielka(T[k].t, f) : null;
    }
    /* odmień całą grupę do przypadku p; liczba: 'p' / 'm' / '' (z tekstu) */
    function doPrzypadka(g, p, liczba) {
      var kand = g.ana.slice(), wynikowe = [];
      if (liczba) kand = kand.filter(function (a) { return a.n === liczba; }).concat(kand);
      else {
        var zgodne = kand.filter(function (a) { return etykiety(a).some(function (e) { return jest(g.et, e); }); });
        if (!zgodne.length && g.prz.length) {
          var liczby = Ad(g.prz[0]).map(function (a) { return a.e.split(' ')[1]; });
          zgodne = kand.filter(function (a) { return jest(liczby, a.n); });
        }
        if (zgodne.length) kand = zgodne;
        var mian = kand.filter(function (a) { return a.p === 'M'; });
        if (mian.length) kand = mian;
      }
      kand.slice(0, 1).forEach(function (a) {
        var x = leksem[a.l], n = liczba || a.n, f = x.f[p + (n === 'm' ? 'l' : '')];
        if (!f || f[0] === 'x') return;
        var e = p + ' ' + n + ' ' + (n === 'm' ? (a.r === 'mo' || x.l === 'rodzice' ? 'mo' : 'x') : a.r), cz = [];
        for (var k = g.od; k <= g.do; k++) cz.push(k === g.rz ? (wlasne[f[0].toLowerCase()] || wielka(T[k].t, f[0])) : slowoPrz(k, e));
        if (cz.every(Boolean)) wynikowe.push(cz.join(' '));
      });
      return wynikowe;
    }
    function lem(g) { return leksem[g.ana[0].l]; }
    function cecha(g, re) { return g.ana.some(function (a) { return re.test(leksem[a.l].cechy || ''); }); }
    function maLemat(i, lista) { return V(i).concat(I(i)).some(function (a) { return jest(lista, leksem[a.l].l); }); }
    /* czasownik przed słowem i (w tym samym kawałku zdania, z przeskokiem przez „się”, przysłówki) */
    function czasownikPrzed(i) {
      for (var k = i - 1, n = 0; k >= 0 && n < 4 && polaczone(k + 1); k--, n++) {
        if (V(k).length || I(k).length) return k;
        if (!jest(KLITYKI, T[k].l) && !jest(PRZYSL, T[k].l)) return -1;
      }
      return -1;
    }
    function osobaNie3(i) { return V(i).length && V(i).every(function (a) { return a.o !== 3; }); }

    var i, g;
    for (i = 0; i < T.length; i++) {
      var w = T[i], l = w.l;
      if (/^[0-9]/.test(l) || formy.hasOwnProperty(l) || znane.hasOwnProperty(l)) poznane++;
      else if (nieznane.indexOf(w.t) < 0) nieznane.push(w.t);

      /* 1. stałe błędne formy */
      A.slowa.forEach(function (s) {
        var c = s.split('|');
        if (!c[2]) return;
        var cz = c[0].toLowerCase().split(' ');
        for (var k = 0; k < cz.length; k++) if (!T[i + k] || T[i + k].l !== cz[k] || (k && !polaczone(i + k))) return;
        blad(i, i + cz.length - 1, [c[1]], c[2], c[3], 9);
      });

      /* 2. przyimek + przypadek */
      if (A.przyimki.hasOwnProperty(l) && T[i + 1] && polaczone(i + 1)) przyimek(i);

      /* 3. czasownik + dopełnienie */
      if (V(i).length || I(i).length) czasownik(i);

      /* 4. liczebnik + rzeczownik */
      liczebnik(i);

      /* 5. podmiot + czasownik */
      podmiot(i);

      /* 6. przymiotnik + rzeczownik */
      if (Ad(i).length && !(polaczone(i) && Ad(i - 1).length)) zgoda(i);

      /* 7. drobne reguły */
      rozne(i);

      /* 8. kolejność słów, powtórzone słowa, plany i marzenia */
      kolejnosc(i);
      marzenie(i);
      dwaCzasowniki(i);
      zajecia(i);
    }
    caloscTekstu();

    function przyimek(i) {
      var l = T[i].l, dozw = zbior(A.przyimki[l]), n = T[i + 1], cz = czasownikPrzed(i), powodStart = 'Po „' + T[i].l + '” ';
      if (l === 'za' && /^co$/.test(przedWyraz(i))) return;
      if (l === 'ze' && !N(i + 1).length && (V(i + 1).length || /^(ja|ty|on|ona|ono|my|wy|oni|one|nie|to|się)$/.test(n.l))) {
        blad(i, i, ['że'], 'Spójnik, który łączy dwa zdania, to „że” z literą „ż”. „Ze” to przyimek (ze mną, ze szkoły).', 'spojniki', 9);
        return;
      }
      /* zaimki osobowe */
      var baza = ZAIMKI.hasOwnProperty(n.l) ? n.l : (ZAIMEK_OD.hasOwnProperty(n.l) ? ZAIMEK_OD[n.l] : '');
      if (baza) {
        blad(i, i + 1, dozw.map(function (p) { return (baza === 'ja' && p === 'N' && l === 'z' ? 'ze' : (baza === 'ja' && l === 'w' ? 'we' : T[i].l)) + ' ' + ZAIMKI[baza][p]; }),
          powodStart + 'zaimek też musi się odmienić. ' + dozw.map(function (p) { return NAZWY[p]; }).join(' albo ') + ': ' + dozw.map(function (p) { return '„' + ZAIMKI[baza][p] + '”'; }).join(' / ') + '.', 'zaimki', 8);
        return;
      }
      /* godzina: o piąta → o piątej */
      if (l === 'o' && !(polaczone(i + 2) && !PORA.test(T[i + 2].l) && (N(i + 2).length || Ad(i + 2).length))) {
        var go = Ad(i + 1).filter(function (a) { return /^(pierwszy|drugi|trzeci|czwarty|piąty|szósty|siódmy|ósmy|dziewiąty|dziesiąty|jedenasty|dwunasty)$/.test(leksem[a.l].l); });
        if (go.length && go.some(function (a) { return a.e === 'M p ż'; })) {
          blad(i, i + 1, [T[i].t + ' ' + leksem[go[0].l].f['Ms p ż']], 'Na pytanie „o której godzinie?” odpowiadamy miejscownikiem: o piątej, o ósmej.', 'dni', 8);
          return;
        }
      }
      var g = fraza(i + 1);
      if (l === 'o' && n.l === 'to' && !g && cz >= 0 && maLemat(cz, ['mówić', 'myśleć', 'marzyć', 'rozmawiać', 'wiedzieć', 'zapomnieć', 'pamiętać'])) { blad(i, i + 1, ['o tym'], 'Wiem, mówię, myślę o kim? o czym? — tu stoi miejscownik: o tym.', 'miejscownik', 8); return; }
      if (!g) return;
      var czas = cecha(g, /[tdc]/), jeden = null, pytanie = '';
      if (l === 'za' && !maPrz(g.et, dozw) && maPrz(g.et, ['D'])) return;           /* za czasów */
      /* zawężenie, gdy znamy sens zdania */
      if ((l === 'w' || l === 'we') && cecha(g, /d/)) { jeden = 'B'; pytanie = 'Dzień tygodnia po „w” stoi w bierniku (kiedy?): w sobotę, w piątek.'; }
      else if (l === 'w' && cecha(g, /c/)) { jeden = 'Ms'; pytanie = 'Miesiąc po „w” stoi w miejscowniku (kiedy?): w maju, w lipcu.'; }
      else if (l === 'w' && !czas && (cecha(g, /[pg]/) || (cz >= 0 && maLemat(cz, ['mieszkać'])))) {
        if (maCzasownik(i) && !wZdaniu(i, /^(zmieni|zamieni|przekszta|wierz|uderz|inwest|wpatr|patrz|wsłuch|przero|wpad|wjech|wjeż)/)) { jeden = 'Ms'; pytanie = 'Na pytanie „gdzie?” po „w” stoi miejscownik (o kim? o czym?).'; }
      } else if (l === 'na' && cz >= 0 && (maLemat(cz, ['leżeć', 'siedzieć', 'mieszkać']) || (cecha(g, /p/) && maLemat(cz, ['studiować', 'być']))) && !czas) { jeden = 'Ms'; pytanie = 'Na pytanie „gdzie?” po „na” stoi miejscownik (o kim? o czym?).'; }
      else if (/^(nad|pod|przed|za|między)$/.test(l) && cz >= 0 && maLemat(cz, ['leżeć', 'siedzieć', 'wisieć', 'spać', 'stać', 'mieszkać']) && !czas) { jeden = 'N'; pytanie = 'Na pytanie „gdzie?” po „' + l + '” stoi narzędnik (z kim? z czym?).'; }
      else if (l === 'na' && cz >= 0 && maLemat(cz, ['czekać', 'poczekać', 'zaczekać']) && !cecha(g, /[pg]/) && !/^(przystanek|peron|ulica|dworzec|korytarz|schody|plac|deszcz|mróz|parking)$/.test(lem(g).l)) { jeden = 'B'; pytanie = 'Czekam na kogo? na co? — po „czekać na” stoi biernik.'; }
      else if (l === 'za' && cz >= 0 && maLemat(cz, ['dziękować', 'podziękować', 'przepraszać', 'przeprosić'])) { jeden = 'B'; pytanie = 'Dziękuję i przepraszam za kogo? za co? — tu stoi biernik.'; }
      else if (l === 'za' && cz >= 0 && maLemat(cz, ['tęsknić'])) { jeden = 'N'; pytanie = 'Tęsknię za kim? za czym? — tu stoi narzędnik.'; }
      else if (l === 'o' && cz >= 0 && maLemat(cz, ['mówić', 'myśleć', 'marzyć', 'rozmawiać', 'porozmawiać', 'zapomnieć', 'opowiadać', 'pomyśleć', 'opowiedzieć'])) { jeden = 'Ms'; pytanie = 'Mówię, myślę, marzę o kim? o czym? — tu stoi miejscownik.'; }
      else if (l === 'o' && cz >= 0 && maLemat(cz, ['pytać', 'zapytać', 'prosić', 'poprosić'])) { jeden = 'B'; pytanie = 'Pytam i proszę o kogo? o co? — tu stoi biernik.'; }
      else if ((l === 'z' || l === 'ze') && cz >= 0 && maLemat(cz, ['rozmawiać', 'porozmawiać', 'spotykać', 'spotkać', 'mieszkać']) && !cecha(g, /[gpt]/)) { jeden = 'N'; pytanie = 'Z kim? z czym? — razem z kimś to narzędnik.'; }
      else if ((l === 'z' || l === 'ze') && (cecha(g, /[oi]/) || g.ana.some(function (a) { return a.r === 'mo'; })) && !maPrz(g.et, ['D', 'N'])) { jeden = 'N'; pytanie = 'Z kim? z czym? — razem z kimś to narzędnik.'; }
      else if ((l === 'z' || l === 'ze') && cecha(g, /g/) && cz >= 0 && maLemat(cz, ['być', 'pochodzić', 'przyjechać', 'wracać', 'wrócić'])) { jeden = 'D'; pytanie = 'Skąd? — po „z” stoi dopełniacz (kogo? czego?).'; }
      if (!jeden && g.prz.length && dozw.length > 1 && !g.et.length) {
        var moje = dozw.filter(function (p) { return g.prz.every(function (k) { return Ad(k).some(function (a) { return a.e.split(' ')[0] === p; }); }); });
        if (moje.length === 1) dozw = moje;
      }
      if (l === 'w' && /^(raz|razy)$/.test(przedWyraz(i)) && /^(tydzień|miesiąc|rok)$/.test(T[i + 1].l)) { jeden = 'Ms'; pytanie = 'Jak często? — „raz w” łączy się z miejscownikiem: raz w tygodniu.'; }
      var cel = jeden ? [jeden] : (/^(po|między|nad|pod|przed|za|poza)$/.test(l) ? dozw.slice().reverse() : dozw);
      if (maPrz(g.et, cel)) {
        /* kierunek: jadę w Polsce → jadę do Polski */
        if (l === 'w' && cz >= 0 && maLemat(cz, ['iść', 'pójść', 'jechać', 'pojechać']) && (cecha(g, /g/) || /^(szkoła|sklep|kino|apteka|teatr|bank|restauracja|biblioteka)$/.test(lem(g).l)) && !wKlauzuli(i, /^(do|na)$/)) {
          var dd = doPrzypadka(g, 'D');
          blad(i, g.do, dd.map(function (x) { return 'do ' + x; }), 'Pytanie „dokąd?” to kierunek: „do” + dopełniacz (kogo? czego?). „W” odpowiada na pytanie „gdzie?”.', 'miasto', 6);
        }
        return;
      }
      /* sam zaimek pasuje: „w którym mama mieszka”, „na to praca” */
      var a0 = Ad(i + 1).filter(function (a) { return jest(cel, a.e.split(' ')[0]); });
      if (g.prz.length && g.prz[0] === i + 1 && a0.length && Ad(i + 1).some(function (a) { return a.typ === 'k'; })) return;
      if (g.prz.length && a0.length && PORA.test(T[g.rz].l)) return;
      if (g.prz.length && jest(['to', 'tym', 'tego', 'temu', 'wszystkim'], T[i + 1].l) && a0.length) return;
      if (V(g.rz).length && g.prz.length && Ad(i + 1).some(function (a) { return a.typ === 'k'; })) return;
      if (V(g.rz).length && !g.prz.length && !maPrz(g.sam, ['M', 'B'])) return;
      var pop = [];
      cel.forEach(function (p) { doPrzypadka(g, p).forEach(function (x) { pop.push(T[i].t + ' ' + x); }); });
      var samDobry = g.prz.length && maPrz(g.sam, cel);
      if (samDobry) {
        /* rzeczownik jest dobry, błąd jest w przymiotniku */
        pop = [];
        g.sam.filter(function (e) { return jest(cel, e.split(' ')[0]); }).forEach(function (e) {
          var c = [T[i].t];
          for (var k = g.od; k <= g.do; k++) c.push(k === g.rz ? T[k].t : slowoPrz(k, e));
          if (c.every(Boolean)) pop.push(c.join(' '));
        });
      }
      var powod = pytanie || (powodStart + 'stoi ' + cel.map(function (p) { return NAZWY[p]; }).join(' albo ') + '.');
      if (!pytanie && cel.length === 2) powod += { w: ' Gdzie? – miejscownik.', na: ' Gdzie? – miejscownik. Dokąd? – biernik.', nad: ' Gdzie? – narzędnik. Dokąd? – biernik.', pod: ' Gdzie? – narzędnik. Dokąd? – biernik.', przed: ' Gdzie? kiedy? – narzędnik.', za: ' Gdzie? – narzędnik.', z: ' Skąd? – dopełniacz. Z kim? z czym? – narzędnik.', ze: ' Skąd? – dopełniacz. Z kim? z czym? – narzędnik.', po: ' Kiedy? gdzie? – miejscownik. Po co? – biernik.', o: ' Mówię o czym? – miejscownik. Pytam o co? – biernik.' }[l] || '';
      if (samDobry) powod += ' Przymiotnik i zaimek muszą mieć ten sam przypadek, rodzaj i liczbę co rzeczownik.';
      var lekcja = LEKCJA_PRZ[cel.length === 2 && jest(cel, 'N') ? 'N' : jest(cel, 'Ms') ? 'Ms' : cel[0]];
      if (cecha(g, /[dc]/)) lekcja = 'dni';
      blad(i, g.do, pop.slice(0, 2), powod, lekcja, 7);
    }

    function czasownik(i) {
      var vi = V(i).concat(I(i)), rz = vi.map(function (a) { return leksem[a.l].rzad; }), rzad = rz[0];
      if (N(i).length && !/^(mam|mamy|mają|ma)$/.test(T[i].l)) return;
      if (!rz.every(function (x) { return x === rzad; })) return;
      var lm = leksem[vi[0].l].l, k = i + 1, sie = false;
      var nie = przedWyraz(i) === 'nie';
      /* „nie chcę kupić samochodu” — przeczenie przechodzi na bezokolicznik */
      if (!nie && I(i).length && polaczone(i) && V(i - 1).length && przedWyraz(i - 1) === 'nie') nie = true;
      while (T[k] && polaczone(k) && (jest(KLITYKI, T[k].l) || jest(PRZYSL, T[k].l))) { if (T[k].l === 'się') sie = true; k++; }
      if (przedWyraz(i) === 'się' || (nie && przedWyraz(i - 1) === 'się')) sie = true;
      if (!T[k] || !polaczone(k)) return;

      /* chcę idę → chcę iść */
      if (/^(chcieć|móc|musieć|umieć|woleć|lubić)$/.test(lm) && V(i).length && T[i].l !== 'może' && k === i + 1 && V(k).length && !I(k).length && !N(k).length && !Ad(k).length && V(k).every(function (a) { return a.cz === 't' || a.cz === 'f'; })) {
        blad(i, k, [T[i].t + ' ' + leksem[V(k)[0].l].l], 'Po „' + lm + '” drugi czasownik stoi w bezokoliczniku (co robić?): ' + leksem[V(k)[0].l].l + '.', 'terazniejszy', 8);
        return;
      }
      /* będę + dokonany */
      if (V(i).some(function (a) { return a.cz === 'f'; }) && I(k).length && I(k).every(function (a) { return a.dk; })) {
        var x = leksem[I(k)[0].l], os = V(i)[0];
        blad(i, k, [x.ter[(os.n === 'm' ? 3 : 0) + os.o - 1]], 'Czasownik dokonany („' + x.l + '”) nie łączy się z „będę”. Sam ma już znaczenie przyszłe.', 'przyszly', 8);
        return;
      }
      /* zacząłem zrobić → robić */
      if (/^(zaczynać|zacząć|kończyć|skończyć|przestać)$/.test(lm) && I(k).length && I(k).every(function (a) { return a.dk; })) {
        blad(k, k, [pary[leksem[I(k)[0].l].l] || ''], 'Po „zacząć”, „skończyć”, „przestać” stoi zawsze czasownik niedokonany (co robić?).', 'aspekt', 8);
        return;
      }
      /* czuję się dobry → dobrze */
      if ((lm === 'czuć' && sie || lm === 'mówić') && V(i).length && /^(dobry|dobra|zły|zła)$/.test(T[k].l) && !(polaczone(k + 1) && N(k + 1).length)) {
        blad(k, k, [/^d/.test(T[k].l) ? 'dobrze' : 'źle'], 'Czasownik opisujemy przysłówkiem (jak?): dobrze, źle.', 'zdrowie', 8);
        return;
      }
      if (lm === 'mówić' && /^(polski|polskim|polsku|polskiego|angielski|angielskim|angielsku|rosyjski|rosyjsku|ukraiński|ukraińsku)$/.test(T[k].l) && !(polaczone(k + 1) && N(k + 1).length)) {
        var jz = /^pol/.test(T[k].l) ? 'polsku' : /^ang/.test(T[k].l) ? 'angielsku' : /^ros/.test(T[k].l) ? 'rosyjsku' : 'ukraińsku';
        blad(k, k, ['po ' + jz], 'Mówimy (jak?) „po ' + jz + '”.', 'przedstawiam', 8);
        return;
      }
      /* uczę się polski */
      if (/^(uczyć|nauczyć)$/.test(lm) && sie && !fraza(k) && /^(polski|angielski|niemiecki|rosyjski|francuski|hiszpański|włoski|ukraiński)$/.test(T[k].l)) {
        blad(k, k, [T[k].t + 'ego'], '„Uczyć się” łączy się z dopełniaczem (kogo? czego?).', 'dopelniacz', 8);
        return;
      }
      /* pomagam dla mamy → pomagam mamie */
      if (rzad === 'C' && T[k].l === 'dla') {
        var gd = polaczone(k + 1) && fraza(k + 1);
        if (gd) blad(k, gd.do, doPrzypadka(gd, 'C'), '„' + lm.charAt(0).toUpperCase() + lm.slice(1) + '” łączy się z celownikiem (komu? czemu?), bez „dla”.', 'celownik', 8);
        return;
      }
      var g = fraza(k);
      if (!g || !czysta(g)) return;
      if (T[g.rz].l === 'muzyka' && /^(słuchać|lubić|kochać)$/.test(lm) && !g.prz.length) { g.ana = g.ana.filter(function (a) { return a.l === 'muzyka:r'; }); g.sam = g.et = ['M p ż']; }
      if (polaczone(k) && T[k].l === 'to') return;
      if (g.prz.length && Ad(g.prz[0]).some(function (a) { return a.typ === 'k'; })) return;
      var zPrzodu = nieNa3(i), p = przypadki(g.et), ps = przypadki(g.sam), potemV = polaczone(g.do + 1) && V(g.do + 1).some(function (a) { return a.o === 3; });
      var tylko = function (lista) { return (p.length ? p : ps).every(function (x) { return jest(lista, x); }); };
      var czas = cecha(g, /[tdc]/) && !/^(czas|święto)$/.test(lem(g).l);
      if (potemV) return;

      /* jestem student → jestem studentem */
      if (lm === 'być' && V(i).length && (zPrzodu || podmiotPrzed(i))) {
        var os2 = cecha(g, /o/) || g.ana.some(function (a) { return a.r === 'mo'; });
        if (os2 && !cecha(g, /i/) && jest(ps, 'M') && !maPrz(g.et, ['N']) && !(T[k].l === 'pan' || T[k].l === 'pani') && !(g.prz.length === 0 && jest(ps, 'N')))
          blad(g.od, g.do, doPrzypadka(g, 'N'), 'Po „być”, gdy mówisz, kim ktoś jest, rzeczownik stoi w narzędniku (kim? czym?).', 'przedstawiam', 7);
        return;
      }
      if (lm === 'być') {
        if (nie && /^(ma)$/.test(T[i].l)) return;
        return;
      }
      if (/^(jechać|pojechać|jeździć|podróżować|przyjechać|wracać|wrócić)$/.test(lm) && /^(pociąg|autobus|samochód|rower|tramwaj|taksówka|metro|samolot)$/.test(lem(g).l) && !maPrz(g.et, ['N']) && tylko(['M', 'B', 'W'])) {
        blad(g.od, g.do, doPrzypadka(g, 'N'), 'Środek transportu stoi w narzędniku (czym?): jadę autobusem.', 'narzednik', 7);
        return;
      }
      if (!rzad) return;
      if (/s$/.test(rzad) && !sie) return;
      rzad = rzad.replace('s', '');

      /* przeczenie: nie mam czasu */
      if (rzad === 'B' && nie) {
        if (sie || jest(ps, 'D') && !g.prz.length || maPrz(g.et, ['D']) || czas) return;
        if (!zPrzodu && !I(i).length && T[i].l !== 'ma' && jest(ps, 'M') && !jest(ps, 'B')) return;
        if (!jest(ps, 'B') && !jest(ps, 'M') && !jest(ps, 'D')) return;
        blad(g.od, g.do, doPrzypadka(g, 'D'), 'Po przeczeniu „nie” biernik zmienia się w dopełniacz (kogo? czego?).', 'pytania', 7);
        return;
      }
      if (!zPrzodu && !I(i).length && !podmiotPrzed(i, rzad !== 'B')) return;
      if (rzad === 'B' && !sie) {
        if (czas && tylko(['M', 'B', 'W']) && maPrz(g.et, ['B'])) return;
        var tylkoM = p.length ? p.every(function (x) { return x === 'M' || x === 'W'; }) && jest(p, 'M') : !maPrz(g.sam, ['B', 'C', 'N']) || (jest(ps, 'M') && !maPrz(g.sam, ['C', 'N']));
        var tylkoD = /^(lubić|znać|widzieć|oglądać|kochać|tworzyć|stworzyć|budować|zbudować|czytać|pisać|malować|robić|zrobić)$/.test(lm) && p.length === 1 && p[0] === 'D' && !wZdaniu(i, /^(nie|ani|dużo|mało|ile|tyle|wiele|kilka|więcej|mniej|trochę)$/);
        if (tylkoM || tylkoD) {
          var pop = doPrzypadka(g, 'B');
          blad(g.od, g.do, pop, '„' + lm.charAt(0).toUpperCase() + lm.slice(1) + '” łączy się z biernikiem (kogo? co?). ' + (g.ana[0].r === 'ż' ? 'Rodzaj żeński zmienia -a na -ę.' : 'Rzeczowniki męskie żywotne mają tu końcówkę -a.'), 'biernik', 7);
        }
        return;
      }
      if (rzad === 'na') {
        if (tylko(['M', 'B', 'W']) && !czas && !(polaczone(k) && T[k].l === 'na'))
          blad(g.od, g.do, doPrzypadka(g, 'B').map(function (x) { return 'na ' + x; }), '„Czekać” łączy się z „na” i biernikiem: czekam na kogo? na co?', 'biernik', 7);
        return;
      }
      if (rzad === 'D' || rzad === 'C' || rzad === 'N') {
        if (jest(p, rzad) || (!g.prz.length && jest(ps, rzad)) || czas) return;
        if (rzad === 'D' && !tylko(['M', 'B', 'W'])) return;
        if (rzad === 'C' && !tylko(['M', 'B', 'W', 'D'])) return;
        blad(g.od, g.do, doPrzypadka(g, rzad), '„' + lm.charAt(0).toUpperCase() + lm.slice(1) + (sie ? ' się' : '') + '” łączy się z przypadkiem: ' + NAZWY[rzad] + '.', LEKCJA_PRZ[rzad], 7);
      }
    }
    function nieNa3(i) { return osobaNie3(i); }
    /* przed czasownikiem stoi jasny podmiot: on, ona albo „moja mama” na początku zdania */
    function podmiotPrzed(i, luzno) {
      var k = i - 1;
      while (k >= 0 && polaczone(k + 1) && (T[k].l === 'nie' || T[k].l === 'się' || jest(PRZYSL, T[k].l))) k--;
      if (k < 0 || !polaczone(k + 1)) return false;
      if (/^(on|ona|oni|one)$/.test(T[k].l)) return true;
      for (var s = k; s >= 0 && s > k - 4; s--) {
        if (T[s].start) {
          var g = fraza(s);
          return !!(g && g.do === k && maPrz(g.et, ['M']) && (luzno || !maPrz(g.et, ['B', 'N'])));
        }
        if (!polaczone(s)) return false;
      }
      return false;
    }

    function liczebnik(i) {
      var l = T[i].l, cyfra = /^[0-9]+$/.test(l), typ = '', pop1 = przedWyraz(i), n = cyfra ? Number(l) : 0;
      if (!polaczone(i + 1) || T[i + 1].l === 'jeden') return;
      if (cyfra) {
        if (n < 2 || n > 999) {
          if (/^(19|20)[0-9][0-9]$/.test(l) && pop1 === 'w' && T[i + 1].l === 'rok') blad(i - 1, i + 1, [T[i - 1].t + ' ' + l + ' roku'], 'Rok po „w” stoi w miejscowniku: w 2026 roku.', 'dni', 8);
          return;
        }
        var d = n % 100;
        typ = d >= 12 && d <= 14 ? '5' : (n % 10 >= 2 && n % 10 <= 4 ? '2' : '5');
      } else if (jest(LICZ24, l)) typ = '2';
      else if (jest(LICZ5, l)) typ = '5';
      else if (l === 'jeden' && polaczone(i) && jest(LICZ5, T[i - 1].l)) typ = '5';
      else if (jest(ILOSC, l)) typ = 'i';
      else return;
      var g = fraza(i + 1);
      if (!g || V(g.rz).length && !/^(lat|lata)$/.test(T[g.rz].l)) return;
      if (/^(razem|czasem|kiedy)$/.test(T[g.rz].l)) return;
      if (typ === 'i') {
        if (g.prz.length || maPrz(g.sam, ['D'])) return;
        if (polaczone(g.do + 1) && V(g.do + 1).length && g.ana.every(function (a) { return a.n === 'p'; })) return;
        if (/^(tyle|ile)$/.test(l) && wZdaniuPrzed(i, l === 'ile' ? 'tyle' : 'nie')) return;
        if (PORA.test(T[g.rz].l) || (l === 'wiele' && A.przyimki.hasOwnProperty(pop1)) || (!maPrz(g.sam, ['M', 'B']) && !/^(wiele|kilka|niewiele)$/.test(l))) return;
        var licz = g.ana.some(function (a) { return a.n === 'm'; }) || /^(kilka|kilkanaście|wiele|niewiele)$/.test(l) ? 'm' : 'p';
        blad(i, g.do, doPrzypadka(g, 'D', licz).map(function (x) { return T[i].t + ' ' + x; }), 'Po słowach ilości („' + l + '”) stoi dopełniacz (kogo? czego?).', 'dopelniacz', 7);
        return;
      }
      var x = lem(g), mies = cecha(g, /c/);
      if (cyfra && mies) {
        if (n <= 31 && maPrz(g.et, ['M']) && !maPrz(g.et, ['D']) && !g.prz.length) blad(i, g.do, [l + ' ' + x.f.D[0]], 'W dacie miesiąc stoi w dopełniaczu: 5 maja, 1 stycznia.', 'dni', 8);
        return;
      }
      if (cyfra && (/^(klasa|piętro|strona|miejsce|dzień|rozdział|numer)$/.test(x.l) || (polaczone(i) && N(i - 1).length) || (x.l === 'rok' && n > 120))) return;
      if (cyfra && x.l === 'rok' && T[g.rz].l === 'roku') return;
      if (cyfra && polaczone(i) && A.przyimki.hasOwnProperty(pop1) && !/^(za|przez|na|w)$/.test(pop1)) return;
      if (cyfra && /^(za|na|w)$/.test(pop1) && !maPrz(g.et, ['M', 'B'])) return;
      var PO = { dwa: 'dwóch', dwie: 'dwóch', trzy: 'trzech', cztery: 'czterech', 'pięć': 'pięciu', 'sześć': 'sześciu', siedem: 'siedmiu', osiem: 'ośmiu', 'dziewięć': 'dziewięciu', 'dziesięć': 'dziesięciu' };
      if (!cyfra && polaczone(i) && PO[l] && /^(od|do|bez|dla|u|oprócz|około|podczas)$/.test(pop1) && !g.prz.length && g.ana.some(function (a) { return leksem[a.l].f.Dl; })) {
        blad(i - 1, g.do, doPrzypadka(g, 'D', 'm').map(function (y) { return T[i - 1].t + ' ' + PO[l] + ' ' + y; }), 'Po „' + pop1 + '” stoi dopełniacz, więc liczebnik też się odmienia: ' + l + ' – ' + PO[l] + '.', 'liczebniki', 8);
        return;
      }
      var os = g.ana[0].r === 'mo', liczM = g.et.some(function (e) { return /^[MB] m x$/.test(e); }), liczD = g.et.some(function (e) { return /^D m /.test(e); });
      if (x.l === 'dziecko' && !cyfra) {
        var zb = { dwa: 'dwoje', dwie: 'dwoje', trzy: 'troje', cztery: 'czworo', 'pięć': 'pięcioro' }[l];
        if (zb && !g.prz.length && g.ana.some(function (a) { return a.n === 'm'; })) blad(i, g.do, [zb + ' dzieci'], 'Ze słowem „dzieci” używamy liczebnika zbiorowego: dwoje, troje, czworo dzieci.', 'zbiorowe', 7);
        return;
      }
      if (x.r === 'lm') return;
      if (typ === '2') {
        if (os) {
          if (cyfra) return;
          if (l !== 'dwie' && (maPrz(g.sam, ['M', 'D']))) blad(i, g.do, doPrzypadka(g, 'D', 'm').map(function (y) { return { dwa: 'dwóch', trzy: 'trzech', cztery: 'czterech' }[l] + ' ' + y; }), 'Gdy liczysz mężczyzn, liczebnik ma specjalną formę: dwóch, trzech, czterech i dopełniacz liczby mnogiej.', 'liczebniki', 7);
          return;
        }
        var zlyRodzaj = (l === 'dwa' && x.r === 'ż') || (l === 'dwie' && x.r !== 'ż');
        if (zlyRodzaj || !liczM) {
          var ll = l === 'dwa' || l === 'dwie' ? (x.r === 'ż' ? 'dwie' : 'dwa') : T[i].t;
          blad(i, g.do, doPrzypadka(g, 'M', 'm').map(function (y) { return ll + ' ' + y; }), (zlyRodzaj ? '„Dwie” łączy się z rodzajem żeńskim, a „dwa” z męskim i nijakim. ' : '') + 'Po 2, 3, 4 (i 22, 23, 24…) stoi mianownik liczby mnogiej.', x.l === 'rok' ? 'wiek' : 'liczebniki', 7);
        }
        return;
      }
      if (os && !cyfra) {
        if (/^(pięć|sześć|siedem|osiem|dziewięć|dziesięć)$/.test(l)) blad(i, g.do, doPrzypadka(g, 'D', 'm').map(function (y) { return l.replace('siedem', 'siedm').replace('osiem', 'ośm').replace(/ć$/, 'ci') + (/m$/.test(l) ? 'iu' : 'u') + ' ' + y; }), 'Gdy liczysz mężczyzn, liczebnik ma końcówkę -u: pięciu studentów.', 'liczebniki', 7);
        return;
      }
      if (!liczD) {
        /* „dwadzieścia trzy lata” obsługuje „trzy” */
        blad(i, g.do, doPrzypadka(g, 'D', 'm').map(function (y) { return T[i].t + ' ' + y; }), 'Po liczbach od 5 do 21 (i 25–31…) stoi dopełniacz liczby mnogiej (ile czego?).', x.l === 'rok' ? 'wiek' : 'liczebniki', 7);
      }
    }

    function podmiot(i) {
      var l = T[i].l, os = OSOBA.hasOwnProperty(l) ? OSOBA[l] : null, od = i, niem = false, k, g = null, rodz = null;
      var poprz = przedWyraz(i);
      if (/^(i|ani|niż|jak|oraz|lub|albo|a|z)$/.test(poprz) && !(poprz === 'a')) return;
      if (os) {
        if (przedWyraz(i) && A.przyimki.hasOwnProperty(poprz)) return;
        if (i >= 2 && /^(i|oraz)$/.test(poprz)) return;
        k = i + 1; rodz = os[2];
      } else {
        if (!(T[i].start || /^(że|bo|ale|gdy|kiedy|ponieważ)$/.test(poprz))) return;
        g = fraza(i);
        if (!g || !czysta(g)) return;
        var mn = g.et.filter(function (e) { return e.split(' ')[0] === 'M'; });
        if (!mn.length || g.et.some(function (e) { return /^(N|C|Ms) /.test(e) || (/^B /.test(e) && !/^B (m x|p mr|p n)/.test(e)); })) return;
        var c = mn[0].split(' ');
        if (g.ana.some(function (a) { return a.r === 'lm' && leksem[a.l].l !== 'rodzice'; }) && c[1] !== 'm') return;
        os = [c[1], 3];
        rodz = c[1] === 'm' ? (c[2] === 'mo' ? 'm' : 'ż') : (c[2] === 'ż' ? 'ż' : c[2] === 'n' ? 'n' : 'm');
        k = g.do + 1;
        niem = c[2] === 'x' || c[2] === 'mr' || c[2] === 'n';
        if (niem && cecha(g, /[tdc]/)) return;
      }
      while (T[k] && polaczone(k) && (T[k].l === 'nie' || T[k].l === 'to' || jest(KLITYKI, T[k].l) || jest(PRZYSL, T[k].l))) k++;
      if (!T[k] || !polaczone(k) || !V(k).length || (niem && !/^(być|mieszkać|pracować|iść|jechać|siedzieć|stać|leżeć|spać|biegać|wisieć|bawić):v$/.test(V(k)[0].l))) return;
      if (N(k).length && !/^(mam|mamy|mają|ma)$/.test(T[k].l) || Ad(k).length || (g && T[k].l === 'mamy')) return;
      if (wKlauzuli(i, /(bym|byś|byśmy|byście)$/) || wKlauzuli(i, /^(by|niech|żeby|aby|gdyby)$/)) return;
      if (os[1] === 3 && T[k].l !== 'by' && V(k)[0].l === 'być:v' && polaczone(k + 1)) {
        var o1 = k + 1;
        while (T[o1] && polaczone(o1) && jest(PRZYSL, T[o1].l)) o1++;
        var oa = T[o1] && polaczone(o1) ? Ad(o1) : [], rr = os[0] === 'm' ? [rodz === 'm' ? 'mo' : 'x'] : rodz === 'm' ? ['mo', 'mz', 'mr'] : [rodz];
        if (oa.length && oa.every(function (a) { return !a.typ; }) && !N(o1).length && !(polaczone(o1 + 1) && (N(o1 + 1).length || Ad(o1 + 1).length)) && oa.some(function (a) { return /^M /.test(a.e); }) && !oa.some(function (a) { return a.e.split(' ')[0] === 'M' && a.e.split(' ')[1] === os[0] && jest(rr, a.e.split(' ')[2]); }))
          blad(o1, o1, [slowoPrz(o1, 'M ' + os[0] + ' ' + rr[0])], 'Przymiotnik po „być” ma ten sam rodzaj i liczbę co podmiot: „' + tekst.slice(T[od].od, T[g ? g.do : od].do) + '”.', 'przymiotniki', 7);
      }
      var ok = V(k).some(function (a) { return a.n === os[0] && a.o === os[1]; });
      var okR = V(k).some(function (a) { return a.n === os[0] && a.o === os[1] && (!rodz || !a.r || a.r === rodz); });
      if (okR) return;
      var v = V(k)[0], x = leksem[v.l], pop = [], idx = (os[0] === 'm' ? 3 : 0) + os[1] - 1;
      if (v.cz === 't') pop = [x.ter[idx]];
      else if (v.cz === 'f') pop = [x.przy[idx]];
      else if (v.cz === 'p') pop = rodz ? [x.prz[os[0] + os[1] + rodz]] : [x.prz[os[0] + os[1] + 'm'], x.prz[os[0] + os[1] + 'ż']];
      var kto = tekst.slice(T[od].od, T[g ? g.do : od].do);
      var powod = ok ? 'W czasie przeszłym czasownik ma ten sam rodzaj co podmiot: on zrobił, ona zrobiła, oni zrobili, one zrobiły. Tu podmiot to „' + kto + '”.'
        : 'Końcówka czasownika musi pasować do osoby. Tu osoba to „' + kto + '”' + (pop[0] ? ', więc: ' + pop.join(' albo ') : '') + '.';
      blad(k, k, pop, powod, v.cz === 'p' ? 'przeszly' : (v.l === 'być:v' ? 'przedstawiam' : 'terazniejszy'), 8);
    }

    function zgoda(i) {
      var g = fraza(i);
      if (!g || !g.prz.length || g.et.length || g.do > g.rz || !czysta(g) || PORA.test(T[g.rz].l)) return;
      if (polaczone(i) && (A.przyimki.hasOwnProperty(T[i - 1].l) || jest(LICZ24, T[i - 1].l) || jest(LICZ5, T[i - 1].l) || jest(ILOSC, T[i - 1].l) || /^[0-9]/.test(T[i - 1].l))) return;
      var typy = Ad(i).map(function (a) { return a.typ; });
      if (jest(typy, 'k') || T[i].l === 'to' || T[i].l === 'tym' || T[i].l === 'tego') return;
      if (polaczone(i + 1) && T[i + 1].l === 'to' || T[i].l === 'ci' || /^(sam|sama)$/.test(T[i].l)) return;
      var zaimek = jest(typy, 'z') || jest(typy, 'q');
      if (T[i].l === 'tą' && g.sam.some(function (e) { return e === 'B p ż'; })) {
        blad(i, g.do, ['tę ' + tekst.slice(T[i + 1].od, T[g.do].do)], 'W bierniku rodzaju żeńskiego piszemy „tę”: tę książkę. „Tą” to narzędnik: tą książką.', 'pulapki', 7);
        return;
      }
      if (!zaimek) {
        /* przymiotnik może należeć do innego słowa: „jestem zmęczony pracą”, „strój ludowy kobiety” */
        if (!maPrz(g.sam, ['M', 'B'])) return;
        if (polaczone(i) && (N(i - 1).length || maLemat(i - 1, ['być']) || T[i - 1].l === 'się') && !(g.sam.every(function (e) { return /^(M|W|B) /.test(e); }))) return;
        if (polaczone(i) && N(i - 1).length) return;
      }
      if (T[i].l === 'wszystkim' || T[i].l === 'wszystkich' || T[i].l === 'jednym' || T[i].l === 'jedni' || T[i].l === 'temu') return;
      if (polaczone(g.do + 1) && V(g.do + 1).some(function (a) { return a.o === 3; }) && polaczone(i)) return;
      /* poprawka: dopasuj przymiotnik do rzeczownika; najpierw przypadki, które przymiotnik już ma */
      var pa = Ad(i).map(function (a) { return a.e.split(' ')[0]; }), et = g.sam.filter(function (e) { return jest(pa, e.split(' ')[0]) && e.split(' ')[0] !== 'W'; });
      if (!et.length) et = g.sam.filter(function (e) { return !/^W/.test(e); });
      var pop = et.map(function (e) {
        var c = [];
        for (var k = g.od; k <= g.do; k++) c.push(k === g.rz ? T[k].t : slowoPrz(k, e));
        return c.every(Boolean) ? c.join(' ') : null;
      });
      var r = { 'ż': 'żeński', n: 'nijaki', mo: 'męski', mz: 'męski', mr: 'męski', lm: 'tylko liczba mnoga' }[lem(g).r];
      blad(g.od, g.do, pop.filter(function (p, x) { return pop.indexOf(p) === x; }).slice(0, 2), 'Przymiotnik i zaimek mają ten sam rodzaj, liczbę i przypadek co rzeczownik. „' + lem(g).l + '” to rodzaj: ' + r + '.', zaimek ? 'rodzaj' : 'przymiotniki', 6);
    }

    function rozne(i) {
      var l = T[i].l, w = T[i], n = T[i + 1] && polaczone(i + 1) ? T[i + 1] : null, k;
      /* nigdy byłem → nigdy nie byłem */
      if (/^(nigdy|nikt|nic|nigdzie|nikogo|niczego)$/.test(l) && !wKlauzuli(i, /^(nie|bez|jak|niż|nie[a-z]+)$/) && !/^(za|jak)$/.test(przedWyraz(i))) {
        k = i + 1;
        while (T[k] && polaczone(k) && (jest(KLITYKI, T[k].l) || (jest(PRZYSL, T[k].l)))) k++;
        if (T[k] && polaczone(k) && V(k).length && !N(k).length && !Ad(k).length) blad(i, k, [tekst.slice(w.od, T[i + 1].od) + (k === i + 1 ? '' : tekst.slice(T[i + 1].od, T[k].od)) + 'nie ' + T[k].t], 'Po „nigdy”, „nikt”, „nic” czasownik też ma „nie”. To podwójne przeczenie jest po polsku poprawne.', 'pytania', 8);
      }
      /* jestem 20 lat → mam 20 lat */
      if (/^(jestem|jesteś)$/.test(l) && n && T[i + 2] && polaczone(i + 2)) {
        k = i + 1;
        while (T[k] && polaczone(k) && (/^[0-9]+$/.test(T[k].l) || jest(LICZ5, T[k].l) || jest(LICZ24, T[k].l) || T[k].l === 'jeden')) k++;
        if (k > i + 1 && T[k] && polaczone(k) && /^(lat|lata|rok)$/.test(T[k].l) && !(polaczone(k + 1) && /^(starsz|młodsz|po|w|na|z)/.test(T[k + 1].l))) blad(i, i, [l === 'jestem' ? 'mam' : 'masz'], 'Wiek podajemy z czasownikiem „mieć”: mam dwadzieścia lat.', 'wiek', 9);
      }
      /* podoba mi się + mianownik */
      if (l === 'się' && i > 0 && polaczone(i)) {
        var pod = /^(podoba|podobał|podobała|podobało)$/, m = pod.test(T[i - 1].l) || (i > 1 && polaczone(i - 1) && pod.test(T[i - 2].l) && jest(KLITYKI, T[i - 1].l));
        var g = m && n && fraza(i + 1);
        if (g && g.et.length && !maPrz(g.et, ['M', 'C']) && maPrz(g.et, ['B'])) blad(g.od, g.do, doPrzypadka(g, 'M'), 'To, co się podoba, jest podmiotem i stoi w mianowniku (kto? co?): podoba mi się Polska.', 'celownik', 7);
      }
      /* bardziej dobry → lepszy */
      if (/^(bardziej|więcej)$/.test(l) && n) {
        var st = Ad(i + 1).filter(function (a) { return A.stopnie[leksem[a.l].l]; })[0];
        if (st && !(l === 'więcej' && polaczone(i + 2) && N(i + 2).length)) blad(i, i + 1, [leksem[A.stopnie[leksem[st.l].l] + ':a'] ? leksem[A.stopnie[leksem[st.l].l] + ':a'].f[st.e] : A.stopnie[leksem[st.l].l]], 'Ten przymiotnik ma własny stopień wyższy: ' + leksem[st.l].l + ' – ' + A.stopnie[leksem[st.l].l] + '.', 'stopniowanie', 8);
      }
      /* przecinek */
      przecinek(i);
      /* wielkie litery */
      if (!w.start && /^[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]/.test(w.t) && !/[„"”(]/.test(w.przed)) {
        if (N(i).some(function (a) { return /[dc]/.test(leksem[a.l].cechy) && !wlasne[l]; })) blad(i, i, [l], 'Dni tygodnia i miesiące piszemy po polsku małą literą.', 'dni', 4, true);
        else if (/^język/.test(przedWyraz(i)) && Ad(i).some(function (a) { return jest(A.poRzeczowniku, leksem[a.l].l); }) ) blad(i, i, [l], 'Nazwy języków piszemy małą literą: język polski, język angielski.', 'redakcja', 4, true);
      }
      if (w.t === l && wlasne[l] && anal(l).every(function (a) { return a.c === 'N' && /[gi]/.test(leksem[a.l].cechy); }) && anal(l).some(function (a) { return /g/.test(leksem[a.l].cechy); })) blad(i, i, [wlasne[l]], 'Nazwy krajów i miast piszemy wielką literą.', 'redakcja', 3);
      /* brak polskich liter */
      if (!formy.hasOwnProperty(l) && !znane.hasOwnProperty(l) && l.length > 3 && !jest(A.prawdziwe, l) && (w.start || w.t === l)) {
        var kand = (bezZnakow[golo(l)] || []).filter(function (f) { var k1 = l.slice(-1), k2 = f.slice(-1); if (ZN[k1] && k1 !== k2) return false; return f !== l && (formy.hasOwnProperty(f) || stale.hasOwnProperty(f) || (/[aeą\u0119]/.test(k1) ? k1 === k2 : true)); });
        if (kand.length && kand.length < 4 && kand.some(function (f) { return formy.hasOwnProperty(f) || stale.hasOwnProperty(f); })) blad(i, i, kand.map(function (f) { return wlasne[f] && anal(f).every(function (a) { return a.c === 'N' && /[gi]/.test(leksem[a.l].cechy); }) ? wlasne[f] : f; }), /e$/.test(l) && kand.some(function (f) { return /ę$/.test(f); }) ? 'Tu na końcu potrzebna jest litera „ę”. Ta litera pokazuje formę gramatyczną.' : 'Popraw polskie litery (ą, ć, ę, ł, ń, ó, ś, ź, ż).', /e$/.test(l) && anal(kand[0]).some(function (a) { return a.c === 'V'; }) ? 'terazniejszy' : (kand.some(function (f) { return anal(f).some(function (a) { return a.p === 'B'; }); }) ? 'biernik' : 'alfabet'), 3);
        else if (!kand.length && !zlaKoncowka(i)) literowka(i);
      }
    }

    function przecinek(i) {
      var l = T[i].l;
      if (!polaczone(i)) return;
      var p = T[i - 1].l;
      if (/^(że|żeby|ponieważ|gdyż|bo|lecz|ale)$/.test(l)) {
        if (/^(i|a|oraz|lub|albo|ani|mimo|pomimo|dlatego|chyba|tylko|zwłaszcza|szczególnie|jako|dlaczego|tym|bardziej|właśnie|nie|po|tak|bez|jednak|czy|jakby|oczywiście|głównie|przede|być|bo|ale|może)$/.test(p) && l !== 'ale' && l !== 'lecz') return;
        if (/^(nie|bez)$/.test(p)) return;
        blad(i - 1, i, [T[i - 1].t + ', ' + T[i].t], 'Przed „' + l + '” stawiamy przecinek.', 'spojniki', 4);
      } else if (Ad(i).some(function (a) { return a.l === 'który:a'; })) {
        var s = i;
        if (polaczone(i) && A.przyimki.hasOwnProperty(p)) s = i - 1;
        if (!polaczone(s) || /^(i|a|oraz|lub|albo|ani|nie|czy|to|ale)$/.test(T[s - 1].l)) return;
        if (s === i - 1 && p === 'o' && /[?]/.test(tekst.slice(T[i].do, T[i].do + 200).split(/[.!\n]/)[0])) return;
        for (var k = poczatek(i), c = 0; k < s; k++) if (N(k).length) c++;
        if (!c || !N(s - 1).length) return;
        blad(s - 1, i, [T[s - 1].t + ', ' + tekst.slice(T[s].od, T[i].do)], 'Zdanie z „który” oddzielamy przecinkiem.' + (s < i ? ' Przecinek stoi przed przyimkiem.' : ''), 'ktory', 4);
      }
    }

    function wZdaniuPrzed(i, slowo) { for (var k = i - 1; k >= 0; k--) { if (T[k].l === slowo) return true; if (T[k].start) break; } return false; }
    /* nieznane słowo = znany początek + końcówka, której to słowo nie ma: podłogu → podłogę */
    function zlaKoncowka(i) {
      var l = T[i].l, KON = ['ami', 'ach', 'owi', 'ów', 'om', 'em', 'iem', 'ie', 'ia', 'iu', 'a', 'ą', 'e', 'ę', 'i', 'o', 'u', 'y'], k, klucz = '', mnoga = false;
      for (k = 0; k < KON.length && !klucz; k++) {
        if (!konczy(l, KON[k])) continue;
        var t = l.slice(0, -KON[k].length);
        if (rdzenie.hasOwnProperty(t)) { klucz = rdzenie[t][0]; mnoga = /^(ami|ach|ów|om)$/.test(KON[k]); }
      }
      if (!klucz) return false;
      var o = leksem[klucz], cel = [], p = i;
      /* spójnik: „ściany i podłogu” — ten sam przypadek co słowo przed „i” */
      if (polaczone(i) && /^(i|oraz|albo|lub)$/.test(T[i - 1].l) && polaczone(i - 1) && N(i - 2).length) p = i - 2;
      while (polaczone(p) && Ad(p - 1).length) p--;
      var poprz = przedWyraz(p), cz = czasownikPrzed(p);
      if (A.przyimki.hasOwnProperty(poprz)) cel = zbior(A.przyimki[poprz]);
      else if (cz >= 0) {
        var rz = leksem[V(cz).concat(I(cz))[0].l].rzad.replace(/s|na/, '');
        if (rz) cel = [rz === 'B' && przedWyraz(cz) === 'nie' ? 'D' : rz];
      }
      if (p === i - 2 && cel.length > 1) { var ps = przypadki(N(p).map(function (a) { return a.p + ' '; })); cel = cel.filter(function (c) { return jest(ps, c); }); }
      var pop = cel.map(function (c) { return (o.f[c + (mnoga ? 'l' : '')] || [])[0]; });
      if (pop.length) blad(i, i, pop, 'Słowo „' + o.l + '” nie ma formy „' + T[i].t + '”. Tu potrzebny jest ' + cel.map(function (c) { return NAZWY[c]; }).join(' albo ') + '.', LEKCJA_PRZ[cel[0]] || 'dopelniacz', 7);
      else if (!/(ami|ach|ów|om|em|owi|ą|u)$/.test(l)) return false;
      else sprawdzTo(i, i, [], 'Słowo „' + o.l + '” nie ma formy „' + T[i].t + '”. Formy: ' + ['M', 'D', 'C', 'B', 'N', 'Ms'].map(function (c) { return o.f[c][0]; }).join(', ') + '.', 'dopelniacz', 3);
      return true;
    }
    /* literówka: jedna inna litera niż w znanym słowie */
    function literowka(i) {
      var l = T[i].l, kand = [];
      if (l.length < 5 || (!T[i].start && T[i].t !== l)) return;
      [-1, 0, 1].forEach(function (d) { (wgDlugosci[(l.length + d) + l[0]] || []).forEach(function (f) { if (bliskie(l, f) && !jest(kand, f)) kand.push(f); }); });
      if (!kand.length || kand.length > 6) return;
      /* podobne końcówki to zwykle inne, nieznane słowo; błąd w środku słowa jest pewniejszy */
      var srodek = kand.filter(function (f) { return f.slice(-1) === l.slice(-1) && (f.length >= l.length || f.slice(-2) === l.slice(-2)) && f.length > 5; });
      if (srodek.length) sprawdzTo(i, i, srodek.slice(0, 3), 'Nie znam słowa „' + T[i].t + '”. Sprawdź, czy to nie jest literówka.', 'redakcja', 2);
    }

    function kolejnosc(i) {
      var l = T[i].l, p = przedWyraz(i), n = T[i + 1] && polaczone(i + 1) ? T[i + 1].l : '', k;
      /* to samo słowo dwa razy */
      if (p === l && !/^[0-9]/.test(l) && !/^(bardzo|nie|tak|coraz|no|że|dawno|daleko|już)$/.test(l)) blad(i - 1, i, [T[i - 1].t], 'To samo słowo stoi dwa razy obok siebie.', 'redakcja', 8);
      if (/^(bardzo|już)$/.test(l) && p === l) sprawdzTo(i - 1, i, [T[i - 1].t], 'Powtórzone słowo. W starannym tekście wystarczy jedno.', 'bogactwo', 3);
      var poczKl = !polaczone(i);
      /* się / mi / go na początku */
      if (T[i].start && l === 'się' && V(i + 1).length && n) blad(i, i + 1, [T[i + 1].l + ' się'], '„Się” nie stoi na początku zdania.', 'szyk', 8);
      if (T[i].start && /^(mi|ci|mu|go|cię)$/.test(l) && n) {
        var pelne = { mi: 'mnie', ci: 'tobie', mu: 'jemu', go: 'jego', cię: 'ciebie' }[l];
        if (n === 'się' && T[i + 2] && polaczone(i + 2) && (V(i + 2).length || /^podoba/.test(T[i + 2].l))) blad(i, i + 2, [T[i + 2].l + ' ' + l + ' się', pelne + ' się ' + T[i + 2].l], 'Krótkie „' + l + '” nie stoi na początku zdania.', 'szyk', 8);
        else if (V(i + 1).length && T[i + 2] && polaczone(i + 2) && T[i + 2].l === 'się') blad(i, i + 2, [T[i + 1].l + ' ' + l + ' się'], 'Krótkie „' + l + '” nie stoi na początku zdania. Kolejność: czasownik, „' + l + '”, „się”.', 'szyk', 8);
        else if (V(i + 1).length) blad(i, i + 1, [T[i + 1].l + ' ' + l], 'Krótkie „' + l + '” nie stoi na początku zdania. Stoi po czasowniku.', 'szyk', 8);
      }
      /* się mi → mi się */
      if (l === 'się' && /^(mi|ci|mu|go)$/.test(n)) blad(i, i + 1, [n + ' się'], 'Zaimek „' + n + '” stoi przed „się”: podoba mi się.', 'szyk', 8);
      /* lubię nie → nie lubię */
      if (l === 'nie' && polaczone(i) && !n && V(i - 1).length && !N(i - 1).length && !/^(czy|albo|lub)$/.test(przedWyraz(i - 1)) && !/[?]/.test(tekst.charAt(T[i].do)) && !wKlauzuli(i - 1, /^(czy|albo|lub|dlaczego)$/)) blad(i - 1, i, ['nie ' + T[i - 1].l], '„Nie” stoi przed czasownikiem.', 'szyk', 7);
      if (l === 'nie' && polaczone(i) && !n && !/[?,]/.test(tekst.charAt(T[i].do)) && !V(i - 1).length && wZdaniuPrzed(i, 'nie') && !/^(czy|albo|lub|też|także|i|a|to|chyba|raczej|już|jeszcze|dlaczego|zupełnie|wcale|absolutnie|całkiem|raczej|na|pewno)$/.test(przedWyraz(i))) blad(i - 1, i, [T[i - 1].t], '„Nie” stoi tylko raz, przed czasownikiem.', 'pytania', 7);
      if (/^(boli|bolą)$/.test(l) && /^(mnie|cię|go|ją|nas|was|ich)$/.test(n)) {
        var gb = polaczone(i + 2) && fraza(i + 2);
        if (gb && !maPrz(gb.et, ['M'])) blad(gb.od, gb.do, doPrzypadka(gb, 'M', l === 'boli' ? 'p' : 'm'), 'Po „boli” stoi mianownik (kto? co?): boli mnie głowa.', 'zdrowie', 7);
      }
      if (l === 'nie' && polaczone(i) && n && N(i + 1).length && !V(i + 1).length && maLemat(i - 1, ['lubić', 'mieć', 'znać', 'rozumieć']) && przedWyraz(i - 1) !== 'nie') blad(i - 1, i, ['nie ' + T[i - 1].l], '„Nie” stoi przed czasownikiem.', 'szyk', 8);
      /* dużo nauki wiele lekcji → dużo nauki i wiele lekcji */
      if (/^(wiele|dużo|mało|kilka)$/.test(l) && polaczone(i) && n && N(i - 1).length && !V(i - 1).length && !Ad(i - 1).length && /^(wiele|dużo|mało|kilka)$/.test(przedWyraz(i - 1))) blad(i, i, ['i ' + l], 'Dwie rzeczy w jednym zdaniu łączymy słowem „i” albo przecinkiem.', 'spojniki', 9);
      /* też ja → ja też */
      if (T[i].start && l === 'też' && OSOBA.hasOwnProperty(n)) blad(i, i + 1, [n + ' też'], '„Też” stoi po słowie, do którego należy: ja też.', 'szyk', 7);
      /* bardzo na końcu: ładny bardzo → bardzo ładny */
      if (l === 'bardzo' && polaczone(i) && !n && Ad(i - 1).length && !N(i - 1).length && Ad(i - 1).every(function (a) { return !a.typ; })) blad(i - 1, i, ['bardzo ' + T[i - 1].l], '„Bardzo” stoi przed przymiotnikiem.', 'szyk', 6);
      /* dom duży → duży dom */
      if (Ad(i).length && polaczone(i) && N(i - 1).length && !V(i - 1).length && !Ad(i - 1).length && !N(i).length && !V(i).length && !(n && (Ad(i + 1).length || N(i + 1).length || /^(i|oraz|a|ale|jak|niż|od|na|dla|do|w|z|o|po)$/.test(n)))) {
        var opis = Ad(i).some(function (a) { return /^(duży|mały|ładny|nowy|stary|dobry|zły|piękny|młody|fajny|ciekawy|długi|krótki|czerwony|zielony|niebieski|żółty|czarny|biały|szary|brązowy|różowy|smaczny|zimny|ciepły|drogi|tani)$/.test(leksem[a.l].l); });
        var et = []; N(i - 1).forEach(function (a) { et = et.concat(etykiety(a)); });
        if (opis && Ad(i).some(function (a) { return jest(et, a.e); }) && czasownikPrzedFraza(i - 1) && !maLemat(czasownikPrzed(i - 1), ['być'])) {
          sprawdzTo(i - 1, i, [T[i].l + ' ' + T[i - 1].t], 'Przymiotnik, który opisuje cechę (jaki?), zwykle stoi przed rzeczownikiem: duży dom, czerwony samochód.', 'szyk', 3);
        }
      }
    }
    function czasownikPrzedFraza(i) { var c = czasownikPrzed(i); return c >= 0 && V(c).length; }
    function bezokolicznik(k) { return leksem[V(k)[0].l].l; }
    function czystyOsobowy(k) { return V(k).length && !I(k).length && !N(k).length && !Ad(k).length && !stale.hasOwnProperty(T[k].l) && V(k).every(function (a) { return a.cz === 't'; }); }

    /* Moje marzenie jest buduję dom → Moim marzeniem jest zbudować dom */
    function marzenie(i) {
      var a = N(i).filter(function (x) { return /^(marzenie|cel|plan|zadanie|pasja|hobby):r$/.test(x.l) && x.n === 'p'; });
      if (!a.length) return;
      var s = klauzula(i), k, g, hasBe = false, kon;
      for (k = s; k < i; k++) if (!Ad(k).length && !/^(a|i|ale|więc|dlatego|teraz)$/.test(T[k].l)) return;
      while (s < i && !Ad(s).length) s++;
      kon = i; while (T[kon + 1] && polaczone(kon + 1) && !/^(że|żeby|bo|ale|który|która|które)$/.test(T[kon + 1].l)) kon++;
      if (kon === i) return;
      for (k = i + 1; k <= kon; k++) if (V(k).some(function (x) { return x.l === 'być:v'; }) || T[k].l === 'to') hasBe = true;
      var M = a.some(function (x) { return x.p === 'M'; }), narz = a.some(function (x) { return x.p === 'N'; }), nast = i + 1;
      g = fraza(s);
      if (hasBe && M && V(nast).some(function (x) { return x.l === 'być:v'; }) && polaczone(nast + 1)) {
        var po = nast + 1, gp = fraza(po);
        if (g && g.rz === i && (I(po).length || czystyOsobowy(po) || (gp && maPrz(gp.et, ['M'])))) {
          blad(s, i, doPrzypadka(g, 'N', 'p'), 'Mówimy (kim? czym?): „moim marzeniem jest…”, „moim celem jest…”. Tu stoi narzędnik.', 'narzednik', 8);
        } else return;
      } else if (!hasBe && narz) {
        /* celem deweloper stworzę gier */
        var os = fraza(nast), moj = s === i ? 'moim ' : tekst.slice(T[s].od, T[i].od), pocz = moj + T[i].l + ' jest ';
        if (os && polaczone(nast) && (os.ana[0].r === 'mo' || cecha(os, /o/)) && maPrz(os.et, ['M', 'N'])) {
          var cz2 = polaczone(os.do + 1) && czystyOsobowy(os.do + 1);
          blad(s, cz2 ? os.do + 1 : os.do, [pocz + 'zostać ' + (doPrzypadka(os, 'N', 'p')[0] || '') + (cz2 ? ' i ' + bezokolicznik(os.do + 1) : '')], 'W tym zdaniu brakuje czasownika. Schemat: „moim celem jest + bezokolicznik” (co zrobić?): zostać kimś, stworzyć coś.', 'narzednik', 9);
        } else if (polaczone(nast) && (I(nast).length || czystyOsobowy(nast))) {
          blad(s, nast, [pocz + (I(nast).length ? T[nast].l : bezokolicznik(nast))], 'W tym zdaniu brakuje słowa „jest”: moim celem jest + bezokolicznik.', 'narzednik', 9);
        } else return;
      } else return;
      var CEL = { budować: 'zbudować', robić: 'zrobić', tworzyć: 'stworzyć', kupować: 'kupić', malować: 'pomalować', pisać: 'napisać' };
      for (k = nast; k <= kon; k++) if (czystyOsobowy(k) && !V(k).some(function (x) { return x.l === 'być:v'; })) {
        var bz = bezokolicznik(k); bz = CEL[bz] || bz;
        blad(k, k, [bz], 'Po „marzeniem jest” i „celem jest” stoi bezokolicznik (co robić? co zrobić?): ' + bz + '.', 'terazniejszy', 8);
      }
    }

    /* dwa czasowniki osobowe obok siebie: jestem pracuję */
    function dwaCzasowniki(i) {
      if (!polaczone(i) || !czystyOsobowy(i)) return;
      var b = V(i - 1);
      if (!b.length || N(i - 1).length && !/^(mam)$/.test(T[i - 1].l) || !b.every(function (a) { return a.l === 'być:v' && a.cz !== 'f' || a.l === 'mieć:v'; }) || V(i)[0].o === 3 && V(i)[0].l !== 'być:v' && b[0].o === 3) return;
      if (b[0].cz === 't' && b[0].o === V(i)[0].o && b[0].n === V(i)[0].n) blad(i - 1, i, [T[i].l], 'Tu wystarczy jeden czasownik. Teraz mówimy po prostu: „' + T[i].l + '”.', 'terazniejszy', 7);
    }

    /* uwagi do całego tekstu: powtórzenia, początki zdań, długość zdań, łączniki */
    function caloscTekstu() {
      var zd = [], ja = [], licz = {}, spoj = 0, i;
      for (i = 0; i < T.length; i++) {
        if (T[i].start || !zd.length) zd.push([]);
        zd[zd.length - 1].push(i);
      }
      /* to samo zdanie drugi raz: sąsiednie powtórzenia łączymy w jedno miejsce */
      var bylo = {}, kopia = {}, ileKopii = 0, grupa = null;
      zd.forEach(function (z, n) {
        var klucz = z.map(function (k) { return T[k].l; }).join(' ');
        if (z.length < 4 || !bylo.hasOwnProperty(klucz)) { bylo[klucz] = 1; grupa = null; return; }
        z.forEach(function (k) { kopia[k] = 1; });
        ileKopii++;
        var kon = T[z[z.length - 1]].do;
        while (/[.!?…”"»)]/.test(tekst.charAt(kon))) kon++;
        if (grupa) { grupa.do = kon; grupa.ile++; }
        else { blad(z[0], z[z.length - 1], [], '', 'redakcja', 20); grupa = wynik[wynik.length - 1]; grupa.do = kon; grupa.usun = true; grupa.ile = 1; }
        grupa.zle = tekst.slice(grupa.od, grupa.do);
        grupa.powod = grupa.ile === 1 ? 'To zdanie już jest w tekście. Usuń je albo napisz coś nowego.' : 'Ten fragment (' + grupa.ile + ' ' + (grupa.ile % 10 > 1 && grupa.ile % 10 < 5 && (grupa.ile % 100 < 10 || grupa.ile % 100 > 20) ? 'zdania' : 'zdań') + ') powtarza zdania, które już są w tekście. Usuń go albo napisz coś nowego.';
      });
      var nowe = T.filter(function (w, k) { return !kopia[k] && !/^[0-9]/.test(w.l); }).length;
      if (ileKopii && T.length >= A.minimum && nowe < A.minimum) styl.push({ ikona: '📏', tytul: 'Bez powtórzonych zdań tekst jest za krótki', opis: 'Nowych słów w tekście: ' + nowe + '. Potrzebujesz co najmniej ' + A.minimum + '. Dopisz własne, nowe zdania: gdzie? kiedy? z kim? dlaczego?', lekcja: 'redakcja' });
      for (i = 0; i < T.length; i++) {
        if (kopia[i]) continue;
        if (T[i].l === 'ja' && !polaczone(i) && polaczone(i + 1) && V(i + 1).some(function (a) { return a.o === 1; })) ja.push(i);
        if (/^(najpierw|potem|następnie|później|dlatego|jednak|ale|bo|ponieważ|więc|jeśli|kiedy|gdy|chociaż|żeby|poza|oprócz|że|natomiast|zatem|również|także)$/.test(T[i].l)) spoj++;
        var lem2 = '', an = anal(T[i].l), q = an.filter(function (a) { return a.c !== 'N' || !/[gi]/.test(leksem[a.l].cechy); })[0];
        if (q && !q.typ) lem2 = leksem[q.l].l; else if (/^(bardzo|potem|dużo|zawsze|często|dobrze|też)$/.test(T[i].l)) lem2 = T[i].l;
        if (lem2 && lem2.length > 2) (licz[lem2] = licz[lem2] || []).push(T[i]);
      }
      ja.forEach(function (k) {
        sprawdzTo(k, k + 1, [T[k + 1].l], 'Słowo „ja” zwykle nie jest potrzebne, bo końcówka czasownika pokazuje osobę: „' + T[k + 1].l + '”. „Ja” zostaje, gdy chcesz coś mocno podkreślić.', 'zaimki', 2);
        wynik[wynik.length - 1].auto = true;
      });
      /* ten sam początek zdań */
      var pocz = {};
      zd = zd.filter(function (z) { return !kopia[z[0]]; });
      zd.forEach(function (z, n) { var a = T[z[0]].l; if (z.length > 1 && !/^[0-9]/.test(a)) (pocz[a] = pocz[a] || []).push(n + 1); });
      var te = Object.keys(pocz).filter(function (a) { return pocz[a].length >= 3; }).sort(function (a, b) { return pocz[b].length - pocz[a].length; }).slice(0, 4);
      if (te.length) styl.push({ ikona: '🔁', tytul: 'Zdania zaczynają się tak samo', opis: 'Te słowa często stoją na początku zdania: ' + te.map(function (a) { return '„' + a + '” (' + pocz[a].length + ' razy)'; }).join(', ') + '. Zacznij inaczej, na przykład od czasu lub miejsca: „Wieczorem…”, „W pracy…”, „Dlatego…”.', lekcja: 'szyk' });
      /* słowo powtórzone wiele razy */
      Object.keys(licz).map(function (x) { return [x, licz[x]]; }).filter(function (x) {
        var prog = /^(być|mieć)$/.test(x[0]) ? Math.max(7, T.length / 13) : Math.max(4, T.length / 30);
        return x[1].length >= prog;
      }).sort(function (a, b) { return b[1].length - a[1].length; }).slice(0, 4).forEach(function (x) {
        var fo = []; x[1].forEach(function (w) { if (!jest(fo, w.l)) fo.push(w.l); });
        styl.push({ ikona: '🔁', tytul: 'Powtórzenie: „' + x[0] + '” (' + x[1].length + ' razy)', opis: (fo.length > 1 ? 'W tekście: ' + fo.slice(0, 5).join(', ') + '. ' : '') + (A.synonimy[x[0]] ? 'Możesz napisać inaczej: ' + A.synonimy[x[0]] + '.' : 'Zastąp to słowo innym albo zaimkiem (on, ona, to), albo połącz dwa zdania.'), lekcja: 'bogactwo' });
      });
      zd.forEach(function (z, n) {
        var ile = z.length, iLiczba = z.filter(function (k) { return T[k].l === 'i'; }).length, tresc = tekst.slice(T[z[0]].od, T[z[Math.min(4, ile - 1)]].do) + '…';
        if (ile > 32) styl.push({ ikona: '✂️', tytul: 'Bardzo długie zdanie (' + ile + ' słów)', opis: 'Zdanie „' + tresc + '” podziel na dwa albo trzy krótsze.', lekcja: 'redakcja' });
        if (iLiczba >= 4) styl.push({ ikona: '➕', tytul: 'Dużo słów „i” w jednym zdaniu', opis: 'W zdaniu „' + tresc + '” słowo „i” stoi ' + iLiczba + ' razy. Użyj przecinka, „a potem”, „oraz” albo zacznij nowe zdanie.', lekcja: 'spojniki' });
        /* czas: wczoraj idę, jutro byłem */
        for (var q1 = 0; q1 < Math.min(ile - 1, 2); q1++) {
          var c0 = T[z[q1]].l, v0 = z[q1] + 1;
          if (!/^(wczoraj|przedwczoraj|jutro|pojutrze)$/.test(c0) || !polaczone(v0)) continue;
          if (T[v0].l === 'nie') v0++;
          if (!V(v0).length || N(v0).length || !polaczone(v0)) continue;
          if (/wczoraj/.test(c0) && czystyOsobowy(v0)) sprawdzTo(v0, v0, [], '„' + c0 + '” mówi o przeszłości. Użyj czasu przeszłego, na przykład: wczoraj poszedłem, wczoraj zrobiłam.', 'przeszly', 3);
          if (!/wczoraj/.test(c0) && V(v0).every(function (a) { return a.cz === 'p'; })) sprawdzTo(v0, v0, [], '„' + c0 + '” mówi o przyszłości. Użyj czasu przyszłego, na przykład: jutro pójdę, jutro będę pracować.', 'przyszly', 3);
        }
        /* zdanie bez czasownika */
        var wszystkieZnane = z.every(function (k) { return formy.hasOwnProperty(T[k].l) || stale.hasOwnProperty(T[k].l) || /^[0-9]/.test(T[k].l); });
        if (ile > 4 && wszystkieZnane && !z.some(function (k) { return V(k).length || I(k).length || /^(to|można|trzeba|warto|należy|brakuje|boli|bolą|powin.*|pada.*|podoba.*|świeci.*|wieje|dotyczy|kosztuj.*|smakuj.*|zależy|stało|wydaje|opłaca|dzieje|zdarz.*|bolał.*|czy|brak|ile|jak)$/.test(T[k].l); }) && /^[.!]/.test(tekst.slice(T[z[ile - 1]].do)) && !/[:;]/.test(tekst.slice(Math.max(0, T[z[0]].od - 3), T[z[ile - 1]].do)) && /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(T[z[0]].t))
          sprawdzTo(z[0], z[ile - 1], [], 'W tym zdaniu nie widzę czasownika. Sprawdź, czy go nie brakuje (jest, mam, robię…).', 'szyk', 1);
      });
      if ((T.length >= 90 && spoj < 3 || T.length >= 40 && !spoj)) styl.push({ ikona: '🧩', tytul: 'Połącz zdania', opis: 'W tekście jest mało słów, które pokazują kolejność i przyczynę. Dodaj na przykład: najpierw, potem, na końcu, dlatego, ponieważ, jednak.', lekcja: 'spojniki' });
    }

    /* ćwiczę programista → ćwiczę programowanie; oglądam w anime → oglądam anime */
    function zajecia(i) {
      if (!V(i).length && !I(i).length) return;
      var lm = leksem[V(i).concat(I(i))[0].l].l, k = i + 1;
      while (T[k] && polaczone(k) && (T[k].l === 'się' || jest(PRZYSL, T[k].l))) k++;
      if (!T[k] || !polaczone(k)) return;
      if (/^(ćwiczyć|poćwiczyć|uczyć)$/.test(lm)) {
        var baza = N(k).map(function (a) { return leksem[a.l].l; }).filter(function (x) { return A.czynnosci[x]; })[0] || (/^program+ist/.test(T[k].l) ? 'programista' : /^developer|^deweloper/.test(T[k].l) ? 'programista' : '');
        if (baza) blad(k, k, [A.czynnosci[baza]], '„' + baza.charAt(0).toUpperCase() + baza.slice(1) + '” to osoba (kto?). Ćwiczyć można czynność (co?): ' + A.czynnosci[baza] + '.', 'praca', 10);
      }
      if (/^(oglądać|obejrzeć)$/.test(lm) && T[k].l === 'w' && polaczone(k + 1) && /^(anime|film|filmy|filmie|filmach|serial|seriale|serialu|serialach|bajka|bajki|bajkę|bajce|bajkach|wideo|mecz|meczu)$/.test(T[k + 1].l)) {
        var gg = fraza(k + 1);
        blad(k, k + 1, [gg ? doPrzypadka(gg, 'B')[0] : T[k + 1].l], '„Oglądać” łączy się z biernikiem (kogo? co?) bez „w”: oglądam film, oglądam anime.', 'biernik', 8);
      }
    }

    /* z nakładających się wyników zostaje najważniejszy */
    wynik.sort(function (a, b) { return b.waga - a.waga || (b.do - b.od) - (a.do - a.od) || a.od - b.od; });
    var zostaje = [];
    wynik.forEach(function (x) {
      if (!zostaje.some(function (y) { return x.od < y.do && y.od < x.do; })) zostaje.push(x);
    });
    zostaje.sort(function (a, b) { return a.od - b.od; });
    return { bledy: zostaje, styl: styl, slow: T.length, poznane: poznane, nieznane: nieznane, tekst: tekst };
  }

  /* ---------- strona ---------- */
  var Nz, oczekuje = null;
  function lekcja(skrot) {
    if (skrot === 'alfabet') return { href: '#/alfabet', nazwa: 'Alfabet: polskie litery', obrazek: '🔤' };
    var tytul = KURS.analizator.lekcje[skrot], w = null;
    KURS.poziomy.forEach(function (p) {
      p.lekcje.forEach(function (l, i) { if (l.tytul === tytul) w = { href: '#/lekcja/' + p.kod.toLowerCase() + '/' + (i + 1), nazwa: p.kod + ': ' + l.tytul, obrazek: l.obrazek }; });
    });
    return w;
  }
  function ileSlow(t) { return (t.match(new RegExp('[' + LITERY + ']+', 'g')) || []).length; }
  function odmianaLiczby(n, a, b, c) { return n + ' ' + (n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? b : c)); }
  function guzik(klasa, napis, akcja) { var g = Nz.el('button', klasa, napis); g.type = 'button'; g.onclick = akcja; return g; }

  /* cały tekst po poprawkach: wstawiamy pewne poprawki i sprawdzamy jeszcze raz */
  function usunFragment(t, x) { var od = x.od; while (od > 0 && /\s/.test(t.charAt(od - 1))) od--; return t.slice(0, od) + t.slice(x.do); }
  function poprawCaly(tekst) {
    for (var k = 0; k < 4; k++) {
      var b = sprawdz(tekst).bledy.filter(function (x) { return x.usun || x.popraw.length && (x.typ !== 'sprawdz' || x.auto); }), nowy = tekst;
      if (!b.length) break;
      b.sort(function (x, y) { return y.od - x.od; }).forEach(function (x) { nowy = x.usun ? usunFragment(nowy, x) : nowy.slice(0, x.od) + x.popraw[0] + nowy.slice(x.do); });
      if (nowy === tekst) break;
      tekst = nowy;
    }
    return tekst;
  }

  function widok() {
    var MIN = KURS.analizator.minimum, tematy = KURS.analizator.tematy, tresc = Nz.tresc, post = Nz.postepy();
    var stan = post.analizator = post.analizator || { temat: -1, tekst: '' };
    if (oczekuje !== null) { stan.tekst = oczekuje.tekst; stan.temat = -2; stan.wlasny = oczekuje.temat; oczekuje = null; Nz.zapisz(); }
    Nz.tytul('Analizator tekstu');
    tresc.innerHTML = '<h1>🔎 Analizator tekstu</h1><p>Wybierz temat i napisz własny tekst: <strong>co najmniej ' + MIN + ' słów</strong>. Analizator znajdzie błędy gramatyki i odmiany, wyjaśni je i pokaże lekcję, która pomoże.</p>';

    var wybor = Nz.el('div', 'ramka');
    wybor.appendChild(Nz.el('h2', '', '1. O czym chcesz napisać?'));
    var opcje = Nz.el('div', 'opcje');
    var pytania = Nz.el('div');
    function pokazPytania() {
      var t = tematy[stan.temat];
      if (stan.temat === -2) pytania.innerHTML = '';
      else pytania.innerHTML = t ? '<p><strong>Odpowiedz na te pytania:</strong></p><ul>' + t[2].map(function (p) { return '<li>' + Nz.e(p) + '</li>'; }).join('') + '</ul>' : '<p><em>Najpierw wybierz temat.</em></p>';
      Array.prototype.forEach.call(opcje.children, function (b) { var tak = Number(b.dataset.nr) === stan.temat; b.classList.toggle('wybrana', tak); b.setAttribute('aria-pressed', String(tak)); });
      wlasny.hidden = etWlasny.hidden = stan.temat !== -2;
    }
    function wybierz(nr) { stan.temat = nr; Nz.zapisz(); pokazPytania(); licz(); }
    tematy.forEach(function (t, i) { var b = guzik('opcja', t[0] + ' ' + Nz.e(t[1]), function () { wybierz(i); }); b.dataset.nr = i; opcje.appendChild(b); });
    var bw = guzik('opcja', '✏️ Mój temat', function () { wybierz(-2); wlasny.focus(); }); bw.dataset.nr = -2; opcje.appendChild(bw);
    var etWlasny = Nz.el('label', '', 'Jaki to temat?'); etWlasny.htmlFor = 'wlasny-temat';
    var wlasny = Nz.el('input', 'pole'); wlasny.id = 'wlasny-temat'; wlasny.type = 'text'; wlasny.maxLength = 80; wlasny.placeholder = 'na przykład: mój pierwszy dzień w Polsce'; wlasny.value = stan.wlasny || '';
    wlasny.oninput = function () { stan.wlasny = wlasny.value; Nz.zapisz(); licz(); };
    wybor.appendChild(opcje); wybor.appendChild(etWlasny); wybor.appendChild(wlasny); wybor.appendChild(pytania);
    tresc.appendChild(wybor);

    tresc.appendChild(Nz.el('h2', '', '2. Napisz tekst'));
    var pole = Nz.el('textarea', 'pole pole-pisania'); pole.rows = 10; pole.value = stan.tekst; pole.spellcheck = false; pole.placeholder = 'Zacznij pisać tutaj…'; pole.setAttribute('aria-label', 'Twój tekst');
    var licznik = Nz.el('p', 'licznik'), pasek = Nz.el('div', 'analiza-pasek', '<span></span>');
    pasek.setAttribute('aria-hidden', 'true');
    tresc.appendChild(pole); tresc.appendChild(pasek); tresc.appendChild(licznik);
    var start = guzik('przycisk', '🔎 Sprawdź tekst', function () { analizuj(true); });
    tresc.appendChild(start);
    var wyn = Nz.el('div', 'analiza-wynik'); wyn.setAttribute('aria-live', 'polite');
    tresc.appendChild(wyn);
    tresc.appendChild(Nz.el('p', '', '<small>🔒 Twój tekst zostaje na tym urządzeniu. Analizator zna wybrane reguły i słowa, dlatego może nie znaleźć każdego błędu.</small>'));

    function maTemat() { return stan.temat >= 0 || (stan.temat === -2 && (stan.wlasny || '').trim().length > 2); }
    function licz() {
      var n = ileSlow(pole.value);
      pasek.firstChild.style.width = Math.min(100, n / MIN * 100) + '%';
      licznik.textContent = 'Słowa: ' + n + (n < MIN ? ' z ' + MIN + '. Brakuje jeszcze: ' + (MIN - n) + '.' : '. ✅ Możesz sprawdzić tekst.' + (n < 50 ? ' Dłuższy tekst to lepszy trening: spróbuj napisać 50 słów.' : '')) + (maTemat() ? '' : ' Wybierz też temat.');
      start.disabled = n < MIN || !maTemat();
    }
    pole.oninput = function () { stan.tekst = pole.value; stan.sprawdzony = false; Nz.zapisz(); licz(); if (wyn.innerHTML) wyn.innerHTML = ''; };

    function analizuj(przewin) {
      var r = sprawdz(pole.value), b = r.bledy, lekcje = {}, kolej = [];
      if (przewin) {
        var dz = Nz.dzis();
        stan.sprawdzony = true;
        if (stan.punkty !== dz) { stan.punkty = dz; post.dni[dz] = (post.dni[dz] || 0) + 5; }
        Nz.zapisz();
      }
      b.forEach(function (x) { if (!lekcje[x.lekcja]) { lekcje[x.lekcja] = 0; kolej.push(x.lekcja); } lekcje[x.lekcja]++; });
      kolej.sort(function (x, y) { return lekcje[y] - lekcje[x] || (lekcja(x).nazwa.slice(0, 2) < lekcja(y).nazwa.slice(0, 2) ? -1 : 1); });
      wyn.innerHTML = '';
      wyn.appendChild(Nz.el('h2', '', '3. Wynik'));
      var pewne = b.filter(function (x) { return x.typ !== 'sprawdz'; }).length, rady = b.length - pewne;
      if (!b.length && r.styl.length) wyn.appendChild(Nz.el('p', '', '<strong>👏 Nie znalazłem błędów gramatyki, które umiem rozpoznać. ✍️ Mam uwagi o stylu: ' + r.styl.length + '.</strong>'));
      else if (!b.length) wyn.appendChild(Nz.el('div', 'odpowiedz dobra', '👏 Nie znalazłem błędów, które umiem rozpoznać. Przeczytaj tekst jeszcze raz samodzielnie.'));
      else {
        wyn.appendChild(Nz.el('p', '', '<strong>' + (pewne ? '❌ Do poprawy: ' + odmianaLiczby(pewne, 'miejsce', 'miejsca', 'miejsc') + '.' : '👏 Nie widzę pewnych błędów.') + (rady ? ' 🔎 Do sprawdzenia: ' + odmianaLiczby(rady, 'miejsce', 'miejsca', 'miejsc') + '.' : '') + '</strong>'));
        var pl = Nz.el('div', 'ramka analiza-lekcje');
        var pierwsza = lekcja(kolej[0]);
        pl.innerHTML = '<h3>🎓 Zacznij od tej lekcji</h3><p><a class="przycisk" href="' + pierwsza.href + '">' + pierwsza.obrazek + ' ' + Nz.e(pierwsza.nazwa) + '</a></p><p>W tym temacie: ' + odmianaLiczby(lekcje[kolej[0]], 'uwaga', 'uwagi', 'uwag') + '.</p>' +
          (kolej.length > 1 ? '<p><strong>Potem:</strong></p><ul>' + kolej.slice(1).map(function (s) { var x = lekcja(s); return '<li><a href="' + x.href + '">' + x.obrazek + ' ' + Nz.e(x.nazwa) + '</a> (' + lekcje[s] + ')</li>'; }).join('') + '</ul>' : '');
        wyn.appendChild(pl);
        var h = '', k = 0;
        b.forEach(function (x, i) { h += Nz.e(r.tekst.slice(k, x.od)) + '<mark class="analiza-blad' + (x.typ === 'sprawdz' ? ' analiza-rada' : '') + '">' + Nz.e(x.zle) + '<sup>' + (i + 1) + '</sup></mark>'; k = x.do; });
        h += Nz.e(r.tekst.slice(k));
        wyn.appendChild(Nz.el('h3', '', 'Twój tekst'));
        wyn.appendChild(Nz.el('div', 'ramka analiza-tekst', h));
        wyn.appendChild(Nz.el('p', '', '<small>Czerwony kolor: błąd. Żółty kolor: sprawdź to miejsce, bo nie mam pewności.</small>'));
        var caly = poprawCaly(r.tekst);
        if (caly !== r.tekst) {
          wyn.appendChild(Nz.el('h3', '', '✅ Tekst po poprawkach'));
          wyn.appendChild(Nz.el('div', 'ramka analiza-tekst analiza-po', Nz.e(caly)));
          wyn.appendChild(Nz.el('p', '', '<small>Najpierw spróbuj poprawić tekst samodzielnie. Gdy są dwie możliwości, tutaj jest pierwsza z nich. Przeczytaj cały tekst jeszcze raz.</small>'));
          wyn.appendChild(guzik('przycisk drugi', 'Wstaw wszystkie poprawki', function () { pole.value = caly; stan.tekst = caly; Nz.zapisz(); licz(); analizuj(false); }));
        }
        wyn.appendChild(Nz.el('h3', '', 'Dlaczego?'));
        b.forEach(function (x, i) {
          var L = lekcja(x.lekcja), karta = Nz.el('div', 'ramka analiza-karta'), zle = x.zle.length > 90 ? x.zle.slice(0, 80) + '…' : x.zle;
          karta.innerHTML = '<p><strong>' + (i + 1) + '.</strong> ' + (x.typ === 'sprawdz' ? '🔎 <span>' + Nz.e(zle) + '</span>' : (x.usun ? '🔁' : '❌') + ' <s>' + Nz.e(zle) + '</s>') + (x.popraw.length ? ' → ✅ <strong>' + x.popraw.map(Nz.e).join('</strong> albo <strong>') + '</strong>' : '') + '</p><p>💡 ' + Nz.e(x.powod) + '</p><p><a href="' + L.href + '">' + L.obrazek + ' Lekcja: ' + Nz.e(L.nazwa) + '</a></p>';
          x.popraw.forEach(function (p) {
            karta.appendChild(guzik('przycisk drugi maly', 'Wstaw: ' + Nz.e(p), function () {
              pole.value = r.tekst.slice(0, x.od) + p + r.tekst.slice(x.do);
              stan.tekst = pole.value; Nz.zapisz(); licz(); analizuj(false);
            }));
          });
          if (x.usun) karta.appendChild(guzik('przycisk drugi maly', 'Usuń powtórzenie', function () { pole.value = usunFragment(r.tekst, x); stan.tekst = pole.value; stan.sprawdzony = true; Nz.zapisz(); licz(); analizuj(false); }));
          wyn.appendChild(karta);
        });
      }
      if (r.styl.length) {
        wyn.appendChild(Nz.el('h3', '', '✍️ Styl: powtórzenia i budowa tekstu'));
        r.styl.forEach(function (x) {
          var L = lekcja(x.lekcja);
          wyn.appendChild(Nz.el('div', 'ramka analiza-karta', '<p><strong>' + x.ikona + ' ' + Nz.e(x.tytul) + '</strong></p><p>' + Nz.e(x.opis) + '</p><p><a href="' + L.href + '">' + L.obrazek + ' Lekcja: ' + Nz.e(L.nazwa) + '</a></p>'));
        });
      }
      wyn.appendChild(Nz.el('p', '', '<small>Znam ' + r.poznane + ' z ' + r.slow + ' słów w tekście.' + (r.nieznane.length ? ' Tych słów nie sprawdzam: ' + r.nieznane.slice(0, 40).map(Nz.e).join(', ') + (r.nieznane.length > 40 ? '…' : '') + '.' : '') + '</small>'));
      if (przewin && wyn.scrollIntoView) wyn.scrollIntoView();
    }
    pokazPytania(); licz();
    if (stan.sprawdzony && !start.disabled) analizuj(false);
  }

  /* przycisk pod zadaniem w dziale „Pisanie” */
  function przycisk(pole, temat) {
    var p = guzik('przycisk drugi', '🔎 Otwórz w Analizatorze', function () {
      var stary = (Nz.postepy().analizator || {}).tekst || '';
      if (stary.trim() && stary !== pole.value && !window.confirm('W Analizatorze jest już inny tekst. Zastąpić go tym tekstem?')) return;
      oczekuje = { tekst: pole.value, temat: temat }; location.hash = '#/analizator'; });
    return p;
  }

  return {
    ustaw: function (n) { Nz = n; }, widok: widok, przycisk: przycisk, sprawdz: sprawdz, popraw: poprawCaly, lekcja: lekcja,
    baza: function () { przygotuj(); return { formy: formy, leksem: leksem }; },
    /* odmiana na potrzeby okna słowa; nie dopisuje form do Analizatora */
    odmien: { rzeczownik: function (h) { przygotuj(); return odmien(h); }, przymiotnik: function (l) { przygotuj(); return przymiotnik(l); }, czasownik: function (linia) { przygotuj(); return dodajCzasownik(linia, true); } },
    _test: function () { przygotuj(); return { formy: formy, leksem: leksem, bezZnakow: bezZnakow, znane: znane }; }
  };
})();
