/*
  Rodzaje bloków:  t = tekst, k = karty [obrazek, słowo, objaśnienie], tab = tabela (tytuł, nagłówki, wiersze),
  d = dialog [obrazek, osoba, wypowiedź], p = przykłady, w = wskazówka, u = uwaga, z = rozbiór zdania [słowa, rola, przypadek]
  Ćwiczenia:  ['w', pytanie, dobra, zła, zła]  ['u', zdanie, odpowiedź]  ['z', zdanie do ułożenia]  ['pary', [[a, b]]]
*/
KURS.dodajPoziom({
  kod: 'A1', nazwa: 'Początkujący', kolor: '#16a34a', obrazek: '🌱',
  opis: 'Pierwsze kroki: przywitasz się, przedstawisz, policzysz, zamówisz jedzenie i zapytasz o drogę.',
  umiem: ['przywitać się i pożegnać', 'powiedzieć, kim jestem', 'liczyć do stu', 'mówić o rodzinie i domu', 'zadać proste pytanie'],
  lekcje: [
    {
      obrazek: '👋', tytul: 'Powitania i pożegnania', cel: 'Przywitasz się grzecznie z każdym.',
      bloki: [
        ['t', 'Po polsku mówimy inaczej do kolegi, a inaczej do osoby obcej. Do kolegi mówimy na „ty”. Do obcej, dorosłej osoby mówimy „pan” albo „pani”.'],
        ['k', [['🌅', 'Dzień dobry!', 'Rano i w dzień. Grzecznie, do każdego.'], ['🌆', 'Dobry wieczór!', 'Wieczorem. Grzecznie, do każdego.'], ['🙋', 'Cześć!', 'Do kolegi i koleżanki: na powitanie i na pożegnanie.'], ['🚪', 'Do widzenia!', 'Grzeczne pożegnanie.'], ['🌙', 'Dobranoc!', 'Przed snem.'], ['🙏', 'Dziękuję.', 'Gdy ktoś ci pomaga.'], ['🤝', 'Proszę.', 'Gdy coś dajesz, o coś prosisz albo odpowiadasz na „dziękuję”.'], ['😔', 'Przepraszam.', 'Gdy robisz błąd albo chcesz o coś zapytać.']]],
        ['d', [['👩', 'Ola', 'Cześć, Kuba! Co słychać?'], ['🧑', 'Kuba', 'Cześć! Wszystko dobrze, dziękuję. A u ciebie?'], ['👩', 'Ola', 'Też dobrze. Do zobaczenia!'], ['🧑', 'Kuba', 'Pa!']]],
        ['d', [['👨‍💼', 'Pan Nowak', 'Dzień dobry pani.'], ['👩‍🏫', 'Pani Wiśniewska', 'Dzień dobry. Jak się pan ma?'], ['👨‍💼', 'Pan Nowak', 'Dziękuję, dobrze. A pani?']]],
        ['w', 'Wzór: „pan” i „pani” łączą się z czasownikiem w 3. osobie: „Czy pan ma czas?”, „Czy pani rozumie?”.']
      ],
      cwiczenia: [
        ['w', 'Jest wieczór. Wchodzisz do sklepu. Co mówisz?', 'Dobry wieczór!', 'Dobranoc!', 'Cześć, stary!'],
        ['w', 'Ktoś mówi: „Dziękuję”. Odpowiadasz:', 'Proszę.', 'Przepraszam.', 'Do widzenia.'],
        ['u', 'Idziesz spać. Mówisz: ___.', 'dobranoc'],
        ['pary', [['Cześć', 'do kolegi'], ['Dzień dobry', 'do nauczyciela rano'], ['Dobranoc', 'przed snem'], ['Przepraszam', 'po błędzie']]],
        ['w', 'Spotykasz panią profesor po południu. Co mówisz?', 'Dzień dobry!', 'Cześć!', 'Dobranoc!']
      ]
    },
    {
      obrazek: '🙂', tytul: 'Przedstawiam się: czasownik „być”', cel: 'Powiesz, jak masz na imię i kim jesteś.',
      bloki: [
        ['t', 'Czasownik „być” to najważniejszy czasownik. Naucz się go na pamięć.'],
        ['tab', 'Odmiana: być', ['Liczba pojedyncza', 'Liczba mnoga'], [['ja jestem', 'my jesteśmy'], ['ty jesteś', 'wy jesteście'], ['on, ona, ono jest', 'oni, one są']]],
        ['t', 'Gdy mówisz, kim jesteś (rzeczownik), po „być” stoi narzędnik: studentem, studentką. Gdy mówisz, jaki jesteś (przymiotnik), stoi mianownik: miły, miła.'],
        ['z', [['Jestem', 'czasownik'], ['studentem', 'narzędnik', 'N']]],
        ['z', [['Ona', 'kto?', 'M'], ['jest', 'czasownik'], ['miła', 'jaka?', 'M']]],
        ['tab', 'Kim jesteś?', ['Mężczyzna', 'Kobieta', 'Obrazek'], [['studentem', 'studentką', '🎓'], ['nauczycielem', 'nauczycielką', '🏫'], ['lekarzem', 'lekarką', '🩺'], ['kucharzem', 'kucharką', '👨‍🍳'], ['kierowcą', 'kierowcą', '🚌'], ['Polakiem', 'Polką', '🏡']]],
        ['d', [['👩', 'Marta', 'Cześć! Mam na imię Marta. A ty?'], ['🧑', 'Piotr', 'Jestem Piotr. Miło mi.'], ['👩', 'Marta', 'Mnie też miło. Skąd jesteś?'], ['🧑', 'Piotr', 'Jestem z Gdańska.']]],
        ['w', 'Po polsku często nie mówimy „ja”, „ty”, bo końcówka czasownika już pokazuje osobę: „Jestem z Łodzi”.']
      ],
      cwiczenia: [
        ['u', 'My ___ z Krakowa. (być)', 'jesteśmy'],
        ['u', 'Czy ty ___ studentką? (być)', 'jesteś'],
        ['w', 'Adam jest …', 'lekarzem', 'lekarz', 'lekarką'],
        ['w', 'Oni ___ w domu.', 'są', 'jest', 'jesteśmy'],
        ['z', 'Mam na imię Anna.']
      ]
    },
    {
      obrazek: '🔢', tytul: 'Liczby i wiek', cel: 'Policzysz do stu i powiesz, ile masz lat.',
      bloki: [
        ['tab', 'Liczby 0–10', ['Cyfra', 'Słowo'], [['0', 'zero'], ['1', 'jeden'], ['2', 'dwa'], ['3', 'trzy'], ['4', 'cztery'], ['5', 'pięć'], ['6', 'sześć'], ['7', 'siedem'], ['8', 'osiem'], ['9', 'dziewięć'], ['10', 'dziesięć']]],
        ['tab', 'Liczby 11–19', ['Cyfra', 'Słowo'], [['11', 'jedenaście'], ['12', 'dwanaście'], ['13', 'trzynaście'], ['14', 'czternaście'], ['15', 'piętnaście'], ['16', 'szesnaście'], ['17', 'siedemnaście'], ['18', 'osiemnaście'], ['19', 'dziewiętnaście']]],
        ['tab', 'Dziesiątki', ['Cyfra', 'Słowo'], [['20', 'dwadzieścia'], ['30', 'trzydzieści'], ['40', 'czterdzieści'], ['50', 'pięćdziesiąt'], ['60', 'sześćdziesiąt'], ['70', 'siedemdziesiąt'], ['80', 'osiemdziesiąt'], ['90', 'dziewięćdziesiąt'], ['100', 'sto']]],
        ['t', 'Wiek mówimy z czasownikiem „mieć”. Forma słowa „rok” zależy od liczby.'],
        ['tab', 'Rok, lata, lat', ['Liczba', 'Forma', 'Przykład'], [['1', 'rok', 'Mam rok.'], ['2, 3, 4, 22, 33, 44…', 'lata', 'Mam dwadzieścia dwa lata.'], ['5–21, 25–31…', 'lat', 'Mam piętnaście lat.']]],
        ['d', [['👵', 'Babcia', 'Ile masz lat, Zosiu?'], ['👧', 'Zosia', 'Mam siedem lat.']]],
        ['u', 'Uwaga na 12, 13 i 14: mówimy „dwanaście lat”, a nie „dwanaście lata”.']
      ],
      cwiczenia: [
        ['w', '15 to:', 'piętnaście', 'pięćdziesiąt', 'pięć'],
        ['u', 'Napisz słownie liczbę 40: ___', 'czterdzieści'],
        ['w', 'Mam 23 ___.', 'lata', 'lat', 'rok'],
        ['w', 'Ona ma 12 ___.', 'lat', 'lata', 'roki'],
        ['pary', [['7', 'siedem'], ['17', 'siedemnaście'], ['70', 'siedemdziesiąt'], ['9', 'dziewięć'], ['19', 'dziewiętnaście']]]
      ]
    },
    {
      obrazek: '🧱', tytul: 'Rodzaj: ten, ta, to', cel: 'Rozpoznasz rodzaj rzeczownika po końcówce.',
      bloki: [
        ['t', 'Każdy polski rzeczownik ma rodzaj. Od rodzaju zależy forma przymiotnika, zaimka i czasownika w czasie przeszłym.'],
        ['tab', 'Trzy rodzaje w liczbie pojedynczej', ['Rodzaj', 'Zaimek', 'Typowa końcówka', 'Przykłady'], [['męski 👨', 'ten', 'spółgłoska', 'dom, kot, stół'], ['żeński 👩', 'ta', '-a, czasem -i', 'mama, kawa, pani'], ['nijaki 🧸', 'to', '-o, -e, -ę, -um', 'okno, słońce, imię, muzeum']]],
        ['k', [['🏠', 'ten dom', 'rodzaj męski'], ['🌸', 'ta wiosna', 'rodzaj żeński'], ['🪟', 'to okno', 'rodzaj nijaki'], ['👨', 'ten tata', 'wyjątek: męski na -a'], ['🌃', 'ta noc', 'wyjątek: żeński na spółgłoskę'], ['🧂', 'ta sól', 'wyjątek: żeński na spółgłoskę']]],
        ['z', [['To', 'wskazanie'], ['jest', 'czasownik'], ['nowy', 'jaki?', 'M'], ['dom', 'co?', 'M']]],
        ['u', 'Słowa „tata”, „kolega”, „kierowca” kończą się na -a, ale są rodzaju męskiego: „mój kolega”.']
      ],
      cwiczenia: [
        ['w', '___ książka', 'ta', 'ten', 'to'],
        ['w', '___ jabłko', 'to', 'ta', 'ten'],
        ['w', '___ komputer', 'ten', 'to', 'ta'],
        ['w', '___ noc', 'ta', 'ten', 'to'],
        ['w', '___ kolega', 'ten', 'ta', 'to']
      ]
    },
    {
      obrazek: '👨‍👩‍👧', tytul: 'Rodzina i czasownik „mieć”', cel: 'Opowiesz o swojej rodzinie.',
      bloki: [
        ['k', [['👩', 'mama (matka)', 'kobieta, która ma dziecko'], ['👨', 'tata (ojciec)', 'mężczyzna, który ma dziecko'], ['👧', 'siostra', 'córka moich rodziców'], ['👦', 'brat', 'syn moich rodziców'], ['👵', 'babcia', 'mama mamy albo taty'], ['👴', 'dziadek', 'tata mamy albo taty'], ['💍', 'żona i mąż', 'małżeństwo'], ['👶', 'córka i syn', 'dzieci']]],
        ['tab', 'Odmiana: mieć', ['Liczba pojedyncza', 'Liczba mnoga'], [['ja mam', 'my mamy'], ['ty masz', 'wy macie'], ['on, ona ma', 'oni, one mają']]],
        ['t', 'Po „mieć” stoi biernik (kogo? co?). Rodzaj żeński zmienia -a na -ę. Rzeczowniki męskie żywe dostają końcówkę -a.'],
        ['tab', 'Mam kogo? co?', ['Mianownik', 'Biernik'], [['siostra', 'Mam siostrę.'], ['brat', 'Mam brata.'], ['dziecko', 'Mam dziecko.'], ['pies', 'Mam psa.'], ['dom', 'Mam dom.']]],
        ['z', [['Mam', 'czasownik'], ['młodszą', 'jaką?', 'B'], ['siostrę', 'kogo?', 'B']]]
      ],
      cwiczenia: [
        ['u', 'Mam ___. (siostra)', 'siostrę'],
        ['u', 'Czy masz ___? (brat)', 'brata'],
        ['u', 'Oni ___ dwoje dzieci. (mieć)', 'mają'],
        ['w', 'Mama mojej mamy to moja …', 'babcia', 'ciocia', 'siostra'],
        ['z', 'Mój brat ma psa.']
      ]
    },
    {
      obrazek: '🍎', tytul: 'Jedzenie i zamawianie', cel: 'Zamówisz coś w kawiarni.',
      bloki: [
        ['k', [['🍞', 'chleb', 'pieczywo z mąki'], ['🧈', 'masło', 'smarujemy nim chleb'], ['🧀', 'ser', 'z mleka'], ['🥚', 'jajko', 'znosi je kura'], ['🍎', 'jabłko', 'owoc'], ['🥕', 'marchewka', 'warzywo'], ['🍲', 'zupa', 'ciepłe danie w talerzu'], ['🥟', 'pierogi', 'ciasto z nadzieniem'], ['☕', 'kawa', 'gorący napój'], ['🍵', 'herbata', 'napój z liści'], ['🥤', 'sok', 'napój z owoców'], ['💧', 'woda', 'najzdrowszy napój']]],
        ['tab', 'Posiłki', ['Kiedy?', 'Posiłek'], [['rano 🌅', 'śniadanie'], ['po południu ☀️', 'obiad'], ['wieczorem 🌙', 'kolacja']]],
        ['t', '„Poproszę” to grzeczna prośba. Po nim stoi biernik: kawę, herbatę, sok.'],
        ['d', [['🧑‍🍳', 'Kelner', 'Dzień dobry. Co podać?'], ['👩', 'Ewa', 'Poproszę zupę pomidorową i wodę.'], ['🧑‍🍳', 'Kelner', 'Czy coś jeszcze?'], ['👩', 'Ewa', 'Nie, dziękuję. Ile płacę?'], ['🧑‍🍳', 'Kelner', 'Dwadzieścia pięć złotych.']]],
        ['w', 'Lubię + biernik: „Lubię kawę”. Lubię + bezokolicznik: „Lubię gotować”.']
      ],
      cwiczenia: [
        ['u', 'Poproszę ___. (kawa)', 'kawę'],
        ['u', 'Poproszę ___. (herbata)', 'herbatę'],
        ['w', 'Pierwszy posiłek dnia to:', 'śniadanie', 'kolacja', 'obiad'],
        ['w', 'Co jest warzywem?', 'marchewka', 'jabłko', 'chleb'],
        ['z', 'Poproszę sok i pierogi.']
      ]
    },
    {
      obrazek: '⚙️', tytul: 'Czas teraźniejszy', cel: 'Odmienisz czasowniki z czterech grup.',
      bloki: [
        ['t', 'Czasowniki odmieniamy przez osoby. Są cztery główne wzory. Zapamiętaj formy „ja” i „ty” — z nich zgadniesz resztę.'],
        ['tab', 'Cztery grupy koniugacyjne', ['Osoba', '-m, -sz: czytać', '-ę, -isz: robić', '-ę, -esz: pisać', '-em, -esz: umieć'], [['ja', 'czytam', 'robię', 'piszę', 'umiem'], ['ty', 'czytasz', 'robisz', 'piszesz', 'umiesz'], ['on, ona', 'czyta', 'robi', 'pisze', 'umie'], ['my', 'czytamy', 'robimy', 'piszemy', 'umiemy'], ['wy', 'czytacie', 'robicie', 'piszecie', 'umiecie'], ['oni, one', 'czytają', 'robią', 'piszą', 'umieją']]],
        ['k', [['📖', 'czytać', 'czytam książkę'], ['✍️', 'pisać', 'piszę list'], ['🍳', 'gotować', 'gotuję obiad'], ['🛌', 'spać', 'śpię w nocy'], ['🚶', 'iść', 'idę do szkoły'], ['💼', 'pracować', 'pracuję w biurze'], ['🗣️', 'mówić', 'mówię po polsku'], ['👂', 'słuchać', 'słucham muzyki']]],
        ['u', 'W czasownikach na -ować końcówka -ować zmienia się w -uję, -ujesz: pracować → pracuję, pracujesz; gotować → gotuję, gotujesz.'],
        ['tab', 'Ważne czasowniki nieregularne', ['Osoba', 'iść', 'jeść', 'wiedzieć', 'chcieć'], [['ja', 'idę', 'jem', 'wiem', 'chcę'], ['ty', 'idziesz', 'jesz', 'wiesz', 'chcesz'], ['on, ona', 'idzie', 'je', 'wie', 'chce'], ['my', 'idziemy', 'jemy', 'wiemy', 'chcemy'], ['wy', 'idziecie', 'jecie', 'wiecie', 'chcecie'], ['oni, one', 'idą', 'jedzą', 'wiedzą', 'chcą']]]
      ],
      cwiczenia: [
        ['u', 'Ja ___ gazetę. (czytać)', 'czytam'],
        ['u', 'Ty dużo ___. (pracować)', 'pracujesz'],
        ['u', 'Oni ___ obiad. (jeść)', 'jedzą'],
        ['u', 'My ___ list. (pisać)', 'piszemy'],
        ['w', 'Ona ___ po polsku.', 'mówi', 'mówisz', 'mówię']
      ]
    },
    {
      obrazek: '🗓️', tytul: 'Dni, miesiące, godziny', cel: 'Zapytasz o godzinę i umówisz się.',
      bloki: [
        ['tab', 'Dni tygodnia', ['Dzień', 'Kiedy?'], [['poniedziałek', 'w poniedziałek'], ['wtorek', 'we wtorek'], ['środa', 'w środę'], ['czwartek', 'w czwartek'], ['piątek', 'w piątek'], ['sobota', 'w sobotę'], ['niedziela', 'w niedzielę']]],
        ['tab', 'Miesiące i pory roku', ['Pora roku', 'Miesiące'], [['❄️ zima', 'grudzień, styczeń, luty'], ['🌷 wiosna', 'marzec, kwiecień, maj'], ['☀️ lato', 'czerwiec, lipiec, sierpień'], ['🍂 jesień', 'wrzesień, październik, listopad']]],
        ['t', 'O godzinę pytamy: „Która jest godzina?”. Odpowiadamy liczebnikiem porządkowym rodzaju żeńskiego.'],
        ['tab', 'Godziny', ['Zegar', 'Odpowiedź', 'O której?'], [['1:00 🕐', 'Jest pierwsza.', 'o pierwszej'], ['2:00 🕑', 'Jest druga.', 'o drugiej'], ['3:00 🕒', 'Jest trzecia.', 'o trzeciej'], ['5:00 🕔', 'Jest piąta.', 'o piątej'], ['7:30 🕢', 'Jest siódma trzydzieści.', 'o siódmej trzydzieści'], ['12:00 🕛', 'Jest dwunasta.', 'o dwunastej']]],
        ['d', [['🧑', 'Janek', 'O której jest film?'], ['👩', 'Kasia', 'W sobotę o szóstej.'], ['🧑', 'Janek', 'Świetnie, do soboty!']]]
      ],
      cwiczenia: [
        ['w', 'Po wtorku jest:', 'środa', 'czwartek', 'poniedziałek'],
        ['w', 'Latem są miesiące:', 'czerwiec, lipiec, sierpień', 'marzec, kwiecień, maj', 'grudzień, styczeń, luty'],
        ['u', 'Spotkamy się w ___. (sobota)', 'sobotę'],
        ['w', '4:00 to godzina:', 'czwarta', 'cztery', 'czwarty'],
        ['z', 'Która jest godzina?']
      ]
    },
    {
      obrazek: '🏡', tytul: 'Dom i pytanie „gdzie?”', cel: 'Powiesz, gdzie co leży.',
      bloki: [
        ['k', [['🍳', 'kuchnia', 'tu gotujemy'], ['🛋️', 'salon', 'tu odpoczywamy'], ['🛏️', 'sypialnia', 'tu śpimy'], ['🛁', 'łazienka', 'tu się myjemy'], ['🪑', 'krzesło', 'na nim siedzimy'], ['🛏️', 'łóżko', 'w nim śpimy'], ['🚪', 'drzwi', 'przez nie wchodzimy'], ['🪟', 'okno', 'przez nie patrzymy']]],
        ['t', 'Na pytanie „gdzie?” po słowach „w” i „na” używamy miejscownika.'],
        ['tab', 'Miejscownik — pierwsze wzory', ['Co to jest?', 'Gdzie?'], [['kuchnia', 'w kuchni'], ['łazienka', 'w łazience'], ['salon', 'w salonie'], ['dom', 'w domu'], ['stół', 'na stole'], ['łóżko', 'w łóżku'], ['szkoła', 'w szkole'], ['podłoga', 'na podłodze']]],
        ['tab', 'Przyimki miejsca z narzędnikiem', ['Przyimek', 'Obrazek', 'Przykład'], [['pod', '⬇️', 'Kot jest pod stołem.'], ['nad', '⬆️', 'Lampa wisi nad stołem.'], ['przed', '➡️', 'Rower stoi przed domem.'], ['za', '⬅️', 'Ogród jest za domem.'], ['między', '↔️', 'Stolik stoi między fotelami.']]],
        ['z', [['Książka', 'co?', 'M'], ['leży', 'czasownik'], ['na stole', 'gdzie?', 'Ms']]]
      ],
      cwiczenia: [
        ['u', 'Mama gotuje w ___. (kuchnia)', 'kuchni'],
        ['u', 'Kubek stoi na ___. (stół)', 'stole'],
        ['w', 'Kot śpi pod …', 'łóżkiem', 'łóżko', 'łóżku'],
        ['w', 'Gdzie się myjemy?', 'w łazience', 'w sypialni', 'w kuchni'],
        ['z', 'Pies leży pod stołem.']
      ]
    },
    {
      obrazek: '🗺️', tytul: 'Miasto i droga', cel: 'Zapytasz o drogę i zrozumiesz odpowiedź.',
      bloki: [
        ['k', [['🏫', 'szkoła', 'miejsce nauki'], ['🏥', 'szpital', 'tu leczą lekarze'], ['🏪', 'sklep', 'tu robimy zakupy'], ['🏦', 'bank', 'miejsce na pieniądze'], ['🚉', 'dworzec', 'stąd odjeżdżają pociągi'], ['🚏', 'przystanek', 'tu czekamy na autobus'], ['💊', 'apteka', 'tu kupujemy leki'], ['⛪', 'kościół', 'świątynia']]],
        ['k', [['⬅️', 'w lewo', 'skręć w lewo'], ['➡️', 'w prawo', 'skręć w prawo'], ['⬆️', 'prosto', 'idź prosto'], ['📍', 'blisko', 'niedaleko'], ['🔭', 'daleko', 'w dużej odległości']]],
        ['d', [['🧳', 'Turysta', 'Przepraszam, gdzie jest dworzec?'], ['👮', 'Policjant', 'Proszę iść prosto, a potem skręcić w prawo.'], ['🧳', 'Turysta', 'Czy to daleko?'], ['👮', 'Policjant', 'Nie, pięć minut pieszo.']]],
        ['t', '„Gdzie?” pyta o miejsce. „Dokąd?” pyta o cel drogi. Po „do” stoi dopełniacz: do szkoły, do sklepu, do domu.'],
        ['tab', 'Gdzie jestem? Dokąd idę?', ['Gdzie? (miejscownik)', 'Dokąd? (do + dopełniacz)'], [['w sklepie', 'do sklepu'], ['w szkole', 'do szkoły'], ['w aptece', 'do apteki'], ['na dworcu', 'na dworzec (na + biernik)']]]
      ],
      cwiczenia: [
        ['w', 'Leki kupisz w:', 'aptece', 'banku', 'szkole'],
        ['u', 'Idę do ___. (sklep)', 'sklepu'],
        ['u', 'Dzieci idą do ___. (szkoła)', 'szkoły'],
        ['w', '➡️ to:', 'w prawo', 'w lewo', 'prosto'],
        ['z', 'Gdzie jest przystanek autobusowy?']
      ]
    },
    {
      obrazek: '🎨', tytul: 'Kolory i przymiotniki', cel: 'Opiszesz rzeczy i ludzi.',
      bloki: [
        ['k', [['🔴', 'czerwony', 'jak mak'], ['🟠', 'pomarańczowy', 'jak pomarańcza'], ['🟡', 'żółty', 'jak słońce'], ['🟢', 'zielony', 'jak trawa'], ['🔵', 'niebieski', 'jak niebo'], ['🟣', 'fioletowy', 'jak śliwka'], ['🟤', 'brązowy', 'jak czekolada'], ['⚫', 'czarny', 'jak węgiel'], ['⚪', 'biały', 'jak śnieg']]],
        ['t', 'Przymiotnik ma taki sam rodzaj jak rzeczownik.'],
        ['tab', 'Końcówki przymiotników w mianowniku', ['Rodzaj', 'Pytanie', 'Przykład'], [['męski', 'jaki? (-y, -i)', 'czerwony samochód, tani bilet'], ['żeński', 'jaka? (-a)', 'czerwona róża, tania sukienka'], ['nijaki', 'jakie? (-e)', 'czerwone jabłko, tanie mleko']]],
        ['tab', 'Przeciwieństwa', ['Słowo', 'Przeciwieństwo'], [['duży 🐘', 'mały 🐭'], ['nowy ✨', 'stary 🏚️'], ['ładny 🌺', 'brzydki 🥀'], ['ciepły 🔥', 'zimny 🧊'], ['drogi 💎', 'tani 🪙'], ['długi 🐍', 'krótki ✂️'], ['dobry 👍', 'zły 👎']]]
      ],
      cwiczenia: [
        ['w', '___ sukienka', 'niebieska', 'niebieski', 'niebieskie'],
        ['w', '___ okno', 'duże', 'duży', 'duża'],
        ['w', 'Przeciwieństwo słowa „nowy” to:', 'stary', 'mały', 'tani'],
        ['pary', [['duży', 'mały'], ['ciepły', 'zimny'], ['drogi', 'tani'], ['długi', 'krótki'], ['dobry', 'zły']]],
        ['z', 'Mój nowy samochód jest czerwony.']
      ]
    },
    {
      obrazek: '❓', tytul: 'Pytania i przeczenia', cel: 'Zapytasz i zaprzeczysz.',
      bloki: [
        ['tab', 'Słowa pytające', ['Słowo', 'O co pyta?', 'Przykład'], [['kto?', 'o osobę', 'Kto to jest?'], ['co?', 'o rzecz', 'Co robisz?'], ['gdzie?', 'o miejsce', 'Gdzie mieszkasz?'], ['kiedy?', 'o czas', 'Kiedy wracasz?'], ['jak?', 'o sposób', 'Jak się masz?'], ['dlaczego?', 'o przyczynę', 'Dlaczego płaczesz?'], ['ile?', 'o liczbę', 'Ile to kosztuje?'], ['skąd?', 'o pochodzenie', 'Skąd jesteś?']]],
        ['t', 'Pytanie, na które odpowiadamy „tak” lub „nie”, zaczynamy od słowa „czy”.'],
        ['d', [['🧒', 'Staś', 'Czy lubisz mleko?'], ['👧', 'Hania', 'Nie, nie lubię mleka.']]],
        ['t', 'Po przeczeniu biernik zmienia się w dopełniacz. To bardzo ważna zasada!'],
        ['tab', 'Przeczenie', ['Twierdzenie (biernik)', 'Przeczenie (dopełniacz)'], [['Mam czas.', 'Nie mam czasu.'], ['Lubię kawę.', 'Nie lubię kawy.'], ['Widzę psa.', 'Nie widzę psa.'], ['Jem mięso.', 'Nie jem mięsa.']]],
        ['u', 'W polskim używamy podwójnego przeczenia: „Nikt nic nie wie”, „Nigdy nie palę”.']
      ],
      cwiczenia: [
        ['w', '___ to kosztuje?', 'Ile', 'Kto', 'Gdzie'],
        ['u', 'Nie mam ___. (czas)', 'czasu'],
        ['u', 'Nie lubię ___. (kawa)', 'kawy'],
        ['w', 'Wybierz poprawne zdanie:', 'Nikt nie przyszedł.', 'Nikt przyszedł.', 'Ktoś nikt przyszedł.'],
        ['z', 'Czy mówisz po polsku?']
      ]
    }
  ]
});
