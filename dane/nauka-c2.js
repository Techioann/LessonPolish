/* Dodatki do lekcji C2. Kolejność odpowiada kolejności lekcji w pliku c2.js. */
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.C2 = [
  { /* 1. Dawna polszczyzna */
    slowa: [['👸', 'białogłowa', 'dawniej: kobieta'], ['🎩', 'waćpan', 'dawniej: pan'], ['❓', 'azali', 'dawniej: czy'], ['👨‍🌾', 'kmieć', 'dawniej: chłop'], ['☝️', 'wżdy', 'dawniej: przecież'], ['🪖', 'szłom', 'dawniej: hełm'], ['😟', 'frasunek', 'dawniej i książkowo: zmartwienie'], ['⏳', 'archaizm', 'element języka, który wyszedł z użycia']],
    zabawa: { typ: 'wybor', tytul: 'Przetłumacz z dawnej polszczyzny na dzisiejszą.', grupy: [
      { nazwa: 'Dawniej mówiono…', opcje: [['👸', 'białogłowa'], ['❓', 'azali'], ['😟', 'frasunek'], ['👨‍🌾', 'kmieć']] }],
      wyniki: [['👩', 'kobieta', 'dosłownie: ta, która nosi białe nakrycie głowy'], ['❓', 'czy', 'otwierało pytanie'], ['😔', 'zmartwienie', 'spotykane w poezji'], ['👨‍🌾', 'chłop', 'gospodarz na roli']] }
  },
  { /* 2. Regionalizmy */
    slowa: [['🥔', 'pyry', 'w Wielkopolsce: ziemniaki'], ['🌳', 'na polu', 'w Małopolsce: na zewnątrz'], ['🌸', 'gryfny', 'na Śląsku: ładny'], ['🐑', 'baca', 'na Podhalu: gospodarz pasterski'], ['🧀', 'oscypek', 'wędzony ser z gór'], ['🥣', 'gzik', 'w Poznaniu: twaróg ze śmietaną'], ['⚓', 'kaszubski', 'język regionalny na Pomorzu'], ['🗺️', 'regionalizm', 'słowo używane w części kraju']],
    zabawa: { typ: 'wybor', tytul: 'Podróż po Polsce.', grupy: [
      { nazwa: 'Dokąd jedziesz?', opcje: [['🐐', 'Poznań'], ['🐉', 'Kraków'], ['⛏️', 'Śląsk'], ['⛰️', 'Podhale']] }],
      wyniki: [['🥔', 'Na obiad będą pyry z gzikiem.', 'Wielkopolska'], ['🌳', 'Dzieci bawią się na polu.', 'Małopolska'], ['🌸', 'Jaka gryfna dziołcha!', 'Śląsk: jaka ładna dziewczyna'], ['🐑', 'Baca robi oscypki.', 'Podhale']] }
  },
  { /* 3. Pułapki poprawnościowe */
    slowa: [['🔌', 'włączać', 'tak, nie „włanczać”'], ['🤲', 'wziąć', 'tak, nie „wziąść”'], ['🚶', 'poszedłem', 'tak mówi mężczyzna'], ['👟', 'włożyć buty', 'butów się nie „ubiera”'], ['💬', 'w cudzysłowie', 'tak, nie „w cudzysłowiu”'], ['👀', 'obejrzeć', 'tak, nie „oglądnąć” w polszczyźnie ogólnej'], ['🏢', 'zarządzać firmą', 'tak, nie „zarządzać firmę”'], ['🛡️', 'zapobiegać chorobom', 'tak, nie „zapobiegać chorób”']],
    zabawa: { typ: 'sortuj', tytul: 'Dobrze czy źle?', kosze: ['✅ dobrze', '❌ źle'], rzeczy: [['🔌', 'włączać', 0], ['🤲', 'wziąć', 0], ['👔', 'włożyć płaszcz', 0], ['🗓️', 'w maju', 0], ['⚡', 'włanczać', 1], ['✋', 'wziąść', 1], ['🚶', 'poszłem', 1], ['📅', 'okres czasu', 1]] }
  },
  { /* 4. Trudna odmiana */
    slowa: [['🧍', 'ludzie', 'liczba mnoga od „człowiek”'], ['📆', 'lata', 'liczba mnoga od „rok”'], ['👬', 'bracia', 'liczba mnoga od „brat”'], ['⛪', 'księża', 'liczba mnoga od „ksiądz”'], ['👀', 'oczy', 'liczba mnoga od „oko” (narząd)'], ['👂', 'uszy', 'liczba mnoga od „ucho” (narząd)'], ['🤴', 'książęta', 'liczba mnoga od „książę”'], ['📛', 'imiona', 'liczba mnoga od „imię”']],
    zabawa: { typ: 'wybor', tytul: 'Jedno słowo, trzy formy.', grupy: [
      { nazwa: 'Słowo', opcje: [['🧍', 'człowiek'], ['👦', 'brat'], ['🤝', 'przyjaciel'], ['✋', 'ręka']] },
      { nazwa: 'Forma', opcje: [['1️⃣', 'mianownik l. mn.'], ['2️⃣', 'dopełniacz l. mn.'], ['3️⃣', 'narzędnik l. mn.']] }],
      wyniki: [
        [['👥', 'ludzie'], ['🚫👥', 'ludzi'], ['🤝👥', 'ludźmi']],
        [['👬', 'bracia'], ['🚫👬', 'braci'], ['🤝👬', 'braćmi']],
        [['🫂', 'przyjaciele'], ['🚫🫂', 'przyjaciół'], ['🤝🫂', 'przyjaciółmi']],
        [['🙌', 'ręce'], ['🚫🙌', 'rąk'], ['🤝🙌', 'rękami albo rękoma']]] }
  },
  { /* 5. Ironia i aluzja */
    slowa: [['😏', 'ironia', 'mówię odwrotnie, niż myślę'], ['😈', 'sarkazm', 'ostra, złośliwa ironia'], ['🕊️', 'eufemizm', 'łagodne zastępcze wyrażenie'], ['🙂', 'litota', 'zaprzeczenie przeciwieństwa'], ['👉', 'aluzja', 'wskazanie nie wprost'], ['🤐', 'niedopowiedzenie', 'urwana myśl'], ['🎈', 'przesada', 'przedstawienie większym, niż jest'], ['🎭', 'podtekst', 'ukryty sens wypowiedzi']],
    zabawa: { typ: 'wybor', tytul: 'Co mówiący ma na myśli?', grupy: [
      { nazwa: 'Słyszysz…', opcje: [['☕', '„No pięknie!” po rozlaniu kawy'], ['🥵', '„Chyba tu trochę duszno”.'], ['📚', '„On nie grzeszy pracowitością”.'], ['🎬', '„Nie najgorszy film”.']] }],
      wyniki: [['😠', 'Jest źle.', 'ironia'], ['🪟', 'Otwórz okno.', 'prośba nie wprost'], ['🛋️', 'Jest leniwy.', 'eufemizm'], ['👍', 'Całkiem dobry film.', 'litota']] }
  },
  { /* 6. Retoryka */
    slowa: [['🤝', 'etos', 'wiarygodność mówcy'], ['❤️', 'patos', 'odwołanie do emocji'], ['🧠', 'logos', 'odwołanie do rozumu'], ['🎤', 'przemówienie', 'wypowiedź do słuchaczy'], ['👂', 'słuchacze', 'ci, do których mówisz'], ['📣', 'wezwanie', 'zachęta do działania'], ['🎯', 'puenta', 'celne zakończenie'], ['🪤', 'manipulacja', 'nieuczciwy wpływ na innych']],
    zabawa: { typ: 'sortuj', tytul: 'Na co działa to zdanie?', kosze: ['🤝 etos', '❤️ patos', '🧠 logos'], rzeczy: [['🩺', 'Jako lekarz widzę to codziennie.', 0], ['📅', 'Pracuję tu od dwudziestu lat.', 0], ['😢', 'Pomyślcie o płaczącym dziecku.', 1], ['🌅', 'Wyobraźcie sobie wolny świat.', 1], ['📊', 'Dane pokazują wzrost o połowę.', 2], ['🔗', 'Z tego wynika prosty wniosek.', 2]] }
  },
  { /* 7. Pisanie akademickie */
    slowa: [['🎯', 'cel pracy', 'to, co autor chce osiągnąć'], ['📚', 'stan badań', 'to, co już wiadomo'], ['💡', 'hipoteza', 'założenie do sprawdzenia'], ['🔬', 'metoda', 'sposób badania'], ['📊', 'wyniki', 'to, co wyszło z badań'], ['🏁', 'wnioski', 'to, co z wyników wynika'], ['🔖', 'przypis', 'dopisek ze źródłem'], ['📕', 'bibliografia', 'spis wykorzystanych dzieł']],
    zabawa: { typ: 'sortuj', tytul: '„Liczba” czy „ilość”?', kosze: ['🔢 liczba (policzalne)', '🥛 ilość (niepoliczalne)'], rzeczy: [['🎓', 'studentów', 0], ['📕', 'książek', 0], ['🚗', 'samochodów', 0], ['🧑', 'badanych', 0], ['💧', 'wody', 1], ['🍚', 'ryżu', 1], ['🏖️', 'piasku', 1], ['🥛', 'mleka', 1]] }
  },
  { /* 8. Redakcja */
    slowa: [['✂️', 'skracać', 'usuwać zbędne słowa'], ['🔍', 'korekta', 'poprawianie błędów'], ['📝', 'redaktor', 'osoba, która poprawia teksty'], ['🪞', 'jasność', 'tekst łatwy do zrozumienia'], ['🔁', 'powtórzenie', 'to samo słowo po raz drugi'], ['¶', 'akapit', 'wydzielona część tekstu'], ['📐', 'spójność', 'części tekstu pasują do siebie'], ['🗞️', 'nagłówek', 'tytuł nad tekstem']],
    zabawa: { typ: 'wybor', tytul: 'Odchudź zdanie.', grupy: [
      { nazwa: 'Ciężkie zdanie', opcje: [['🧱', 'Dokonaliśmy analizy danych.'], ['🐘', 'W chwili obecnej nie posiadamy towaru.'], ['🌫️', 'Istnieje możliwość, że przyjdę.'], ['🪨', 'W związku z faktem, iż pada…']] }],
      wyniki: [['🪶', 'Przeanalizowaliśmy dane.'], ['🪶', 'Teraz nie mamy towaru.'], ['🪶', 'Może przyjdę.'], ['🪶', 'Ponieważ pada…']] }
  },
  { /* 9. Przysłowia */
    slowa: [['🐺', 'wilk', '„Nosił … razy kilka”'], ['🐦', 'wróbel', 'lepszy w garści niż gołąb na dachu'], ['🐎', 'koń', 'darowanemu nie zagląda się w zęby'], ['👩‍🍳', 'kucharka', 'gdzie ich sześć, tam nie ma co jeść'], ['🏰', 'Kraków', 'nie od razu go zbudowano'], ['🌧️', 'marzec', 'w nim jak w garncu'], ['🌱', 'kwiecień', 'przeplata trochę zimy, trochę lata'], ['🌅', 'ranek', 'kto wtedy wstaje, temu Pan Bóg daje']],
    zabawa: { typ: 'wybor', tytul: 'Które przysłowie pasuje do sytuacji?', grupy: [
      { nazwa: 'Sytuacja', opcje: [['👥', 'zbyt wielu kierowników'], ['🎁', 'ktoś krytykuje prezent'], ['🐢', 'nauka idzie powoli'], ['⚠️', 'ktoś ryzykuje to, co ma']] }],
      wyniki: [['👩‍🍳', 'Gdzie kucharek sześć, tam nie ma co jeść.'], ['🐎', 'Darowanemu koniowi nie zagląda się w zęby.'], ['🏰', 'Nie od razu Kraków zbudowano.'], ['🐦', 'Lepszy wróbel w garści niż gołąb na dachu.']] }
  },
  { /* 10. Precyzja znaczeń */
    slowa: [['🤝', 'znać', 'osobę, miejsce, dzieło'], ['🧠', 'wiedzieć', 'że…, gdzie…, kiedy…'], ['🎹', 'umieć', 'mieć wyuczoną umiejętność'], ['💪', 'potrafić', 'dawać sobie radę'], ['🔓', 'móc', 'mieć możliwość lub pozwolenie'], ['💾', 'pamiętać', 'mieć w pamięci'], ['🔎', 'przypominać sobie', 'przywoływać z pamięci'], ['🌀', 'dywagacje', 'rozważania odbiegające od tematu']],
    zabawa: { typ: 'sortuj', tytul: '„Znam” czy „wiem”?', kosze: ['🤝 znam…', '🧠 wiem…'], rzeczy: [['🏙️', 'to miasto', 0], ['👩', 'tę panią', 0], ['🎵', 'tę piosenkę', 0], ['📕', 'tę książkę', 0], ['🕗', 'o której to się zaczyna', 1], ['📍', 'gdzie jest rynek', 1], ['✅', 'że masz rację', 1], ['❓', 'dlaczego płaczesz', 1]] }
  }
];
