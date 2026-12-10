/* 32 litery polskiego alfabetu: [mała litera, przykładowe słowo, obrazek] */
KURS.alfabet = [
  ['a', 'arbuz', '🍉'], ['ą', 'wąż', '🐍'], ['b', 'banan', '🍌'], ['c', 'cytryna', '🍋'], ['ć', 'ćma', '🦋'],
  ['d', 'dom', '🏠'], ['e', 'ekran', '🖥️'], ['ę', 'gęś', '🪿'], ['f', 'foka', '🦭'], ['g', 'góra', '⛰️'],
  ['h', 'herbata', '🍵'], ['i', 'igła', '🪡'], ['j', 'jabłko', '🍎'], ['k', 'kot', '🐈'], ['l', 'lew', '🦁'],
  ['ł', 'łódź', '🛶'], ['m', 'mleko', '🥛'], ['n', 'nos', '👃'], ['ń', 'koń', '🐎'], ['o', 'okno', '🪟'],
  ['ó', 'ołówek', '✏️'], ['p', 'pies', '🐕'], ['r', 'ryba', '🐟'], ['s', 'słońce', '☀️'], ['ś', 'ślimak', '🐌'],
  ['t', 'tort', '🎂'], ['u', 'ul', '🐝'], ['w', 'woda', '💧'], ['y', 'dym', '💨'], ['z', 'zegar', '🕰️'],
  ['ź', 'źrebak', '🐴'], ['ż', 'żaba', '🐸']
];

/* Dwuznaki i trójznak: dwie lub trzy litery zapisywane jako jedna całość. */
KURS.dwuznaki = [
  ['ch', 'chleb', '🍞'], ['cz', 'czapka', '🧢'], ['dz', 'dzwon', '🔔'], ['dź', 'dźwig', '🏗️'],
  ['dż', 'dżem', '🍓'], ['rz', 'rzeka', '🏞️'], ['sz', 'szalik', '🧣']
];

KURS.samogloski = ['a', 'ą', 'e', 'ę', 'i', 'o', 'ó', 'u', 'y'];

KURS.ortografia = [
  {
    tytul: 'Kiedy piszemy „ó”?',
    zasady: [
      'Gdy „ó” wymienia się na „o”, „e” lub „a”: stół — stoły, pióro — pierze, skrócić — skracać.',
      'W zakończeniach -ów, -ówka, -ówna: domów, Kraków, kartkówka.',
      'Wyjątki z „u” w zakończeniach: skuwka, zasuwka, wsuwka.'
    ],
    slowa: ['wóz — wozy', 'lód — lody', 'róg — rogi', 'mróz — mrozy']
  },
  {
    tytul: 'Kiedy piszemy „u”?',
    zasady: [
      'W zakończeniach -un, -unek, -uchna, -uszek, -utki, -ulec: opiekun, rysunek, córuchna, kwiatuszek, malutki, hamulec.',
      'W formach czasowników typu -uję, -ujesz: rysuję, pracujesz.',
      'Na końcu wielu wyrazów: domu, kotu.'
    ],
    slowa: ['rysunek', 'pracuję', 'maluszek', 'biegun']
  },
  {
    tytul: 'Kiedy piszemy „rz”?',
    zasady: [
      'Gdy „rz” wymienia się na „r”: morze — morski, dworzec — dworce, lekarz — lekarski.',
      'Po spółgłoskach b, p, d, t, g, k, ch, j, w: brzeg, przód, drzewo, trzy, grzyb, krzesło, chrzan, spojrzeć, wrzesień.',
      'Wyjątki z „sz” po tych literach: pszczoła, pszenica, kształt, bukszpan i stopień wyższy: lepszy, większy.',
      'W zakończeniach -arz, -erz: kucharz, rycerz.'
    ],
    slowa: ['rzeka', 'drzewo', 'przyjaciel', 'marynarz']
  },
  {
    tytul: 'Kiedy piszemy „ż”?',
    zasady: [
      'Gdy „ż” wymienia się na „g”, „dz”, „h”, „z”, „ź”, „s”: nóżka — noga, pieniążek — pieniądz, drużyna — druh, każę — kazać.',
      'Po literach l, ł, n, r: ulżyć, łże, oranżada, rżeć.',
      'W cząstce -że i w słowach: żaba, żółw, życie, już, każdy.'
    ],
    slowa: ['książka — księga', 'wstążka — wstęga', 'żółty', 'róża']
  },
  {
    tytul: 'Kiedy piszemy „ch”, a kiedy „h”?',
    zasady: [
      '„ch” piszemy, gdy wymienia się na „sz”: mucha — muszka, ucho — uszy, suchy — susza.',
      '„ch” piszemy zwykle po „s”: schody, schab. Także na końcu większości wyrazów: dach, groch. Wyjątek: druh.',
      '„h” piszemy, gdy wymienia się na „g”, „z”, „ż”: wahać się — waga, błahy — błazen, druh — drużyna.',
      'Przez „h”: herbata, hotel, historia, hałas, honor.'
    ],
    slowa: ['chleb', 'chmura', 'herbata', 'hamak']
  },
  {
    tytul: 'Pisownia „nie”',
    zasady: [
      'Z czasownikami osobno: nie wiem, nie idę.',
      'Z rzeczownikami i przymiotnikami razem: nieprawda, niedobry.',
      'Z imiesłowami przymiotnikowymi razem (zasada od 2026 roku): niepalący, nienapisany.',
      'Z liczebnikami i większością zaimków osobno: nie dwa, nie ja. Razem np.: niektórzy, niejeden.'
    ],
    slowa: ['nie mam', 'nieładny', 'niepijący', 'nie trzy']
  },
  {
    tytul: 'Wielka litera',
    zasady: [
      'Na początku zdania, w imionach i nazwiskach: Anna Kowalska.',
      'W nazwach państw, miast, narodów: Polska, Warszawa, Polak.',
      'W nazwach mieszkańców miast, wsi i dzielnic (zasada od 2026 roku): Krakowianin, Warszawianka.',
      'Dni tygodnia i miesiące piszemy małą literą: poniedziałek, maj.',
      'Przymiotniki od nazw państw i miast piszemy małą literą: polski, warszawski.',
      'Z szacunku w listach: Ty, Pan, Pani, Państwo.'
    ],
    slowa: ['Wisła', 'Gdańsk', 'czwartek', 'polska kuchnia']
  }
];
