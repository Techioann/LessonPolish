/* Site engine: navigation, lesson display, exercises, dictionary and saved progress. */
(function () {
  'use strict';

  var tresc = document.getElementById('tresc');
  var menu = document.getElementById('menu');
  var przyciskMenu = document.querySelector('.przycisk-menu');
  var KLUCZ = 'english-from-a-to-z';
  var NAZWA = 'English from A to Z';
  var alfabetAngielski = 'abcdefghijklmnopqrstuvwxyz';

  /* ---------- tools ---------- */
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
  function porownaj(a, b) { return a.localeCompare(b, 'en'); }
  /* Answers are compared without capital letters, final punctuation and with straight apostrophes. */
  function oczysc(t) {
    return t.trim().replace(/[‘’ʼ]/g, "'").replace(/\s+/g, ' ').toLocaleLowerCase('en').replace(/[.!?]+$/, '');
  }

  /* ---------- progress ---------- */
  function pustePostepy() { return { lekcje: {}, dobre: 0, wszystkie: 0, gwiazdki: {}, powtorki: {}, bledy: [], dni: {}, calosc: false }; }
  var postepy = pustePostepy();
  try {
    var zapis = JSON.parse(localStorage.getItem(KLUCZ));
    if (zapis && zapis.lekcje) Object.keys(zapis).forEach(function (k) { postepy[k] = zapis[k]; });
  } catch (blad) { /* no saved data: start from zero */ }
  function zapisz() {
    try { localStorage.setItem(KLUCZ, JSON.stringify(postepy)); } catch (blad) { /* the browser does not allow saving */ }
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
    return '<div class="pasek" role="img" aria-label="Completed ' + ile + ' of ' + z + '"><i style="width:' + (z ? Math.round(100 * ile / z) : 0) + '%"></i></div>';
  }

  /* ---------- content blocks ---------- */
  function tabela(tytul, naglowki, wiersze) {
    var h = '<h3>' + e(tytul) + '</h3><div class="przewijanie"><table><thead><tr>' +
      naglowki.map(function (n) { return '<th scope="col">' + e(n) + '</th>'; }).join('') + '</tr></thead><tbody>';
    wiersze.forEach(function (w) {
      h += '<tr>' + w.map(function (k) { return '<td>' + e(k) + '</td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }

  function blok(b) {
    var d = el('div', 'blok');
    switch (b[0]) {
      case 't': d.innerHTML = '<p>' + e(b[1]) + '</p>'; break;
      case 'w': d.innerHTML = '<div class="wskazowka">💡 <strong>Tip:</strong> ' + e(b[1]) + '</div>'; break;
      case 'u': d.innerHTML = '<div class="uwaga">⚠️ <strong>Careful:</strong> ' + e(b[1]) + '</div>'; break;
      case 'k': d.innerHTML = '<div class="siatka mala">' + b[1].map(function (k) {
        return '<div class="kafel"><span class="ikona" aria-hidden="true">' + e(k[0]) + '</span><strong>' + e(k[1]) + '</strong><small>' + e(k[2]) + '</small></div>';
      }).join('') + '</div>'; break;
      case 'tab': d.innerHTML = tabela(b[1], b[2], b[3]); break;
      case 'd': d.innerHTML = '<h3>💬 Conversation</h3>' + b[1].map(function (k) {
        return '<div class="dymek"><span class="twarz" aria-hidden="true">' + e(k[0]) + '</span><div><b>' + e(k[1]) + '</b>' + e(k[2]) + '</div></div>';
      }).join(''); break;
      case 'p': d.innerHTML = '<h3>📝 Examples</h3><ul class="przyklady">' + b[1].map(function (p) { return '<li>' + e(p) + '</li>'; }).join('') + '</ul>'; break;
      case 'z': d.innerHTML = '<div class="zdanie">' + b[1].map(function (s) {
        var kolor = s[2] ? ' style="--kolor: var(--' + s[2] + ')"' : '';
        return '<div class="klocek"' + kolor + '><b>' + e(s[0]) + '</b><small>' + e(s[1]) + '</small></div>';
      }).join('') + '</div>'; break;
      case 'os': d.innerHTML = '<div class="os">' + b[1].map(function (o) {
        return '<div style="--kolor:' + o[2] + '"><strong>' + e(o[0]) + '</strong><br>' + e(o[1]) + '</div>';
      }).join('') + '</div>'; break;
    }
    return d;
  }

  /* English has no special letters. The function stays so that old calls keep working: it returns an empty box. */
  function dodatkoweZnaki() { return el('div'); }

  /* ---------- exercises ---------- */
  /* Wrong answers go into the mistakes notebook; correct answers remove them. */
  function zeszyt(c, dobrze) {
    var klucz = JSON.stringify(c);
    postepy.bledy = postepy.bledy.filter(function (x) { return JSON.stringify(x) !== klucz; });
    if (!dobrze) postepy.bledy = postepy.bledy.concat([c]).slice(-40);
  }

  /* poOdpowiedzi(isCorrect) is called only once — at the first attempt. */
  function cwiczenie(c, nr, poOdpowiedzi) {
    var d = el('div', 'cwiczenie');
    var info = el('div', 'odpowiedz');
    info.setAttribute('aria-live', 'polite');
    var ocenione = false;
    function ocen(dobrze, tekst) {
      info.className = 'odpowiedz ' + (dobrze ? 'dobra' : 'zla');
      info.textContent = tekst;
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
          ocen(dobrze, dobrze ? '✅ Great!' : '❌ The correct answer: ' + c[2]);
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
      pole.setAttribute('autocapitalize', 'off');
      pole.setAttribute('aria-label', 'Your answer');
      pole.placeholder = 'Type your answer';
      var guzik = el('button', 'przycisk', 'Check');
      guzik.type = 'submit';
      formularz.appendChild(pole);
      formularz.appendChild(guzik);
      formularz.onsubmit = function (zd) {
        zd.preventDefault();
        var moja = oczysc(pole.value);
        if (!moja) { info.className = 'odpowiedz'; info.textContent = 'Type an answer first.'; return; }
        var dobre = c[2].split('|').map(oczysc);
        var dobrze = dobre.indexOf(moja) >= 0;
        pole.style.borderColor = dobrze || (window.DODATKI && DODATKI.literowka(moja, dobre)) ? 'var(--dobrze)' : 'var(--zle)';
        var literowka = !dobrze && window.DODATKI ? DODATKI.literowka(moja, dobre) : null;
        if (literowka) ocen(true, '✅ Almost! Watch the spelling: ' + literowka);
        else if (dobrze) ocen(true, '✅ Very good!');
        else ocen(false, '❌ The correct answer: ' + c[2].replace(/\|/g, ' or '));
      };
      d.appendChild(formularz);
    }

    if (c[0] === 'z') {
      d.appendChild(el('p', '', '🧩 ' + e(przed) + 'Put the words in order to make a sentence.'));
      var ulozone = el('div', 'ulozone');
      var zapas = el('div', 'opcje');
      /* after the “|” sign there can be other correct word orders */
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
            if (warianty.indexOf(moje) >= 0) ocen(true, '✅ Perfect: ' + moje);
            else ocen(false, '❌ Model sentence: ' + wzorcowe + ' (click a word to take it back and try again)');
          }
        };
        zapas.appendChild(p);
      });
      d.appendChild(ulozone);
      d.appendChild(zapas);
    }

    if (c[0] === 'pary') {
      d.appendChild(el('p', '', '🔗 ' + e(przed) + 'Match the pairs.'));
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
          if (!wybrany) { info.className = 'odpowiedz'; info.textContent = 'First choose an item on the left.'; return; }
          if (wybrany.dataset.klucz === para[1]) {
            [wybrany, p].forEach(function (x) { x.classList.remove('wybrana'); x.classList.add('dobra'); x.disabled = true; });
            wybrany = null;
            zostalo--;
            if (!zostalo) ocen(!pomylki, pomylki ? '✅ All matched. Mistakes: ' + pomylki : '✅ No mistakes!');
          } else {
            pomylki++;
            wybrany.classList.add('zla');
            info.className = 'odpowiedz zla';
            info.textContent = '❌ That is not a pair. Try again.';
          }
        };
        prawa.appendChild(p);
      });
      siatka.appendChild(lewa);
      siatka.appendChild(prawa);
      d.appendChild(siatka);
    }

    d.appendChild(info);
    return d;
  }

  /* ---------- views ---------- */
  function tytulKarty(t) { document.title = t ? t + ' · ' + NAZWA : NAZWA; }

  function kafelPoziomu(p) {
    var ile = ileZaliczonych(p);
    return '<a class="kafel" href="#/poziom/' + p.kod.toLowerCase() + '"><span class="ikona" aria-hidden="true">' + p.obrazek + '</span>' +
      '<span class="odznaka" style="background:' + p.kolor + '">' + p.kod + '</span><strong>' + e(p.nazwa) + '</strong><small>' + e(p.opis) + '</small>' +
      pasek(ile, p.lekcje.length) + '<small>Lessons completed: ' + ile + ' of ' + p.lekcje.length + '</small></a>';
  }

  function slowoDnia() {
    var dzien = Math.floor(Date.now() / 86400000);
    return KURS.slownik[dzien % KURS.slownik.length];
  }

  /* How many days in a row you studied and how many tasks you did today (goal: 20). */
  function seria() {
    var d = NAUKA.dzis(), dzisiaj = postepy.dni[d] || 0, ile = 0;
    for (var x = dzisiaj ? d : d - 1; postepy.dni[x]; x--) ile++;
    var czeka = NAUKA.doPowtorki().length;
    return '<div class="siatka"><div class="kafel"><span class="ikona" aria-hidden="true">🔥</span><strong>Streak: ' + ile + (ile === 1 ? ' day' : ' days') + '</strong><small>Study every day to make it grow.</small></div>' +
      '<div class="kafel"><span class="ikona" aria-hidden="true">🎯</span><strong>Today’s goal: ' + Math.min(dzisiaj, 20) + ' of 20 tasks</strong>' + pasek(Math.min(dzisiaj, 20), 20) + '</div>' +
      '<a class="kafel" href="#/powtorki"><span class="ikona" aria-hidden="true">🔁</span><strong>Words to review: ' + czeka + '</strong><small>Mistakes notebook: ' + postepy.bledy.length + '</small></a></div>';
  }

  function widokStart() {
    var s = slowoDnia();
    var lekcji = KURS.poziomy.reduce(function (a, p) { return a + p.lekcje.length; }, 0);
    tresc.innerHTML =
      '<section class="baner"><h1>Learn English from A to Z</h1>' +
      '<p>Clear explanations, colourful tables, conversations and exercises. From your first “hello” to confident, natural English — everything in English.</p>' +
      '<a class="przycisk" href="#/alfabet">Start with the alphabet</a><a class="przycisk drugi" href="#/test">Check your level</a></section>' +
      seria() + '<h2>Your road: from A1 to C2</h2><div class="siatka">' + KURS.poziomy.map(kafelPoziomu).join('') + '</div>' +
      '<h2>Word of the day</h2><div class="ramka haslo"><span class="ikona" aria-hidden="true">' + s.obrazek + '</span><div><h3>' + e(s.haslo) + '</h3>' +
      '<p>' + e(s.definicja) + '</p><p><em>“' + e(s.przyklad) + '”</em></p></div></div>' +
      '<h2>What will you find here?</h2><div class="siatka">' +
      [['#/poziomy', '🎓', lekcji + ' lessons', 'with conversations, tables and exercises'],
        ['#/slownik', '📖', 'Dictionary: ' + KURS.slownik.length + ' entries', 'each with a definition and an example'],
        ['#/gramatyka', '🧩', 'Grammar in colour', 'tenses, word order, articles and more'],
        ['#/odmiana', '🧮', 'Verb tables', 'see every verb form at a glance'],
        ['#/feed', '🎬', 'Feed', 'swipe up: a new card every time'],
        ['#/czytanie', '📚', 'Reading', 'short texts: click a word and add it to your flashcards'],
        ['#/pisanie', '✍️', 'Writing', 'a small daily task with a checklist'],
        ['#/bledy', '⚠️', 'Common mistakes', 'see the wrong sentence, then the right one'],
        ['#/cwiczenia', '🎯', 'Practice', 'flashcards, vocabulary quiz and verb drills']].map(function (k) {
        return '<a class="kafel" href="' + k[0] + '"><span class="ikona" aria-hidden="true">' + k[1] + '</span><strong>' + k[2] + '</strong><small>' + k[3] + '</small></a>';
      }).join('') + '</div>';
  }

  function widokAlfabet() {
    tytulKarty('Alphabet');
    var h = '<h1>🔤 The English alphabet</h1><p>The English alphabet has <strong>26 letters</strong>: <strong>5 vowels</strong> (a, e, i, o, u — shown in colour) and <strong>21 consonants</strong>. The letter <strong>y</strong> is a consonant at the start of a word (<em>yes</em>) but works like a vowel in words such as <em>my</em> and <em>gym</em>. Every letter has a capital form and a small form.</p>';
    h += '<div class="litery">' + KURS.alfabet.map(function (l) {
      var samogloska = KURS.samogloski.indexOf(l[0]) >= 0 ? ' polska' : '';
      return '<div class="litera' + samogloska + '"><b>' + l[0].toLocaleUpperCase('en') + ' ' + l[0] + '</b><span aria-hidden="true">' + l[2] + '</span><small>' + e(l[1]) + '</small></div>';
    }).join('') + '</div>';
    h += '<h2>Vowels and consonants</h2><div class="ramka"><p><strong>Vowels (5 letters):</strong> ' + KURS.samogloski.join(', ') + '</p><p><strong>Consonants (21 letters):</strong> ' +
      KURS.alfabet.map(function (l) { return l[0]; }).filter(function (l) { return KURS.samogloski.indexOf(l) < 0; }).join(', ') + '</p></div>';
    h += '<h2>Letter teams</h2><p>Some letters often work together as a team. Two letters can make one unit of spelling, so keep them together when you read and write.</p><div class="litery">' + KURS.dwuznaki.map(function (d) {
      return '<div class="litera"><b>' + d[0] + '</b><span aria-hidden="true">' + d[2] + '</span><small>' + e(d[1]) + '</small></div>';
    }).join('') + '</div>';
    h += '<h2>Spelling in pictures</h2><div class="siatka">' + KURS.ortografia.map(function (o) {
      return '<div class="kafel"><strong>' + e(o.tytul) + '</strong><ul>' + o.zasady.map(function (z) { return '<li>' + e(z) + '</li>'; }).join('') +
        '</ul><div class="opcje">' + o.slowa.map(function (s) { return '<span class="odznaka">' + e(s) + '</span>'; }).join('') + '</div></div>';
    }).join('') + '</div><h2>Alphabet exercises</h2>';
    tresc.innerHTML = h;
    [['w', 'How many letters are in the English alphabet?', '26', '24', '28'],
      ['w', 'Which letter comes after “m”?', 'n', 'l', 'o'],
      ['w', 'Which of these letters is a vowel?', 'e', 't', 'k'],
      ['w', 'Which word begins with a letter team (two letters that work together)?', 'ship', 'sun', 'cat'],
      ['u', 'The letter after “q” is ___.', 'r'],
      ['u', 'Missing letter: ba___ana (a yellow fruit)', 'n'],
      ['w', 'Correct spelling:', 'receive', 'recieve', 'receeve'],
      ['w', 'Correct spelling:', 'separate', 'seperate', 'separete'],
      ['pary', [['A', 'a'], ['B', 'b'], ['G', 'g'], ['Q', 'q'], ['Z', 'z']]],
      ['w', 'Which words are in alphabetical order?', 'ant, bee, cat', 'bee, ant, cat', 'cat, bee, ant']
    ].forEach(function (c, i) { tresc.appendChild(cwiczenie(c, i + 1)); });
  }

  function widokPoziomy() {
    tytulKarty('Lessons');
    tresc.innerHTML = '<h1>🎓 Lessons from A1 to C2</h1><p>Choose your level. Not sure which one? <a href="#/test">Take the level test</a>.</p><div class="siatka">' +
      KURS.poziomy.map(kafelPoziomu).join('') + '</div>';
  }

  function widokGramatyka() {
    tytulKarty('Grammar');
    tresc.innerHTML = '<h1>🧩 Grammar in colour</h1><h2>The colours of a sentence</h2><p>Every part of a sentence has its own colour on the whole site.</p><div class="siatka">' +
      KURS.role.map(function (p) {
        return '<div class="kafel" style="border-top:8px solid var(--' + p[0] + ')"><span class="odznaka" style="background:var(--' + p[0] + ');color:#fff">' + e(p[1]) + '</span><strong>' + e(p[2]) + '</strong><small>' + e(p[3]) + '</small><small><em>' + e(p[4]) + '</em></small></div>';
      }).join('') + '</div><div class="ramka"><h2>🧮 Verb tables</h2><p>Colourful tables with examples in sentences. You can cover the forms and test yourself.</p><a class="przycisk" href="#/odmiana">Open the verb tables</a></div>';
    KURS.gramatyka.forEach(function (t) {
      tresc.appendChild(el('h2', '', t.obrazek + ' ' + e(t.tytul)));
      t.bloki.forEach(function (b) { tresc.appendChild(blok(b)); });
    });
  }

  function widokSlownik() {
    tytulKarty('Dictionary');
    var tematy = [];
    KURS.slownik.forEach(function (h) { if (tematy.indexOf(h.temat) < 0) tematy.push(h.temat); });
    var litera = '';
    tresc.innerHTML = '<h1>📖 A dictionary for learners of English</h1><p>Entries in the dictionary: <strong>' + KURS.slownik.length + '</strong>. Every word has a simple English definition and an example.</p>' +
      '<div class="filtry"><input id="szukaj" class="pole" type="search" placeholder="Search for a word or meaning…" aria-label="Search the dictionary">' +
      '<select id="temat" class="pole" aria-label="Topic"><option value="">All topics</option>' + tematy.map(function (t) { return '<option>' + e(t) + '</option>'; }).join('') + '</select>' +
      '<select id="stopien" class="pole" aria-label="Level"><option value="">All levels</option>' + KURS.poziomy.map(function (p) { return '<option>' + p.kod + '</option>'; }).join('') + '</select></div>' +
      '<div class="indeks" id="indeks"></div><p id="licznik" aria-live="polite"></p><div class="siatka" id="hasla"></div><div id="wiecej"></div>';
    var szukaj = document.getElementById('szukaj'), temat = document.getElementById('temat'), stopien = document.getElementById('stopien');
    var indeks = document.getElementById('indeks'), ile = 60;
    var litery = alfabetAngielski.split('').filter(function (l) {
      return KURS.slownik.some(function (h) { return h.haslo.charAt(0).toLocaleLowerCase('en') === l; });
    });
    [''].concat(litery).forEach(function (l) {
      var p = el('button', l === '' ? 'aktywny' : '', l === '' ? 'All' : l.toLocaleUpperCase('en'));
      p.type = 'button';
      p.onclick = function () {
        litera = l; ile = 60;
        Array.prototype.forEach.call(indeks.children, function (x) { x.classList.toggle('aktywny', x === p); });
        rysuj();
      };
      indeks.appendChild(p);
    });
    function rysuj() {
      var fraza = oczysc(szukaj.value);
      var wynik = KURS.slownik.filter(function (h) {
        return (!temat.value || h.temat === temat.value) && (!stopien.value || h.poziom === stopien.value) &&
          (!litera || h.haslo.charAt(0).toLocaleLowerCase('en') === litera) &&
          (!fraza || (h.haslo + ' ' + h.definicja + ' ' + h.formy).toLocaleLowerCase('en').indexOf(fraza) >= 0);
      }).sort(function (a, b) { return porownaj(a.haslo, b.haslo); });
      if (fraza) {
        /* entries that start with the searched text come first */
        var poczatek = function (h) { return h.haslo.toLocaleLowerCase('en').indexOf(fraza) === 0 ? 0 : 1; };
        wynik.sort(function (a, b) { return poczatek(a) - poczatek(b); });
      }
      document.getElementById('licznik').textContent = wynik.length ? 'Found: ' + wynik.length : 'No such entry. Try another word.';
      document.getElementById('hasla').innerHTML = wynik.slice(0, ile).map(function (h) {
        return '<article class="kafel haslo"><span class="ikona" aria-hidden="true">' + h.obrazek + '</span><div><h3>' + e(h.haslo) + '</h3>' +
          '<p class="gram">' + e(h.czesc) + (h.formy ? ' · ' + e(h.formy) : '') + ' · ' + h.poziom + '</p><p>' + e(h.definicja) + '</p><p><em>“' + e(h.przyklad) + '”</em></p></div></article>';
      }).join('');
      var wiecej = document.getElementById('wiecej');
      wiecej.innerHTML = '';
      if (wynik.length > ile) {
        var p = el('button', 'przycisk', 'Show more');
        p.type = 'button';
        p.onclick = function () { ile += 60; rysuj(); };
        wiecej.appendChild(p);
      }
    }
    szukaj.oninput = temat.onchange = stopien.onchange = function () { ile = 60; rysuj(); };
    rysuj();
  }

  function widokCwiczenia() {
    tytulKarty('Practice');
    tresc.innerHTML = '<h1>🎯 Practice</h1><div class="filtry"><label for="zakres">Vocabulary level: </label><select id="zakres" class="pole"><option value="">All</option>' +
      KURS.poziomy.map(function (p) { return '<option>' + p.kod + '</option>'; }).join('') + '</select></div>' +
      '<h2>🃏 Flashcards</h2><p>Read the definition, guess the word and click the card.</p><div id="fiszki"></div>' +
      '<h2>❓ Vocabulary quiz</h2><div id="quiz"></div><h2>🔁 Verb forms</h2><div id="odmiana"></div>';
    var zakres = document.getElementById('zakres');
    function pula() { return KURS.slownik.filter(function (h) { return !zakres.value || h.poziom === zakres.value; }); }

    function fiszka() {
      var miejsce = document.getElementById('fiszki');
      var h = potasuj(pula())[0];
      var odkryta = false;
      miejsce.innerHTML = '';
      var karta = el('button', 'fiszka', '<span class="duza" aria-hidden="true">' + h.obrazek + '</span><span>' + e(h.definicja) + '</span><small>Click to reveal the word</small>');
      karta.type = 'button';
      karta.onclick = function () {
        odkryta = !odkryta;
        karta.innerHTML = odkryta
          ? '<span class="duza" aria-hidden="true">' + h.obrazek + '</span><strong>' + e(h.haslo) + '</strong><small>' + e(h.czesc + (h.formy ? ' · ' + h.formy : '')) + '</small><span>“' + e(h.przyklad) + '”</span>'
          : '<span class="duza" aria-hidden="true">' + h.obrazek + '</span><span>' + e(h.definicja) + '</span><small>Click to reveal the word</small>';
      };
      var dalej = el('button', 'przycisk', 'Next card');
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
      miejsce.appendChild(cwiczenie(['w', 'Which word matches this definition: “' + h.definicja + '”?'].concat(wybrane.map(function (x) { return x.haslo; })), 0));
      var dalej = el('button', 'przycisk', 'Next question');
      dalej.type = 'button';
      dalej.onclick = quiz;
      miejsce.appendChild(dalej);
    }

    function formy() {
      var miejsce = document.getElementById('odmiana');
      var cz = potasuj(KURS.czasowniki.filter(function (x) { return x.nazwa !== 'can'; }))[0];
      var czasy = Object.keys(cz.formy);
      var czas = czasy[Math.floor(Math.random() * czasy.length)];
      var i = Math.floor(Math.random() * KURS.osoby.length);
      miejsce.innerHTML = '';
      miejsce.appendChild(cwiczenie(['u', cz.obrazek + ' Verb “' + cz.nazwa + '”, ' + czas.toLowerCase() + ': ' + KURS.osoby[i][1] + ' ___ (type the verb form only)', cz.formy[czas][i]], 0));
      var dalej = el('button', 'przycisk', 'Next verb');
      dalej.type = 'button';
      dalej.onclick = formy;
      miejsce.appendChild(dalej);
    }

    zakres.onchange = function () { fiszka(); quiz(); };
    fiszka();
    quiz();
    formy();
  }

  function widokTest() {
    tytulKarty('Level test');
    var ZAMKNIETE = 6, OTWARTE = 4;
    var kody = KURS.poziomy.map(function (p) { return p.kod; });
    var pytania = [];
    kody.forEach(function (kod) {
      var baza = KURS.test[kod];
      potasuj(baza.z).slice(0, ZAMKNIETE).forEach(function (q) { pytania.push({ poziom: kod, otwarte: false, tresc: q[0], dobra: q[1], opcje: potasuj(q.slice(1)) }); });
      potasuj(baza.o).slice(0, OTWARTE).forEach(function (q) { pytania.push({ poziom: kod, otwarte: true, tresc: q[0], dobra: q[1] }); });
    });
    tresc.innerHTML = '<h1>🧭 Level test</h1><div class="ramka"><p><strong>' + pytania.length + ' questions, from very easy to very difficult:</strong> closed (choose an answer) and open (type it yourself). Plan about 25 minutes.</p>' +
      '<ul><li>Do not use a dictionary or the lessons.</li><li>Do not guess — if you do not know the answer, choose “I don’t know” or leave the box empty.</li><li>In open questions, spelling counts, but capital letters do not.</li><li>You will see the result and the correct answers only at the end.</li></ul></div>';

    var formularz = el('form');
    formularz.noValidate = true;
    pytania.forEach(function (q, n) {
      var d = el('fieldset', 'cwiczenie pytanie-testu');
      d.appendChild(el('legend', '', 'Question ' + (n + 1) + ' of ' + pytania.length + (q.otwarte ? ' · open ✏️' : ' · closed ☑️')));
      if (q.otwarte) {
        var etykieta = el('label', '', e(q.tresc));
        etykieta.htmlFor = 'odp' + n;
        var pole = el('input', 'pole');
        pole.type = 'text';
        pole.id = 'odp' + n;
        pole.autocomplete = 'off';
        pole.spellcheck = false;
        pole.setAttribute('autocapitalize', 'off');
        pole.placeholder = 'Type your answer';
        d.appendChild(etykieta);
        d.appendChild(pole);
        q.pole = pole;
      } else {
        d.appendChild(el('p', '', e(q.tresc)));
        q.opcje.concat('I don’t know').forEach(function (o) {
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
    var koniec = el('button', 'przycisk', 'Finish the test and show my result');
    koniec.type = 'submit';
    formularz.appendChild(uwaga);
    formularz.appendChild(koniec);
    var wynik = el('div');
    wynik.setAttribute('aria-live', 'polite');
    var potwierdzone = false;

    function mojaOdpowiedz(q) {
      if (q.otwarte) return q.pole.value.trim();
      var zaznaczona = q.ramka.querySelector('input:checked');
      return zaznaczona && zaznaczona.value !== 'I don’t know' ? zaznaczona.value : '';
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
        uwaga.textContent = 'Questions without an answer: ' + puste + '. Fill them in or click again to finish.';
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
          bledy += '<li><strong>' + (n + 1) + '. (' + q.poziom + ')</strong> ' + e(q.tresc) + '<br>Your answer: <em>' + e(moja || 'none') +
            '</em><br>Correct: <strong>' + e(q.dobra.replace(/\|/g, ' or ')) + '</strong></li>';
        }
        q.ramka.classList.add(dobrze ? 'dobrze' : 'zle');
        q.ramka.disabled = true;
      });
      /* A level is passed with at least 8 of 10 points, including at least 2 of the 4 open questions.
         A level with gaps (at least 6 of 10) does not stop you if the next level is passed. */
      function zdany(i) { return i < kody.length && punkty[kody[i]] >= 8 && otwarte[kody[i]] >= 2; }
      var osiagniety = -1, luki = [], czekajace = [];
      for (var i = 0; i < kody.length; i++) {
        if (zdany(i)) { osiagniety = i; luki = luki.concat(czekajace); czekajace = []; }
        else if (punkty[kody[i]] >= 6 && zdany(i + 1)) czekajace.push(kody[i]);
        else break;
      }
      var cel = luki.length ? kody.indexOf(luki[0]) : Math.min(osiagniety + 1, kody.length - 1);
      var nastepny = KURS.poziomy[cel];
      var naglowek = osiagniety >= 0 ? '🎓 Your level: ' + kody[osiagniety] : '🌱 You are at the beginning of the road — level A1 is ahead of you.';
      var rada = luki.length ? 'You have gaps at level: ' + luki.join(', ') + '. Fill them in first.'
        : osiagniety === kody.length - 1 ? 'You passed every level. Keep practising C2.'
        : 'Start learning from level ' + nastepny.kod + ' — ' + nastepny.nazwa + '.';
      var wiersze = KURS.poziomy.map(function (p) {
        var ok = punkty[p.kod] >= 8 && otwarte[p.kod] >= 2;
        var stan = ok ? '✅ yes' : luki.indexOf(p.kod) >= 0 ? '⚠️ with gaps' : '❌ no';
        return '<tr><td><strong>' + p.kod + '</strong></td><td>' + punkty[p.kod] + ' of ' + (ZAMKNIETE + OTWARTE) + '</td><td>' + otwarte[p.kod] + ' of ' + OTWARTE + '</td><td>' + stan + '</td></tr>';
      }).join('');
      wynik.innerHTML = '<div class="ramka"><p class="wynik">' + naglowek + '</p><p>' + e(rada) + '</p>' +
        '<div class="przewijanie"><table><thead><tr><th>Level</th><th>Points</th><th>Open questions</th><th>Passed? (min. 8 points, 2 open)</th></tr></thead><tbody>' + wiersze + '</tbody></table></div>' +
        '<p><small>The test checks grammar and vocabulary. It does not test speaking, listening or longer writing, so the result is only a guide.</small></p>' +
        '<a class="przycisk" href="#/poziom/' + nastepny.kod.toLowerCase() + '">Go to the ' + nastepny.kod + ' lessons</a>' + DODATKI.polecone(nastepny.kod) + '</div>' +
        (bledy ? '<h2>🔎 Your mistakes</h2><ul class="przyklady">' + bledy + '</ul>' : '');
      var znow = el('button', 'przycisk drugi', 'Take a new test');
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
    tytulKarty('Progress');
    var razem = 0, zrobione = 0;
    KURS.poziomy.forEach(function (p) { razem += p.lekcje.length; zrobione += ileZaliczonych(p); });
    var procent = postepy.wszystkie ? Math.round(100 * postepy.dobre / postepy.wszystkie) : 0;
    tresc.innerHTML = '<h1>🏆 Your progress</h1><div class="siatka">' +
      [['📚', zrobione + ' of ' + razem, 'lessons completed'], ['✅', String(postepy.dobre), 'correct answers'], ['📝', String(postepy.wszystkie), 'tasks solved'], ['🎯', procent + '%', 'accuracy']].map(function (k) {
        return '<div class="kafel"><span class="ikona" aria-hidden="true">' + k[0] + '</span><strong class="wynik">' + k[1] + '</strong><small>' + k[2] + '</small></div>';
      }).join('') + '</div>' + DODATKI.wykres() +
      KURS.poziomy.map(function (p) {
        return '<h3>' + p.obrazek + ' ' + p.kod + ' — ' + e(p.nazwa) + ': ' + ileZaliczonych(p) + ' of ' + p.lekcje.length + '</h3>' + pasek(ileZaliczonych(p), p.lekcje.length);
      }).join('') +
      '<p>Your progress is saved only in this browser.</p>';
    var zeruj = el('button', 'przycisk drugi', 'Delete my progress');
    zeruj.type = 'button';
    zeruj.onclick = function () {
      if (!zeruj.dataset.pewnie) {
        zeruj.dataset.pewnie = '1';
        zeruj.textContent = 'Are you sure? Click again. This cannot be undone.';
        return;
      }
      postepy = pustePostepy();
      zapisz();
      pokaz();
    };
    tresc.appendChild(zeruj);
  }

  function widokBrak() {
    tytulKarty('Page not found');
    tresc.innerHTML = '<h1>🧐 There is no such page</h1><p><a class="przycisk" href="#/">Back to the start</a></p>';
  }

  /* ---------- navigation ---------- */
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
    else if (dzial === 'gramatyka') widokGramatyka();
    else if (dzial === 'odmiana') ODMIANA.widok(tresc, tytulKarty);
    else if (dzial === 'slownik') widokSlownik();
    else if (dzial === 'cwiczenia') widokCwiczenia();
    else if (dzial === 'test') widokTest();
    else if (dzial === 'postepy') widokPostepy();
    else if (FEED.obsluz(dzial) || DODATKI.obsluz(dzial, czesci)) { /* reading, writing, common mistakes */ }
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
    el: el, e: e, potasuj: potasuj, oczysc: oczysc, polskieZnaki: dodatkoweZnaki, blok: blok, cwiczenie: cwiczenie,
    policz: policz, zapisz: zapisz, postepy: function () { return postepy; }, znajdzPoziom: znajdzPoziom,
    tytul: tytulKarty, brak: widokBrak, tresc: tresc, dzis: function () { return NAUKA.dzis(); }
  };
  NAUKA.ustaw(narzedzia);
  DODATKI.ustaw(narzedzia);
  FEED.ustaw(narzedzia);
  window.addEventListener('hashchange', pokaz);
  pokaz();
})();
