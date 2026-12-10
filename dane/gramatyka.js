/* Przypadki: [skrót, nazwa, pytania, do czego służy, przykład] */
KURS.przypadki = [
  ['M', 'Mianownik', 'kto? co?', 'podmiot zdania, nazywanie', 'To jest kot.'],
  ['D', 'Dopełniacz', 'kogo? czego?', 'przeczenie, ilość, przynależność', 'Nie mam kota.'],
  ['C', 'Celownik', 'komu? czemu?', 'odbiorca czynności', 'Daję mleko kotu.'],
  ['B', 'Biernik', 'kogo? co?', 'dopełnienie bliższe', 'Widzę kota.'],
  ['N', 'Narzędnik', 'z kim? z czym?', 'narzędzie, towarzystwo, rola', 'Bawię się z kotem.'],
  ['Ms', 'Miejscownik', 'o kim? o czym?', 'tylko po przyimku: o, w, na, po, przy', 'Mówię o kocie.'],
  ['W', 'Wołacz', 'o!', 'zwracanie się do kogoś', 'Kocie, chodź!']
];

/* Wzory odmiany. Kolejność form: M, D, C, B, N, Ms, W */
KURS.wzory = [
  { nazwa: 'kot (męski żywotny)', obrazek: '🐈', lp: ['kot', 'kota', 'kotu', 'kota', 'kotem', 'kocie', 'kocie'], lm: ['koty', 'kotów', 'kotom', 'koty', 'kotami', 'kotach', 'koty'] },
  { nazwa: 'dom (męski nieżywotny)', obrazek: '🏠', lp: ['dom', 'domu', 'domowi', 'dom', 'domem', 'domu', 'domu'], lm: ['domy', 'domów', 'domom', 'domy', 'domami', 'domach', 'domy'] },
  { nazwa: 'student (męskoosobowy)', obrazek: '🎓', lp: ['student', 'studenta', 'studentowi', 'studenta', 'studentem', 'studencie', 'studencie'], lm: ['studenci', 'studentów', 'studentom', 'studentów', 'studentami', 'studentach', 'studenci'] },
  { nazwa: 'kobieta (żeński)', obrazek: '👩', lp: ['kobieta', 'kobiety', 'kobiecie', 'kobietę', 'kobietą', 'kobiecie', 'kobieto'], lm: ['kobiety', 'kobiet', 'kobietom', 'kobiety', 'kobietami', 'kobietach', 'kobiety'] },
  { nazwa: 'noc (żeński na spółgłoskę)', obrazek: '🌃', lp: ['noc', 'nocy', 'nocy', 'noc', 'nocą', 'nocy', 'nocy'], lm: ['noce', 'nocy', 'nocom', 'noce', 'nocami', 'nocach', 'noce'] },
  { nazwa: 'okno (nijaki)', obrazek: '🪟', lp: ['okno', 'okna', 'oknu', 'okno', 'oknem', 'oknie', 'okno'], lm: ['okna', 'okien', 'oknom', 'okna', 'oknami', 'oknach', 'okna'] },
  { nazwa: 'dziecko (nijaki)', obrazek: '🧒', lp: ['dziecko', 'dziecka', 'dziecku', 'dziecko', 'dzieckiem', 'dziecku', 'dziecko'], lm: ['dzieci', 'dzieci', 'dzieciom', 'dzieci', 'dziećmi', 'dzieciach', 'dzieci'] },
  { nazwa: 'dobry (przymiotnik, rodzaj męski)', obrazek: '👍', lp: ['dobry', 'dobrego', 'dobremu', 'dobrego / dobry', 'dobrym', 'dobrym', 'dobry'], lm: ['dobrzy / dobre', 'dobrych', 'dobrym', 'dobrych / dobre', 'dobrymi', 'dobrych', 'dobrzy / dobre'] },
  { nazwa: 'dobra (przymiotnik, rodzaj żeński)', obrazek: '🌷', lp: ['dobra', 'dobrej', 'dobrej', 'dobrą', 'dobrą', 'dobrej', 'dobra'], lm: ['dobre', 'dobrych', 'dobrym', 'dobre', 'dobrymi', 'dobrych', 'dobre'] }
];

