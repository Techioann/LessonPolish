/* Dodatki do lekcji C1. Kolejność odpowiada kolejności lekcji w pliku c1.js. */
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.C1 = [
  { /* 1. Style */
    slowa: [['💬', 'styl potoczny', 'swobodna rozmowa'], ['🏛️', 'styl urzędowy', 'pisma i formuły'], ['🔬', 'styl naukowy', 'terminy i logika'], ['📰', 'styl publicystyczny', 'prasa i ocena'], ['🎭', 'styl artystyczny', 'obrazy i oryginalność'], ['👔', 'przełożony', 'oficjalnie: szef'], ['💰', 'środki finansowe', 'oficjalnie: pieniądze'], ['🏠', 'miejsce zamieszkania', 'oficjalnie: dom']],
    zabawa: { typ: 'sortuj', tytul: 'Który to styl?', kosze: ['💬 potoczny', '🏛️ urzędowy', '🔬 naukowy'], rzeczy: [['☕', 'Wpadnij na kawę.', 0], ['😎', 'Ale czad!', 0], ['🤷', 'Daj spokój!', 0], ['📄', 'Uprzejmie informuję, że…', 1], ['🗂️', 'Niniejszym zaświadcza się…', 1], ['📬', 'W odpowiedzi na pismo…', 1], ['📊', 'Wyniki badań wskazują, że…', 2], ['🧪', 'Przyjęto następującą hipotezę.', 2]] }
  },
  { /* 2. Słowotwórstwo */
    slowa: [['🥖', 'piekarz', 'przyrostek -arz: kto piecze'], ['🏊', 'pływalnia', 'przyrostek -alnia: gdzie się pływa'], ['😄', 'radość', 'przyrostek -ość: nazwa cechy'], ['🏡', 'domek', 'zdrobnienie od „dom”'], ['🐕', 'psisko', 'zgrubienie od „pies”'], ['🌊', 'wodospad', 'złożenie: woda i spadać'], ['🤝', 'współpraca', 'przedrostek współ-: razem'], ['🥱', 'bezsenność', 'przedrostek bez-: brak snu']],
    zabawa: { typ: 'wybor', tytul: 'Rodzina wyrazów: od podstawy do nowych słów.', grupy: [
      { nazwa: 'Podstawa', opcje: [['💧', 'woda'], ['🏠', 'dom'], ['📖', 'pisać']] },
      { nazwa: 'Co tworzysz?', opcje: [['🎨', 'przymiotnik'], ['📦', 'rzeczownik'], ['⚙️', 'czasownik']] }],
      wyniki: [
        [['💧', 'wodny', 'woda + -ny'], ['🌊', 'wodospad', 'złożenie z dwóch podstaw'], ['🚿', 'nawodnić', 'przedrostek na-']],
        [['🏠', 'domowy', 'dom + -owy'], ['🏡', 'domownik', 'kto mieszka w domu'], ['🏘️', 'udomowić', 'przedrostek u-']],
        [['📝', 'pisemny', 'od „pisać”'], ['✍️', 'pisarz', 'przyrostek -arz'], ['📋', 'przepisać', 'przedrostek prze-']]] }
  },
  { /* 3. Szyk */
    slowa: [['🔀', 'szyk', 'kolejność słów w zdaniu'], ['🔚', 'nowa informacja', 'zwykle stoi na końcu zdania'], ['🔜', 'temat', 'to, co już znane, na początku'], ['🏷️', 'przydawka', 'określa rzeczownik'], ['🐻‍❄️', 'niedźwiedź polarny', 'nazwa gatunku: przymiotnik po rzeczowniku'], ['🎓', 'praca magisterska', 'nazwa rodzaju pracy'], ['❓', 'pytanie rozstrzygające', 'odpowiadamy „tak” lub „nie”'], ['🔦', 'nacisk', 'wyróżnienie ważnej informacji']],
    zabawa: { typ: 'wybor', tytul: 'Pytanie decyduje o szyku.', grupy: [
      { nazwa: 'Na jakie pytanie odpowiadasz?', opcje: [['👤', 'Kto kupił rower?'], ['🚲', 'Co kupił Piotr?'], ['📅', 'Kiedy Piotr kupił rower?']] }],
      wyniki: [['👤', 'Rower kupił Piotr.', 'najważniejsze na końcu: kto'], ['🚲', 'Piotr kupił rower.', 'najważniejsze na końcu: co'], ['📅', 'Piotr kupił rower wczoraj.', 'najważniejsze na końcu: kiedy']] }
  },
  { /* 4. Interpunkcja */
    slowa: [['🪝', 'przecinek', 'oddziela części zdania'], ['⏸️', 'średnik', 'mocniej niż przecinek, słabiej niż kropka'], ['➖', 'myślnik', 'długa kreska w zdaniu'], ['📋', 'dwukropek', 'zapowiada wyliczenie'], ['💭', 'wielokropek', 'niedopowiedzenie'], ['🗨️', 'cudzysłów', 'obejmuje cytat lub tytuł'], ['⏹️', 'kropka', 'kończy zdanie'], ['❗', 'wykrzyknik', 'wyraża emocje lub rozkaz']],
    zabawa: { typ: 'wybor', tytul: 'Postaw właściwy znak.', grupy: [
      { nazwa: 'Znak', opcje: [['🪝', 'przecinek'], ['⏸️', 'średnik'], ['➖', 'myślnik'], ['📋', 'dwukropek']] }],
      wyniki: [['🪝', 'Wiem, że masz rację.', 'przed „że”'], ['⏸️', 'Jedni czytali; inni rozmawiali.', 'dwie samodzielne części'], ['➖', 'Warszawa — stolica Polski.', 'zamiast „to”'], ['📋', 'Kupiłem trzy rzeczy: chleb, ser i masło.', 'przed wyliczeniem']] }
  },
  { /* 5. Frazeologia z kultury */
    slowa: [['🦶', 'pięta Achillesa', 'słaby punkt'], ['🪨', 'syzyfowa praca', 'trud bez efektu'], ['🧶', 'nić Ariadny', 'droga wyjścia z trudności'], ['📦', 'puszka Pandory', 'źródło wielu nieszczęść'], ['🐴', 'koń trojański', 'podstęp'], ['🍎', 'jabłko niezgody', 'powód kłótni'], ['🗼', 'wieża Babel', 'brak porozumienia'], ['🧼', 'umywać ręce', 'uchylać się od odpowiedzialności']],
    zabawa: { typ: 'sortuj', tytul: 'Mitologia czy Biblia?', kosze: ['🏺 mitologia', '📜 Biblia'], rzeczy: [['🦶', 'pięta Achillesa', 0], ['🪨', 'syzyfowa praca', 0], ['📦', 'puszka Pandory', 0], ['🐴', 'koń trojański', 0], ['🗼', 'wieża Babel', 1], ['🍏', 'zakazany owoc', 1], ['⚖️', 'salomonowy wyrok', 1], ['💰', 'judaszowe srebrniki', 1]] }
  },
  { /* 6. Nazwiska */
    slowa: [['👨', 'pan Nowak', 'nazwisko mężczyzny się odmienia'], ['👩', 'pani Nowak', 'tu nazwisko się nie odmienia'], ['👫', 'państwo Nowakowie', 'małżeństwo o tym nazwisku'], ['🕴️', 'Kowalski', 'odmienia się jak przymiotnik'], ['💃', 'Kowalska', 'żeńska forma przymiotnikowa'], ['🗿', 'Kościuszko', 'odmienia się jak rzeczownik żeński na -a: Kościuszki'], ['📛', 'nazwisko', 'nazwa rodziny'], ['✉️', 'zaproszenie', 'na nim wpisujemy nazwiska']],
    zabawa: { typ: 'wybor', tytul: 'Odmień nazwisko.', grupy: [
      { nazwa: 'Kto?', opcje: [['👨', 'Jan Nowak'], ['👩', 'Anna Nowak'], ['👫', 'państwo Kowalscy']] },
      { nazwa: 'Zdanie', opcje: [['🎁', 'To prezent dla…'], ['🗣️', 'Rozmawiam z…']] }],
      wyniki: [
        [['🎁👨', 'To prezent dla Jana Nowaka.'], ['🗣️👨', 'Rozmawiam z Janem Nowakiem.']],
        [['🎁👩', 'To prezent dla Anny Nowak.'], ['🗣️👩', 'Rozmawiam z Anną Nowak.']],
        [['🎁👫', 'To prezent dla państwa Kowalskich.'], ['🗣️👫', 'Rozmawiam z państwem Kowalskimi.']]] }
  },
  { /* 7. Daty i skróty */
    slowa: [['📅', 'data', 'dzień, miesiąc i rok'], ['🏰', 'wiek', 'sto lat'], ['🔤', 'skrót', 'krótszy zapis wyrazu'], ['🩺', 'dr', 'doktor, bez kropki w mianowniku'], ['#️⃣', 'nr', 'numer, bez kropki'], ['📝', 'np.', 'na przykład'], ['🔗', 'm.in.', 'między innymi'], ['➰', 'itd.', 'i tak dalej']],
    zabawa: { typ: 'sortuj', tytul: 'Z kropką czy bez?', kosze: ['⏺️ z kropką', '🚫 bez kropki'], rzeczy: [['📝', 'np', 0], ['➰', 'itd', 0], ['🎓', 'prof', 0], ['📆', 'r (rok)', 0], ['🩺', 'dr', 1], ['#️⃣', 'nr', 1], ['💵', 'zł', 1], ['📐', 'cm', 1]] }
  },
  { /* 8. Środki stylistyczne */
    slowa: [['🌙', 'epitet', 'określenie rzeczownika'], ['🐭', 'porównanie', 'zestawienie ze słowem „jak”'], ['🌊', 'metafora', 'przenośne znaczenie słów'], ['🌬️', 'personifikacja', 'cechy ludzkie u rzeczy'], ['🐓', 'onomatopeja', 'naśladowanie odgłosów'], ['♾️', 'hiperbola', 'wyolbrzymienie'], ['🔁', 'anafora', 'powtórzenie na początku wersów'], ['🔥', 'oksymoron', 'połączenie sprzeczności']],
    zabawa: { typ: 'sortuj', tytul: 'Rozpoznaj środek stylistyczny.', kosze: ['🌬️ personifikacja', '🐭 porównanie', '♾️ hiperbola'], rzeczy: [['🌳', 'drzewa szepczą', 0], ['☀️', 'słońce się uśmiecha', 0], ['🕰️', 'zegar ziewnął', 0], ['🐭', 'cichy jak mysz', 1], ['🪨', 'twardy jak skała', 1], ['❄️', 'biały jak śnieg', 1], ['😴', 'spałem sto lat', 2], ['🏔️', 'czekam na ciebie wieki', 2]] }
  },
  { /* 9. Pisma urzędowe */
    slowa: [['🙏', 'podanie', 'pisemna prośba do urzędu'], ['📣', 'reklamacja', 'zgłoszenie wady'], ['↩️', 'odwołanie', 'sprzeciw wobec decyzji'], ['🔏', 'pełnomocnictwo', 'upoważnienie innej osoby'], ['📜', 'oświadczenie', 'potwierdzenie faktu'], ['🧾', 'paragon', 'dowód zakupu'], ['⏳', 'termin', 'czas, w którym trzeba coś zrobić'], ['🏤', 'urząd', 'instytucja, która rozpatruje pisma']],
    zabawa: { typ: 'wybor', tytul: 'Jakie pismo napiszesz?', grupy: [
      { nazwa: 'Sytuacja', opcje: [['👟', 'buty się rozkleiły'], ['🚫', 'urząd odmówił'], ['🤒', 'nie możesz iść na pocztę'], ['🎓', 'prosisz o stypendium']] }],
      wyniki: [['📣', 'Piszę reklamację.', 'zgłaszam wadę towaru'], ['↩️', 'Piszę odwołanie od decyzji.', 'sprzeciwiam się'], ['🔏', 'Piszę pełnomocnictwo.', 'upoważniam inną osobę'], ['🙏', 'Piszę podanie o stypendium.', 'o + biernik']] }
  },
  { /* 10. Bogactwo słownictwa */
    slowa: [['🤫', 'szeptać', 'mówić bardzo cicho'], ['📢', 'wykrzykiwać', 'mówić bardzo głośno'], ['🥴', 'bełkotać', 'mówić niewyraźnie'], ['☕', 'gawędzić', 'rozmawiać swobodnie i miło'], ['🎙️', 'perorować', 'mówić długo i z patosem'], ['📷', 'fotografować', 'robić zdjęcia'], ['⚠️', 'popełniać błąd', 'zrobić coś źle'], ['🍳', 'przyrządzać', 'przygotowywać jedzenie']],
    zabawa: { typ: 'wybor', tytul: 'Zastąp „mówić” lepszym słowem.', grupy: [
      { nazwa: 'Jak mówi?', opcje: [['🔇', 'bardzo cicho'], ['🔊', 'bardzo głośno'], ['🌀', 'niewyraźnie'], ['🫖', 'miło i swobodnie']] }],
      wyniki: [['🤫', 'Dziewczynka szepcze mamie do ucha.'], ['📢', 'Kibic wykrzykuje hasła.'], ['🥴', 'Zaspany chłopiec bełkocze przez sen.'], ['☕', 'Sąsiadki gawędzą przy herbacie.']] }
  }
];
