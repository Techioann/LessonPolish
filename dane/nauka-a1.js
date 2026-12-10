/*
  Dodatki do lekcji A1: obrazkowe słówka [obrazek, słowo, objaśnienie] i zabawy.
  Kolejność odpowiada kolejności lekcji w pliku a1.js.
  Zabawy:  wybor — kliknij obrazki i zobacz zdanie;  sortuj — włóż do właściwego kosza;
           liczby, zegar, pokoj, mapa, koszyk — osobne zabawki z pliku skrypt/zabawki.js
*/
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.A1 = [
  { /* 1. Powitania */
    slowa: [['🌅', 'Dzień dobry!', 'grzeczne powitanie rano i w dzień'], ['🌆', 'Dobry wieczór!', 'grzeczne powitanie wieczorem'], ['🙋', 'Cześć!', 'powitanie i pożegnanie kolegów'], ['🌙', 'Dobranoc!', 'mówimy przed snem'], ['👋', 'Do widzenia!', 'grzeczne pożegnanie'], ['🙏', 'Dziękuję.', 'gdy ktoś ci pomaga'], ['😔', 'Przepraszam.', 'gdy robisz błąd'], ['🤝', 'Proszę.', 'gdy coś dajesz albo o coś prosisz']],
    zabawa: { typ: 'wybor', tytul: 'Co powiesz? Wybierz osobę i porę dnia.', grupy: [
      { nazwa: 'Kogo spotykasz?', opcje: [['🧑', 'kolegę'], ['👩‍🏫', 'nauczycielkę'], ['👴', 'starszego pana']] },
      { nazwa: 'Kiedy?', opcje: [['🌅', 'rano'], ['🌆', 'wieczorem']] }],
      wyniki: [
        [['🧑🌅', 'Cześć!', 'Do kolegi mówimy na „ty”.'], ['🧑🌆', 'Cześć!', '„Cześć” pasuje o każdej porze.']],
        [['👩‍🏫🌅', 'Dzień dobry pani!', 'Do nauczycielki mówimy „pani”.'], ['👩‍🏫🌆', 'Dobry wieczór pani!', 'Wieczorem zmieniamy powitanie.']],
        [['👴🌅', 'Dzień dobry panu!', 'Do obcego mężczyzny mówimy „pan”.'], ['👴🌆', 'Dobry wieczór panu!', 'Grzecznie i z szacunkiem.']]] }
  },
  { /* 2. być */
    slowa: [['🎓', 'student', 'ktoś, kto studiuje'], ['🏫', 'nauczyciel', 'uczy w szkole'], ['🩺', 'lekarz', 'leczy ludzi'], ['🍳', 'kucharz', 'gotuje jedzenie'], ['🚌', 'kierowca', 'prowadzi pojazd'], ['🦅', 'Polak', 'mężczyzna z Polski'], ['🏷️', 'imię', 'na przykład Anna lub Piotr'], ['🤝', 'Miło mi.', 'mówimy, gdy kogoś poznajemy']],
    zabawa: { typ: 'wybor', tytul: 'Maszyna do „być”: wybierz osobę i cechę.', grupy: [
      { nazwa: 'Kto?', opcje: [['🙋', 'ja'], ['👉', 'ty'], ['👩', 'ona'], ['👫', 'my'], ['👥', 'wy'], ['👨‍👩‍👦', 'oni']] },
      { nazwa: 'Jaki?', opcje: [['😊', 'miły'], ['💪', 'silny']] }],
      wyniki: [
        [['🙋😊', 'Ja jestem miły / miła.', 'Mężczyzna: miły, kobieta: miła.'], ['🙋💪', 'Ja jestem silny / silna.']],
        [['👉😊', 'Ty jesteś miły / miła.'], ['👉💪', 'Ty jesteś silny / silna.']],
        [['👩😊', 'Ona jest miła.'], ['👩💪', 'Ona jest silna.']],
        [['👫😊', 'My jesteśmy mili.', 'Grupa z mężczyzną: „mili”. Same kobiety: „miłe”.'], ['👫💪', 'My jesteśmy silni.', 'Same kobiety: „silne”.']],
        [['👥😊', 'Wy jesteście mili.'], ['👥💪', 'Wy jesteście silni.']],
        [['👨‍👩‍👦😊', 'Oni są mili.'], ['👨‍👩‍👦💪', 'Oni są silni.']]] }
  },
  { /* 3. Liczby */
    slowa: [['1️⃣', 'jeden', 'liczba 1'], ['2️⃣', 'dwa', 'liczba 2'], ['3️⃣', 'trzy', 'liczba 3'], ['4️⃣', 'cztery', 'liczba 4'], ['5️⃣', 'pięć', 'liczba 5'], ['6️⃣', 'sześć', 'liczba 6'], ['7️⃣', 'siedem', 'liczba 7'], ['8️⃣', 'osiem', 'liczba 8'], ['9️⃣', 'dziewięć', 'liczba 9'], ['🔟', 'dziesięć', 'liczba 10']],
    zabawa: { typ: 'liczby', tytul: 'Przesuń suwak: liczba słowami i wiek.' }
  },
  { /* 4. Rodzaj */
    slowa: [['🏠', 'dom', 'ten dom — rodzaj męski'], ['🐈', 'kot', 'ten kot — rodzaj męski'], ['🌸', 'wiosna', 'ta wiosna — rodzaj żeński'], ['☕', 'kawa', 'ta kawa — rodzaj żeński'], ['🪟', 'okno', 'to okno — rodzaj nijaki'], ['☀️', 'słońce', 'to słońce — rodzaj nijaki'], ['🌃', 'noc', 'ta noc — wyjątek żeński'], ['👨', 'tata', 'ten tata — wyjątek męski']],
    zabawa: { typ: 'sortuj', tytul: 'Do którego kosza? ten, ta czy to?', kosze: ['ten 👨', 'ta 👩', 'to 🧸'], rzeczy: [['🏠', 'dom', 0], ['🐕', 'pies', 0], ['💻', 'komputer', 0], ['👨', 'tata', 0], ['📖', 'książka', 1], ['🌷', 'róża', 1], ['🧂', 'sól', 1], ['🍎', 'jabłko', 2], ['👶', 'dziecko', 2], ['🏛️', 'muzeum', 2]] }
  },
  { /* 5. Rodzina */
    slowa: [['👩', 'mama', 'kobieta, która ma dziecko'], ['👨', 'tata', 'mężczyzna, który ma dziecko'], ['👧', 'siostra', 'córka moich rodziców'], ['👦', 'brat', 'syn moich rodziców'], ['👵', 'babcia', 'mama mamy albo taty'], ['👴', 'dziadek', 'tata mamy albo taty'], ['👶', 'dziecko', 'mały człowiek'], ['🐕', 'pies', 'domowy przyjaciel']],
    zabawa: { typ: 'wybor', tytul: 'Kogo masz? Kliknij i zobacz, jak zmienia się słowo.', grupy: [
      { nazwa: 'Mam…', opcje: [['👩', 'mama'], ['👨', 'tata'], ['👧', 'siostra'], ['👦', 'brat'], ['👵', 'babcia'], ['🐕', 'pies']] }],
      wyniki: [['👩', 'Mam mamę.', 'mama → mamę'], ['👨', 'Mam tatę.', 'tata → tatę (końcówka jak w rodzaju żeńskim)'], ['👧', 'Mam siostrę.', 'siostra → siostrę'], ['👦', 'Mam brata.', 'brat → brata'], ['👵', 'Mam babcię.', 'babcia → babcię'], ['🐕', 'Mam psa.', 'pies → psa']] }
  },
  { /* 6. Jedzenie */
    slowa: [['🍞', 'chleb', 'pieczywo z mąki'], ['🧀', 'ser', 'produkt z mleka'], ['🥚', 'jajko', 'znosi je kura'], ['🍎', 'jabłko', 'owoc'], ['🥕', 'marchewka', 'pomarańczowe warzywo'], ['🍲', 'zupa', 'ciepłe danie w misce'], ['🥟', 'pierogi', 'ciasto z nadzieniem'], ['🧃', 'sok', 'napój z owoców'], ['☕', 'kawa', 'gorący napój z ziaren'], ['💧', 'woda', 'najzdrowszy napój']],
    zabawa: { typ: 'koszyk', tytul: 'Kawiarnia: wybierz, co zamawiasz.', towary: [['☕', 'kawę', 9], ['🍵', 'herbatę', 7], ['🧃', 'sok', 6], ['🍲', 'zupę', 14], ['🥟', 'pierogi', 22], ['🍰', 'ciasto', 12]] }
  },
  { /* 7. Czas teraźniejszy */
    slowa: [['📖', 'czytać', 'czytam, czytasz'], ['✍️', 'pisać', 'piszę, piszesz'], ['🍳', 'gotować', 'gotuję, gotujesz'], ['😴', 'spać', 'śpię, śpisz'], ['🚶', 'iść', 'idę, idziesz'], ['💼', 'pracować', 'pracuję, pracujesz'], ['🗣️', 'mówić', 'mówię, mówisz'], ['🎧', 'słuchać', 'słucham, słuchasz']],
    zabawa: { typ: 'wybor', tytul: 'Maszyna do czasowników: kto i co robi?', grupy: [
      { nazwa: 'Kto?', opcje: [['🙋', 'ja'], ['👉', 'ty'], ['👩', 'ona'], ['👫', 'my'], ['👥', 'wy'], ['👨‍👩‍👦', 'oni']] },
      { nazwa: 'Co robi?', opcje: [['📖', 'czytać'], ['🍳', 'gotować'], ['🚶', 'iść']] }],
      wyniki: [
        [['🙋📖', 'Ja czytam.'], ['🙋🍳', 'Ja gotuję.'], ['🙋🚶', 'Ja idę.']],
        [['👉📖', 'Ty czytasz.'], ['👉🍳', 'Ty gotujesz.'], ['👉🚶', 'Ty idziesz.']],
        [['👩📖', 'Ona czyta.'], ['👩🍳', 'Ona gotuje.'], ['👩🚶', 'Ona idzie.']],
        [['👫📖', 'My czytamy.'], ['👫🍳', 'My gotujemy.'], ['👫🚶', 'My idziemy.']],
        [['👥📖', 'Wy czytacie.'], ['👥🍳', 'Wy gotujecie.'], ['👥🚶', 'Wy idziecie.']],
        [['👨‍👩‍👦📖', 'Oni czytają.'], ['👨‍👩‍👦🍳', 'Oni gotują.'], ['👨‍👩‍👦🚶', 'Oni idą.']]] }
  },
  { /* 8. Czas */
    slowa: [['🕐', 'godzina', 'sześćdziesiąt minut'], ['📅', 'tydzień', 'siedem dni'], ['❄️', 'zima', 'najzimniejsza pora roku'], ['🌷', 'wiosna', 'pora roku po zimie'], ['☀️', 'lato', 'najcieplejsza pora roku'], ['🍂', 'jesień', 'pora roku po lecie'], ['🌅', 'rano', 'początek dnia'], ['🌙', 'noc', 'ciemna część doby']],
    zabawa: { typ: 'zegar', tytul: 'Ustaw zegar i przeczytaj godzinę.' }
  },
  { /* 9. Dom */
    slowa: [['🍳', 'kuchnia', 'tu gotujemy'], ['🛋️', 'salon', 'tu odpoczywamy'], ['🛏️', 'sypialnia', 'tu śpimy'], ['🛁', 'łazienka', 'tu się myjemy'], ['🪑', 'krzesło', 'na nim siedzimy'], ['🚪', 'drzwi', 'przez nie wchodzimy'], ['🪟', 'okno', 'przez nie patrzymy'], ['💡', 'lampa', 'daje światło']],
    zabawa: { typ: 'pokoj', tytul: 'Gdzie jest kot? Przestaw go i przeczytaj zdanie.' }
  },
  { /* 10. Miasto */
    slowa: [['🏫', 'szkoła', 'miejsce nauki'], ['🏥', 'szpital', 'tu leczą lekarze'], ['🏪', 'sklep', 'tu robimy zakupy'], ['🏦', 'bank', 'miejsce na pieniądze'], ['🚉', 'dworzec', 'stąd odjeżdżają pociągi'], ['🚏', 'przystanek', 'tu czekamy na autobus'], ['💊', 'apteka', 'tu kupujemy leki'], ['⛪', 'kościół', 'świątynia']],
    zabawa: { typ: 'mapa', tytul: 'Spacer po mieście: dojdź do celu.' }
  },
  { /* 11. Kolory */
    slowa: [['🔴', 'czerwony', 'jak mak'], ['🟠', 'pomarańczowy', 'jak pomarańcza'], ['🟡', 'żółty', 'jak słońce'], ['🟢', 'zielony', 'jak trawa'], ['🔵', 'niebieski', 'jak niebo'], ['🟣', 'fioletowy', 'jak śliwka'], ['🟤', 'brązowy', 'jak czekolada'], ['⚫', 'czarny', 'jak węgiel'], ['⚪', 'biały', 'jak śnieg']],
    zabawa: { typ: 'wybor', tytul: 'Mieszalnik: rzecz i kolor.', grupy: [
      { nazwa: 'Rzecz', opcje: [['🚗', 'samochód'], ['👗', 'sukienka'], ['🍎', 'jabłko']] },
      { nazwa: 'Kolor', opcje: [['🔴', 'czerwony'], ['🟢', 'zielony'], ['🟡', 'żółty']] }],
      wyniki: [
        [['🚗🔴', 'To jest czerwony samochód.', 'rodzaj męski: -y'], ['🚗🟢', 'To jest zielony samochód.', 'rodzaj męski: -y'], ['🚗🟡', 'To jest żółty samochód.', 'rodzaj męski: -y']],
        [['👗🔴', 'To jest czerwona sukienka.', 'rodzaj żeński: -a'], ['👗🟢', 'To jest zielona sukienka.', 'rodzaj żeński: -a'], ['👗🟡', 'To jest żółta sukienka.', 'rodzaj żeński: -a']],
        [['🍎🔴', 'To jest czerwone jabłko.', 'rodzaj nijaki: -e'], ['🍎🟢', 'To jest zielone jabłko.', 'rodzaj nijaki: -e'], ['🍎🟡', 'To jest żółte jabłko.', 'rodzaj nijaki: -e']]] }
  },
  { /* 12. Pytania i przeczenia */
    slowa: [['🧑', 'kto?', 'pytanie o osobę'], ['📦', 'co?', 'pytanie o rzecz'], ['📍', 'gdzie?', 'pytanie o miejsce'], ['🕰️', 'kiedy?', 'pytanie o czas'], ['🤷', 'dlaczego?', 'pytanie o przyczynę'], ['🔢', 'ile?', 'pytanie o liczbę'], ['🌍', 'skąd?', 'pytanie o pochodzenie'], ['❓', 'czy…?', 'pytanie na „tak” lub „nie”']],
    zabawa: { typ: 'wybor', tytul: 'Przełącznik: tak albo nie. Zobacz, co robi przeczenie.', grupy: [
      { nazwa: 'Zdanie', opcje: [['⏱️', 'czas'], ['☕', 'kawa'], ['🐕', 'pies']] },
      { nazwa: 'Tak czy nie?', opcje: [['✅', 'tak'], ['❌', 'nie']] }],
      wyniki: [
        [['⏱️✅', 'Mam czas.', 'biernik: czas'], ['⏱️❌', 'Nie mam czasu.', 'dopełniacz: czasu']],
        [['☕✅', 'Lubię kawę.', 'biernik: kawę'], ['☕❌', 'Nie lubię kawy.', 'dopełniacz: kawy']],
        [['🐕✅', 'Widzę psa.', 'biernik: psa'], ['🐕❌', 'Nie widzę psa.', 'dopełniacz: psa — ta sama forma']]] }
  }
];