KURS.gramatyka = [
  {
    obrazek: '🧱', tytul: 'Części mowy',
    bloki: [
      ['tab', 'Odmienne i nieodmienne', ['Część mowy', 'Pytanie / rola', 'Przykład', 'Odmienia się?'], [['rzeczownik', 'kto? co?', 'dom, radość', 'tak'], ['czasownik', 'co robi? co się dzieje?', 'biegnie, śpi', 'tak'], ['przymiotnik', 'jaki? czyj?', 'zielony, mamin', 'tak'], ['liczebnik', 'ile? który?', 'pięć, piąty', 'tak'], ['zaimek', 'zastępuje inne słowa', 'ja, ten, taki', 'zwykle tak'], ['przysłówek', 'jak? gdzie? kiedy?', 'szybko, tutaj', 'nie (stopniuje się)'], ['przyimek', 'łączy z rzeczownikiem', 'w, na, pod', 'nie'], ['spójnik', 'łączy zdania', 'i, ale, bo', 'nie'], ['partykuła', 'wzmacnia lub zmienia sens', 'nie, czy, właśnie', 'nie'], ['wykrzyknik', 'emocje i odgłosy', 'och, hej, bum', 'nie']]]
    ]
  },
  {
    obrazek: '🧩', tytul: 'Części zdania',
    bloki: [
      ['z', [['Mała', 'przydawka (jaka?)', 'M'], ['Zosia', 'podmiot (kto?)', 'M'], ['czyta', 'orzeczenie (co robi?)'], ['ciekawą', 'przydawka (jaką?)', 'B'], ['książkę', 'dopełnienie (co?)', 'B'], ['w ogrodzie.', 'okolicznik (gdzie?)', 'Ms']]],
      ['tab', 'Pięć części zdania', ['Część', 'Pytanie'], [['podmiot', 'kto? co?'], ['orzeczenie', 'co robi? co się z nim dzieje?'], ['przydawka', 'jaki? który? czyj? ile?'], ['dopełnienie', 'pytania przypadków oprócz mianownika i wołacza'], ['okolicznik', 'gdzie? kiedy? jak? dlaczego? po co?']]]
    ]
  },
  {
    obrazek: '🕰️', tytul: 'Czasy i tryby',
    bloki: [
      ['os', [['⏪ Przeszły', 'robiłem, zrobiłem', '#6d28d9'], ['▶️ Teraźniejszy', 'robię', '#0f766e'], ['⏩ Przyszły', 'będę robić, zrobię', '#b45309']]],
      ['tab', 'Tryby', ['Tryb', 'Kiedy?', 'Przykład'], [['oznajmujący', 'stwierdzam, pytam', 'Idę. Idziesz?'], ['rozkazujący', 'proszę, nakazuję', 'Idź!'], ['przypuszczający', 'warunek, życzenie', 'Poszedłbym.']]],
      ['tab', 'Strony', ['Strona', 'Przykład'], [['czynna', 'Ania myje psa.'], ['bierna', 'Pies jest myty przez Anię.'], ['zwrotna', 'Ania myje się.']]]
    ]
  },
  {
    obrazek: '📍', tytul: 'Przyimki i przypadki',
    bloki: [
      ['tab', 'Który przypadek po przyimku?', ['Przypadek', 'Przyimki', 'Przykłady'], [['D', 'do, od, z, bez, dla, u, obok, koło, oprócz, zamiast', 'do domu, bez soli'], ['C', 'ku, dzięki, przeciw, wbrew', 'dzięki tobie'], ['B', 'przez, po (cel), na (kierunek), o (prośba)', 'przez park, po chleb'], ['N', 'z (razem), za, przed, pod, nad, między (gdzie?)', 'z psem, pod stołem'], ['Ms', 'w, na (gdzie?), o, po, przy', 'w lesie, o Polsce']], 'przypadki'],
      ['tab', 'Gdzie? i dokąd?', ['Przyimek', 'Dokąd? (ruch) → biernik', 'Gdzie? (miejsce)'], [['na', 'idę na stadion', 'jestem na stadionie'], ['pod', 'kot wchodzi pod łóżko', 'kot leży pod łóżkiem'], ['za', 'słońce zaszło za chmurę', 'słońce jest za chmurą'], ['nad', 'jedziemy nad morze', 'odpoczywamy nad morzem'], ['w', 'wyjeżdżamy w góry', 'chodzimy w górach']]]
    ]
  },
  {
    obrazek: '🔢', tytul: 'Liczebniki',
    bloki: [
      ['tab', 'Główne i porządkowe', ['Liczba', 'Główny', 'Porządkowy'], [['1', 'jeden', 'pierwszy'], ['2', 'dwa', 'drugi'], ['3', 'trzy', 'trzeci'], ['4', 'cztery', 'czwarty'], ['5', 'pięć', 'piąty'], ['6', 'sześć', 'szósty'], ['7', 'siedem', 'siódmy'], ['8', 'osiem', 'ósmy'], ['9', 'dziewięć', 'dziewiąty'], ['10', 'dziesięć', 'dziesiąty'], ['20', 'dwadzieścia', 'dwudziesty'], ['100', 'sto', 'setny'], ['1000', 'tysiąc', 'tysięczny']]],
      ['tab', 'Setki i więcej', ['Liczba', 'Słowami'], [['200', 'dwieście'], ['300', 'trzysta'], ['400', 'czterysta'], ['500', 'pięćset'], ['600', 'sześćset'], ['700', 'siedemset'], ['800', 'osiemset'], ['900', 'dziewięćset'], ['1 000 000', 'milion'], ['1 000 000 000', 'miliard']]],
      ['tab', 'Odmiana „pięć”', ['Przypadek', 'niemęskoosobowy', 'męskoosobowy'], [['M', 'pięć kobiet', 'pięciu panów'], ['D', 'pięciu kobiet', 'pięciu panów'], ['C', 'pięciu kobietom', 'pięciu panom'], ['B', 'pięć kobiet', 'pięciu panów'], ['N', 'pięcioma kobietami', 'pięcioma panami'], ['Ms', 'pięciu kobietach', 'pięciu panach']], 'przypadki']
    ]
  }
];
