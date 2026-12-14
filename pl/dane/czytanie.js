/* Napisy dodatkowych stron i teksty do czytania.
   Każdy tekst: tytul, obrazek, tekst (akapity oddzielone nową linią), slowa = pomoc przy trudnych słowach {słowo tak, jak jest w tekście (małe litery): [obrazek, forma podstawowa, znaczenie]},
   pytania = [[pytanie, dobra odpowiedź, zła, zła]] */
KURS.napisy = {
  loc: 'pl',
  wykres: { tytul: 'Twoje ostatnie 14 dni', opis: 'Dni z nauką:', cel: 'cel 20' },
  polecone: 'Twoje następne lekcje:',
  czyt: {
    tytul: 'Czytanie', intro: 'Krótkie teksty na każdy poziom. Kliknij słowo, którego nie znasz, i dodaj je do fiszek. Potem odpowiedz na pytania.',
    slowZapisanych: 'Słowa dodane z czytania', doPowtorek: 'Przejdź do powtórek', slow: 'słów',
    klik: 'Kliknij dowolne słowo w tekście, aby zobaczyć jego znaczenie.', panelPusty: 'Tutaj pojawi się znaczenie klikniętego słowa.',
    pytania: 'Pytania', zaliczone: 'Świetnie! Wynik:', jeszczeRaz: 'Przeczytaj tekst jeszcze raz i spróbuj ponownie. Wynik:',
    wszystkie: 'Wszystkie teksty', nastepny: 'Następny tekst', dodaj: 'Dodaj do moich fiszek', dodano: 'Dodano!', juzJest: 'To słowo jest już w fiszkach',
    brakHasla: 'Nie mam jeszcze objaśnienia tego słowa.', doSlownika: 'Szukaj w słowniku', wlasna: 'Wpisz własną notatkę (znaczenie)'
  },
  pis: {
    tytul: 'Pisanie', intro: 'Jedno małe zadanie na dzień. Napisz tekst, sprawdź go według listy, a potem porównaj z przykładem.',
    dzis: 'Zadanie na dziś', zadanie: 'Zadanie', minimum: 'Napisz co najmniej', zdan: 'zdań', slow: 'słów', zacznij: 'Zacznij pisać tutaj…',
    twojTekst: 'Twój tekst', lista: 'Lista do samodzielnego sprawdzenia', koniec: 'Skończyłem / skończyłam', juzGotowe: 'Gotowe', zaMalo: 'Napisz co najmniej',
    brawo: 'Brawo! Ten dzień pisania jest zaliczony.', wzor: 'Przykładowy tekst',
    porownaj: 'Nie kopiuj go. Porównaj: co zrobiłeś tak samo? Co możesz dodać następnym razem?',
    inne: 'Inne zadania na tym poziomie', zapis: 'Twój tekst zapisuje się tylko w tej przeglądarce.'
  },
  bl: {
    tytul: 'Częste błędy', intro: 'To błędy, które osoby uczące się polskiego robią bardzo często. Przeczytaj błędne zdanie, spróbuj poprawić je w myślach, a potem sprawdź.',
    pokaz: 'Pokaż poprawne zdanie', ukryj: 'Ukryj', testTytul: 'Sprawdź się', start: 'Start (8 pytań)', jeszczeRaz: 'Jeszcze raz',
    ktore: 'Które zdanie jest poprawne?', wynik: 'Wynik:'
  }
};

KURS.napisy.feed = {
 "tytul": "Feed",
 "dlaczego": "Dlaczego to błąd?",
 "znaczy": "znaczy",
 "pasuje": "pasuje tutaj",
 "przypadek": "Jaki przypadek?",
 "doMapy": "7 przypadków",
 "jakiPrzypadek": "W jakim przypadku jest zaznaczone słowo?",
 "przewin": "Dalej",
 "slowo": "Słowo",
 "pokazDef": "Pokaż znaczenie",
 "ukryjDef": "Ukryj znaczenie",
 "zapisz": "Zapisz do fiszek",
 "zapisano": "Zapisano",
 "wSlowniku": "Słownik",
 "ktoreSlowo": "Które słowo?",
 "uzupelnij": "Uzupełnij lukę",
 "cwiczenie": "Ćwiczenie",
 "wskazowka": "Wskazówka",
 "uwaga": "Uwaga",
 "blad": "Częsty błąd",
 "popraw": "Pokaż poprawne zdanie",
 "ukryj": "Ukryj",
 "czytanie": "Czytanie",
 "dobrze": "✅ Dobrze!",
 "zle": "❌ Poprawna odpowiedź:",
 "licznik": "Obejrzane karty:",
 "wszystkie": "Wszystkie",
 "odNowa": "Widziałeś wszystkie karty z tego poziomu! Zaczynamy od nowa, w innej kolejności."
};

KURS.teksty = {
  A1: [
    {
      obrazek: '👪', tytul: 'Moja rodzina',
      tekst: 'Mam na imię Marek. Mam trzydzieści lat. Mieszkam w Warszawie. Mam żonę i dwie córki. Żona ma na imię Ola. Ona jest lekarką.\nRano jemy śniadanie. Potem idę do pracy.',
      slowa: { 'imię': ['🏷️', 'imię', 'tak ktoś się nazywa, np. Marek'], 'trzydzieści': ['3️⃣', 'trzydzieści', 'liczba 30'], 'mieszkam': ['🏠', 'mieszkać', 'mieć dom w jakimś miejscu'], 'warszawie': ['🏙️', 'Warszawa', 'stolica Polski; „w Warszawie” = w tym mieście'], 'żonę': ['👰', 'żona', 'kobieta, z którą ktoś ma ślub'], 'córki': ['👧', 'córka', 'dziewczynka lub kobieta, która jest dzieckiem rodziców'], 'lekarką': ['🧑‍⚕️', 'lekarka', 'kobieta, która leczy ludzi'], 'rano': ['🌅', 'rano', 'wczesna część dnia'], 'jemy': ['🍽️', 'jeść', 'brać jedzenie do ust; „my jemy”'], 'śniadanie': ['🥣', 'śniadanie', 'pierwszy posiłek dnia'], 'potem': ['➡️', 'potem', 'później, po tym'], 'idę': ['🚶', 'iść', 'poruszać się na nogach; „ja idę”'], 'pracy': ['💼', 'praca', 'miejsce, gdzie się pracuje; „do pracy”'] },
      pytania: [['Ile lat ma Marek?', 'Trzydzieści.', 'Czterdzieści.', 'Dwadzieścia.'], ['Gdzie mieszka Marek?', 'W Warszawie.', 'W Krakowie.', 'W Gdańsku.'], ['Kim jest Ola?', 'Lekarką.', 'Nauczycielką.', 'Kucharką.']]
    },
    {
      obrazek: '🛒', tytul: 'W sklepie',
      tekst: 'Jestem w sklepie. Kupuję chleb, mleko i jabłka. Chleb kosztuje cztery złote. Mleko kosztuje trzy złote. Jabłka są drogie.\nPłacę dziesięć złotych. Pani mówi: „Dziękuję. Do widzenia!”',
      slowa: { 'sklepie': ['🏪', 'sklep', 'miejsce, gdzie kupujemy rzeczy'], 'kupuję': ['🛒', 'kupować', 'płacić pieniądze za rzecz; „ja kupuję”'], 'chleb': ['🍞', 'chleb', 'pieczywo'], 'mleko': ['🥛', 'mleko', 'biały napój od krowy'], 'jabłka': ['🍎', 'jabłko', 'okrągły owoc'], 'kosztuje': ['💰', 'kosztować', 'mieć jakąś cenę'], 'cztery': ['4️⃣', 'cztery', 'liczba 4'], 'złote': ['💵', 'złoty', 'polskie pieniądze'], 'trzy': ['3️⃣', 'trzy', 'liczba 3'], 'drogie': ['💸', 'drogi', 'kosztujący dużo'], 'płacę': ['💳', 'płacić', 'dawać pieniądze za coś'], 'dziesięć': ['🔟', 'dziesięć', 'liczba 10'], 'pani': ['👩', 'pani', 'grzeczne słowo o kobiecie'], 'mówi': ['💬', 'mówić', 'wypowiadać słowa'], 'dziękuję': ['🙏', 'dziękować', 'mówimy, gdy ktoś nam pomaga'] },
      pytania: [['Co kupuje bohater?', 'Chleb, mleko i jabłka.', 'Ser i wodę.', 'Kawę i herbatę.'], ['Ile kosztuje chleb?', 'Cztery złote.', 'Trzy złote.', 'Dziesięć złotych.'], ['Jakie są jabłka?', 'Drogie.', 'Tanie.', 'Małe.']]
    }
  ],
  A2: [
    {
      obrazek: '🏖️', tytul: 'Weekend nad morzem',
      tekst: 'W sobotę pojechaliśmy nad morze. Podróż pociągiem trwała trzy godziny. Pogoda była piękna, więc pływaliśmy i graliśmy w siatkówkę.\nWieczorem zjedliśmy rybę w małej restauracji. W niedzielę padał deszcz, dlatego poszliśmy do muzeum. Chcę tam wrócić latem.',
      slowa: { 'pojechaliśmy': ['🚗', 'pojechać', 'wyruszyć dokądś pojazdem; „my pojechaliśmy”'], 'morze': ['🌊', 'morze', 'duża woda słona'], 'podróż': ['🧳', 'podróż', 'jazda z jednego miejsca do drugiego'], 'pociągiem': ['🚆', 'pociąg', 'pojazd na szynach; „pociągiem” = jadąc pociągiem'], 'trwała': ['⏳', 'trwać', 'być w czasie; „trwała trzy godziny”'], 'pogoda': ['⛅', 'pogoda', 'słońce, deszcz, wiatr'], 'piękna': ['🌸', 'piękny', 'bardzo ładny'], 'pływaliśmy': ['🏊', 'pływać', 'poruszać się w wodzie'], 'graliśmy': ['⚽', 'grać', 'bawić się w grę'], 'siatkówkę': ['🏐', 'siatkówka', 'gra drużynowa z piłką i siatką'], 'zjedliśmy': ['🍽️', 'zjeść', 'zjeść do końca; „my zjedliśmy”'], 'rybę': ['🐟', 'ryba', 'zwierzę żyjące w wodzie, także jedzenie'], 'restauracji': ['🍴', 'restauracja', 'miejsce, gdzie się je posiłki'], 'padał': ['🌧️', 'padać', 'o deszczu: spadać z nieba'], 'deszcz': ['🌧️', 'deszcz', 'woda spadająca z chmur'], 'poszliśmy': ['🚶', 'pójść', 'iść do jakiegoś miejsca; „my poszliśmy”'], 'muzeum': ['🏛️', 'muzeum', 'miejsce, gdzie ogląda się stare lub ważne rzeczy'], 'wrócić': ['↩️', 'wrócić', 'pójść lub pojechać z powrotem'], 'latem': ['☀️', 'lato', 'najcieplejsza pora roku; „latem” = w lecie'] },
      pytania: [['Jak pojechali nad morze?', 'Pociągiem.', 'Autobusem.', 'Samolotem.'], ['Co robili w niedzielę?', 'Poszli do muzeum.', 'Pływali w morzu.', 'Grali w siatkówkę.'], ['Jaka była pogoda w sobotę?', 'Piękna.', 'Deszczowa.', 'Wietrzna.']]
    },
    {
      obrazek: '📱', tytul: 'Mój nowy telefon',
      tekst: 'Wczoraj kupiłem nowy telefon. Stary telefon był wolny i miał pięć lat. Nowy jest mniejszy, szybszy i tańszy, niż myślałem.\nAparat jest dużo lepszy. Mogę robić piękne zdjęcia i wysyłać je rodzinie. Bateria działa dłużej: ładuję telefon co dwa dni.',
      slowa: { 'wczoraj': ['⏪', 'wczoraj', 'dzień przed dzisiaj'], 'kupiłem': ['🛒', 'kupić', 'zapłacić za rzecz; „ja kupiłem”'], 'wolny': ['🐢', 'wolny', 'niedziałający szybko'], 'mniejszy': ['🔽', 'mały', 'większy lub mniejszy: „mniejszy” = bardziej mały'], 'szybszy': ['⚡', 'szybki', '„szybszy” = bardziej szybki'], 'tańszy': ['💸', 'tani', '„tańszy” = kosztujący mniej'], 'myślałem': ['💭', 'myśleć', 'używać głowy; „ja myślałem”'], 'aparat': ['📷', 'aparat', 'urządzenie do robienia zdjęć'], 'lepszy': ['👍', 'dobry', '„lepszy” = bardziej dobry'], 'zdjęcia': ['📸', 'zdjęcie', 'obraz zrobiony aparatem'], 'wysyłać': ['📤', 'wysyłać', 'sprawiać, że coś dociera do kogoś'], 'rodzinie': ['👪', 'rodzina', 'rodzice, dzieci, krewni; „rodzinie” = dla rodziny'], 'bateria': ['🔋', 'bateria', 'daje prąd telefonowi'], 'działa': ['⚙️', 'działać', 'pracować, funkcjonować'], 'dłużej': ['⏳', 'długo', '„dłużej” = przez więcej czasu'], 'ładuję': ['🔌', 'ładować', 'napełniać baterię prądem'] },
      pytania: [['Kiedy autor kupił telefon?', 'Wczoraj.', 'W zeszłym tygodniu.', 'Pięć lat temu.'], ['Co jest lepsze w nowym telefonie?', 'Aparat.', 'Kolor.', 'Cena starego.'], ['Jak często autor ładuje telefon?', 'Co dwa dni.', 'Codziennie.', 'Co tydzień.']]
    }
  ],
  B1: [
    {
      obrazek: '🌍', tytul: 'Nauka języka',
      tekst: 'Uczę się polskiego od trzech lat i zrobiłem duże postępy. Na początku bałem się mówić, bo myślałem, że będę robił błędy. Teraz wiem, że błędy są normalne. Gdybym nie robił błędów, nie nauczyłbym się tak dużo.\nRadzę innym: uczcie się trochę każdego dnia, czytajcie to, co was interesuje, i rozmawiajcie z ludźmi. Nie czekajcie, aż poczujecie się idealnie, bo nikt tak się nie czuje.',
      slowa: { 'postępy': ['📈', 'postęp', 'poprawa umiejętności z czasem'], 'bałem': ['😨', 'bać się', 'czuć strach; „ja bałem się”'], 'błędy': ['😬', 'błąd', 'coś zrobione źle'], 'nauczyłbym': ['📚', 'nauczyć się', 'zdobyć wiedzę; „nauczyłbym się” = tryb warunkowy'], 'radzę': ['💡', 'radzić', 'dawać komuś dobrą wskazówkę'], 'interesuje': ['🤔', 'interesować', 'budzić ciekawość'], 'czekajcie': ['⏳', 'czekać', 'zostawać do chwili, aż coś się stanie; rozkaz do „wy”'], 'poczujecie': ['💭', 'poczuć się', 'mieć jakieś uczucie; „wy poczujecie”'], 'idealnie': ['💯', 'idealnie', 'bez żadnych wad'], 'nikt': ['🙅', 'nikt', 'żadna osoba'] },
      pytania: [['Jak długo autor uczy się polskiego?', 'Trzy lata.', 'Rok.', 'Dziesięć lat.'], ['Co autor mówi o błędach?', 'Są normalne.', 'Trzeba ich unikać.', 'Są zawsze groźne.'], ['Co radzi autor?', 'Uczyć się trochę codziennie.', 'Uczyć się tylko raz w tygodniu.', 'Czekać, aż będzie się idealnie.']]
    },
    {
      obrazek: '🛒', tytul: 'Targ na rynku',
      tekst: 'W każdą sobotę rano na rynku jest targ. Rolnicy sprzedają świeże warzywa, owoce, ser i chleb. Ludzie, którzy mieszkają w pobliżu, przychodzą wcześnie, żeby kupić najlepsze produkty.\nMoja babcia chodzi tam od czterdziestu lat i zna wszystkich sprzedawców. Mówi, że jedzenie z targu smakuje lepiej niż jedzenie z supermarketu. Kiedy byłem dzieckiem, chodziłem tam z nią. Teraz pomagam jej nosić torby.',
      slowa: { 'targ': ['🛒', 'targ', 'miejsce na dworze, gdzie sprzedaje się produkty'], 'rynku': ['🏘️', 'rynek', 'główny plac w mieście'], 'rolnicy': ['🧑‍🌾', 'rolnik', 'osoba, która uprawia ziemię lub hoduje zwierzęta'], 'sprzedają': ['💰', 'sprzedawać', 'dawać rzecz za pieniądze'], 'świeże': ['🥬', 'świeży', 'nowy, nie stary'], 'warzywa': ['🥦', 'warzywo', 'roślina, którą jemy, np. marchew'], 'pobliżu': ['📍', 'pobliże', 'miejsce niedaleko; „w pobliżu”'], 'wcześnie': ['🌅', 'wcześnie', 'przed zwykłą porą'], 'produkty': ['📦', 'produkt', 'rzecz do kupienia'], 'sprzedawców': ['🧑‍💼', 'sprzedawca', 'osoba, która sprzedaje'], 'smakuje': ['👅', 'smakować', 'mieć jakiś smak'], 'supermarketu': ['🏬', 'supermarket', 'duży sklep z jedzeniem'], 'nosić': ['🎒', 'nosić', 'trzymać i zabierać gdzieś'], 'torby': ['👜', 'torba', 'rzecz do noszenia zakupów'] },
      pytania: [['Kiedy jest targ?', 'W soboty rano.', 'Codziennie.', 'W niedzielę wieczorem.'], ['Od jak dawna babcia chodzi na targ?', 'Od czterdziestu lat.', 'Od czterech lat.', 'Od czternastu lat.'], ['Co robi teraz autor?', 'Pomaga nosić torby.', 'Sprzedaje warzywa.', 'Nie chodzi tam.']]
    }
  ],
  B2: [
    {
      obrazek: '🏠', tytul: 'Praca zdalna',
      tekst: 'Od czasu pandemii miliony ludzi pracują w domu, a opinie na ten temat są podzielone. Zwolennicy twierdzą, że praca zdalna oszczędza czas i pieniądze, ponieważ nie trzeba dojeżdżać do biura. Pracownicy mogą też elastyczniej planować dzień, co według wielu z nich zwiększa wydajność.\nKrytycy zauważają jednak, że w domu można czuć się samotnie. Chociaż rozmowy wideo pomagają, nie zastępują zwykłych rozmów w biurze. Wydaje się, że najlepszym rozwiązaniem jest kompromis: kilka dni w domu i kilka dni w biurze.',
      slowa: { 'pandemii': ['🦠', 'pandemia', 'choroba rozprzestrzeniona na cały świat'], 'zwolennicy': ['👍', 'zwolennik', 'osoba, która popiera jakiś pomysł'], 'twierdzą': ['💬', 'twierdzić', 'mówić, że coś jest prawdą'], 'zdalna': ['🏠', 'zdalny', 'wykonywany z oddali, np. z domu'], 'oszczędza': ['💰', 'oszczędzać', 'nie tracić; zachowywać'], 'dojeżdżać': ['🚆', 'dojeżdżać', 'jeździć regularnie do pracy lub szkoły'], 'elastyczniej': ['🤸', 'elastycznie', 'w sposób, który łatwo dostosować'], 'wydajność': ['📈', 'wydajność', 'ile pracy można zrobić w danym czasie'], 'krytycy': ['🧐', 'krytyk', 'osoba, która wskazuje wady'], 'samotnie': ['😔', 'samotnie', 'bez innych ludzi'], 'zastępują': ['🔄', 'zastępować', 'robić coś zamiast czegoś innego'], 'kompromis': ['🤝', 'kompromis', 'zgoda, w której obie strony coś odpuszczają'], 'rozwiązaniem': ['💡', 'rozwiązanie', 'sposób na problem'] },
      pytania: [['Dlaczego zwolennicy lubią pracę zdalną?', 'Oszczędza czas i pieniądze.', 'Jest bardziej samotna.', 'Wymaga dojazdu.'], ['Jaką wadę wymieniono?', 'Można czuć się samotnie.', 'Jest zawsze tańsza.', 'Droga jest dłuższa.'], ['Co proponuje autor?', 'Połączenie domu i biura.', 'Tylko pracę w biurze.', 'Tylko pracę w domu.']]
    },
    {
      obrazek: '🔬', tytul: 'Sen i pamięć',
      tekst: 'Naukowcy od dawna wiedzą, że sen jest ważny dla zdrowia, ale najnowsze badania pokazują, że odgrywa też kluczową rolę w pamięci. Podczas snu mózg porządkuje informacje, które otrzymał w ciągu dnia. Zachowuje to, co ważne, i usuwa to, co zbędne.\nUczniowie, którzy dobrze się wyspali po nauce, zapamiętują znacznie więcej niż ci, którzy nie spali całą noc. Eksperci zalecają dorosłym od siedmiu do dziewięciu godzin snu i radzą unikać ekranów przed snem.',
      slowa: { 'naukowcy': ['🔬', 'naukowiec', 'osoba, która prowadzi badania'], 'badania': ['🧪', 'badanie', 'staranna nauka w celu poznania faktów'], 'kluczową': ['🔑', 'kluczowy', 'bardzo ważny'], 'pamięci': ['🧠', 'pamięć', 'zdolność zapamiętywania'], 'porządkuje': ['🗂️', 'porządkować', 'układać rzeczy w ładny porządek'], 'zachowuje': ['📌', 'zachowywać', 'nie tracić, zatrzymywać'], 'usuwa': ['🗑️', 'usuwać', 'zabierać, wyrzucać'], 'zbędne': ['🙅', 'zbędny', 'niepotrzebny'], 'wyspali': ['😴', 'wyspać się', 'spać tyle, ile trzeba'], 'zapamiętują': ['🧠', 'zapamiętywać', 'trzymać w pamięci'], 'zalecają': ['📋', 'zalecać', 'radzić z wagą eksperta'], 'unikać': ['🚫', 'unikać', 'trzymać się z daleka od czegoś'], 'ekranów': ['📱', 'ekran', 'płaska część telefonu lub telewizora'] },
      pytania: [['Co robi mózg podczas snu?', 'Porządkuje informacje.', 'Przestaje pracować.', 'Zapomina wszystko.'], ['Ile snu zalecają eksperci dorosłym?', 'Od siedmiu do dziewięciu godzin.', 'Od czterech do sześciu godzin.', 'Od dziesięciu do dwunastu godzin.'], ['Dlaczego warto unikać ekranów przed snem?', 'Światło utrudnia zasypianie.', 'Są drogie.', 'Są zbyt głośne.']]
    }
  ],
  C1: [
    {
      obrazek: '🤫', tytul: 'W obronie ciszy',
      tekst: 'W czasach nieustannych powiadomień cisza stała się towarem deficytowym. Rzadko zdarza się nam spędzić choćby godzinę bez żadnego hałasu: muzyki, ruchu ulicznego czy niekończącego się gwaru mediów społecznościowych. Tymczasem badania sugerują, że cisza jest nie tylko przyjemna, lecz także niezbędna dla twórczego myślenia.\nWielu uczestników kilkudniowych rekolekcji w milczeniu twierdzi, że ich umysły są jaśniejsze i łatwiej im się skupić. Byłoby jednak mylące twierdzić, że cisza jest lekiem dla wszystkich. Dla niektórych długotrwały spokój bywa niepokojący. Rozsądny wniosek brzmi więc: nie rezygnujmy z hałasu całkowicie, lecz celowo twórzmy w codzienności małe wyspy ciszy.',
      slowa: { 'nieustannych': ['♾️', 'nieustanny', 'ciągły, bez przerwy'], 'powiadomień': ['🔔', 'powiadomienie', 'krótka wiadomość na telefonie'], 'deficytowym': ['📉', 'deficytowy', 'taki, którego jest za mało'], 'gwaru': ['🗣️', 'gwar', 'hałas wielu rozmów naraz'], 'niezbędna': ['❗', 'niezbędny', 'konieczny'], 'twórczego': ['🎨', 'twórczy', 'taki, który tworzy nowe rzeczy'], 'rekolekcji': ['🏔️', 'rekolekcje', 'kilka dni ciszy i skupienia'], 'skupić': ['🎯', 'skupić się', 'myśleć tylko o jednej rzeczy'], 'mylące': ['❓', 'mylący', 'prowadzący do błędu'], 'niepokojący': ['😟', 'niepokojący', 'wywołujący niepokój'], 'rozsądny': ['🧠', 'rozsądny', 'mądry i rozważny'], 'celowo': ['🎯', 'celowo', 'specjalnie, z zamiarem'], 'rezygnujmy': ['🚪', 'rezygnować', 'przestawać coś robić; „my rezygnujmy” = zachęta'] },
      pytania: [['Co sugerują badania o ciszy?', 'Jest ważna dla twórczego myślenia.', 'Zawsze szkodzi.', 'Zmniejsza wydajność.'], ['Co autor mówi o ciszy jako lekarstwie?', 'Nie jest lekiem dla wszystkich.', 'Leczy każdego.', 'Nigdy nie pomaga.'], ['Jaki wniosek proponuje autor?', 'Tworzyć małe wyspy ciszy.', 'Usunąć cały hałas.', 'Ignorować ciszę.']]
    },
    {
      obrazek: '🏙️', tytul: 'Miasta przyszłości',
      tekst: 'W 2050 roku w miastach będzie mieszkać prawie siedem na dziesięć osób. Ten bezprecedensowy wzrost rodzi pytania, których urbaniści nie mogą już ignorować. Jak zapewnić mieszkania tak wielu ludziom, nie niszcząc środowiska? Jak wyglądałoby naprawdę zrównoważone miasto?\nNiektórzy architekci opowiadają się za gęstą zabudową, w której sklepy, szkoły i miejsca pracy znajdują się w zasięgu spaceru. Inni pokładają nadzieję w technologii: czujnikach sterujących ruchem, budynkach produkujących własną energię i ogrodach na dachach. Często pomija się jednak to, że miasto to nie tylko zbiór budynków. To ludzie nadają mu charakter, a plan, który ich pomija, raczej się nie powiedzie.',
      slowa: { 'bezprecedensowy': ['🌟', 'bezprecedensowy', 'taki, który nigdy wcześniej się nie zdarzył'], 'urbaniści': ['📐', 'urbanista', 'osoba, która planuje miasta'], 'ignorować': ['🙈', 'ignorować', 'nie zwracać uwagi'], 'zrównoważone': ['♻️', 'zrównoważony', 'taki, który nie niszczy środowiska'], 'opowiadają': ['📣', 'opowiadać się', 'popierać jakiś pomysł; „opowiadają się za”'], 'gęstą': ['🏘️', 'gęsty', 'z wieloma rzeczami blisko siebie'], 'zabudową': ['🏢', 'zabudowa', 'budynki w jakimś miejscu'], 'zasięgu': ['📏', 'zasięg', 'odległość, do której można dojść'], 'pokładają': ['🙏', 'pokładać', 'mieć nadzieję; „pokładać nadzieję w…”'], 'czujnikach': ['📡', 'czujnik', 'urządzenie, które coś wykrywa'], 'pomija': ['⏭️', 'pomijać', 'nie brać pod uwagę'], 'powiedzie': ['🍀', 'powieść się', 'udać się, zakończyć się sukcesem'] },
      pytania: [['Co będzie w 2050 roku?', 'Prawie siedem na dziesięć osób zamieszka w miastach.', 'Miasta będą mniejsze.', 'Samochody znikną.'], ['Co proponują niektórzy architekci?', 'Gęstą zabudowę w zasięgu spaceru.', 'Więcej autostrad.', 'Większe parkingi.'], ['Co często się pomija?', 'Ludzi, którzy mieszkają w mieście.', 'Cenę budynków.', 'Pogodę.']]
    }
  ],
  C2: [
    {
      obrazek: '🎭', tytul: 'Paradoks wyboru',
      tekst: 'Powszechnie uważa się, że większy wybór oznacza większą wolność, a większa wolność – większe szczęście. Tymczasem badania psychologiczne podważyły to wygodne założenie. Gdy zaproponowano klientom trzydzieści rodzajów dżemu, kupowali go rzadziej niż ci, którym pokazano tylko sześć.\nWyjaśnienie tkwi w ciężarze porównywania: każda kolejna opcja budzi natrętne podejrzenie, że przeoczyliśmy coś lepszego, tak że nawet trafna decyzja pozostawia osad żalu. Nie znaczy to, że wybór jest złem. Mądrość polega raczej na tym, by wiedzieć, kiedy przestać szukać, a tej umiejętności, jak na ironię, obfitość możliwości nie ułatwia.',
      slowa: { 'powszechnie': ['🌐', 'powszechnie', 'przez wszystkich, bardzo często'], 'podważyły': ['❓', 'podważyć', 'wywołać wątpliwość w czymś'], 'założenie': ['📌', 'założenie', 'myśl przyjęta bez dowodu'], 'tkwi': ['📍', 'tkwić', 'znajdować się głęboko w czymś'], 'natrętne': ['😣', 'natrętny', 'taki, który nie daje spokoju'], 'podejrzenie': ['🕵️', 'podejrzenie', 'myśl, że coś może być prawdą'], 'przeoczyliśmy': ['🙈', 'przeoczyć', 'nie zauważyć'], 'trafna': ['🎯', 'trafny', 'dobrze dobrany'], 'osad': ['🫖', 'osad', 'to, co zostaje na dnie'], 'żalu': ['😔', 'żal', 'smutek z powodu tego, co się stało'], 'obfitość': ['🌾', 'obfitość', 'bardzo duża ilość'] },
      pytania: [['Co pokazało badanie o dżemie?', 'Mniej rodzajów – więcej zakupów.', 'Ludzie zawsze wolą więcej rodzajów.', 'Nikt nie kupuje dżemu.'], ['Co powoduje trwały żal?', 'Podejrzenie, że istnieje lepsza opcja.', 'Wysoka cena.', 'Brak czasu.'], ['Czym jest mądrość według autora?', 'Wiedzą, kiedy przestać szukać.', 'Posiadaniem wielu opcji.', 'Niewybieraniem niczego.']]
    },
    {
      obrazek: '📜', tytul: 'Trwałość przysłów',
      tekst: 'Przysłowia są skamieniałościami ludowej mądrości. Ściśnięte w kilku słowach, zachowują doświadczenie pokoleń, a właśnie ich zwięzłość pozwoliła im przetrwać, gdy bardziej rozbudowane nauki poszły w zapomnienie.\nIch autorytet nie jest jednak niepodważalny. Mówi się: „Dwa razy mierz, raz tnij”, ale równie dobrze: „Kto nie ryzykuje, ten nie pije szampana”. Przysłowie okazuje się więc mniej prawem, a bardziej soczewką: nie mówi, co robić, lecz zachęca, by spojrzeć na sytuację w określonym świetle. Być może właśnie ta wieloznaczność tłumaczy ich trwałość.',
      slowa: { 'skamieniałościami': ['🦴', 'skamieniałość', 'bardzo stara pozostałość życia zamieniona w kamień'], 'ludowej': ['🧑‍🌾', 'ludowy', 'należący do zwykłych ludzi'], 'ściśnięte': ['🗜️', 'ściśnięty', 'zmniejszony, skrócony'], 'pokoleń': ['👴', 'pokolenie', 'ludzie w podobnym wieku'], 'zwięzłość': ['✂️', 'zwięzłość', 'krótkość wypowiedzi'], 'przetrwać': ['🛡️', 'przetrwać', 'nie zniknąć mimo trudności'], 'rozbudowane': ['🏗️', 'rozbudowany', 'długi i pełen szczegółów'], 'autorytet': ['👑', 'autorytet', 'siła ważnego zdania'], 'niepodważalny': ['🔒', 'niepodważalny', 'taki, którego nie można zakwestionować'], 'soczewką': ['🔍', 'soczewka', 'szkło, przez które patrzymy na coś inaczej'], 'wieloznaczność': ['❔', 'wieloznaczność', 'możliwość kilku znaczeń'], 'trwałość': ['⏳', 'trwałość', 'to, że coś długo istnieje'] },
      pytania: [['Dlaczego przysłowia przetrwały?', 'Są krótkie.', 'Są bardzo długie.', 'Są nowe.'], ['Z czym autor porównuje przysłowie?', 'Z soczewką.', 'Z prawem.', 'Z mapą.'], ['Co tłumaczy ich trwałość według autora?', 'Wieloznaczność.', 'Surowe zasady.', 'Długość.']]
    }
  ]
};

/* Małe słowa pomocnicze: słowo → [obrazek, forma podstawowa, znaczenie] */
KURS.slowaPomocnicze = (function () {
  var s = {};
  function d(lista, emoji, baza, znaczenie) { lista.split(' ').forEach(function (w) { s[w] = [emoji, baza || w, znaczenie]; }); }
  d('i', '➕', 'i', 'łączy słowa lub zdania');
  d('a', '↔️', 'a', 'pokazuje różnicę lub kontrast');
  d('ale', '↔️', 'ale', 'pokazuje sprzeczność');
  d('lub albo', '🔀', 'lub / albo', 'pokazuje wybór');
  d('bo ponieważ', '❓', 'bo / ponieważ', 'podaje powód');
  d('że', '🔗', 'że', 'łączy zdania; np. „Wiem, że…”');
  d('żeby', '🎯', 'żeby', 'pokazuje cel');
  d('jeśli jeżeli', '🌦️', 'jeśli', 'pokazuje warunek');
  d('gdy kiedy', '🕐', 'gdy / kiedy', 'w tym czasie, w którym');
  d('więc', '➡️', 'więc', 'dlatego, w takim razie');
  d('dlatego', '➡️', 'dlatego', 'z tego powodu');
  d('jednak', '↔️', 'jednak', 'ale; mimo to');
  d('chociaż', '🌧️', 'chociaż', 'mimo że');
  d('tymczasem', '⏱️', 'tymczasem', 'w tym samym czasie; natomiast');
  d('nie', '🚫', 'nie', 'robi zdanie przeczącym');
  d('tak', '✅', 'tak', 'w taki sposób; także słowo, którym się zgadzamy');
  d('już', '⏩', 'już', 'wcześniej niż się spodziewano');
  d('też także', '➕', 'też / także', 'również');
  d('tylko', '1️⃣', 'tylko', 'i nic więcej');
  d('bardzo', '➕', 'bardzo', 'w wysokim stopniu');
  d('tu tutaj', '📍', 'tu', 'w tym miejscu');
  d('tam', '📍', 'tam', 'w tamtym miejscu');
  d('dużo', '📊', 'dużo', 'wielka ilość');
  d('się', '🔄', 'się', 'słowo przy czasownikach zwrotnych, np. „uczę się”');
  d('jest są', '🧍', 'być', 'forma słowa „być”: ktoś lub coś istnieje');
  d('był była było byli były', '🧍', 'być', 'przeszła forma słowa „być”');
  d('będzie będą', '🧍', 'być', 'przyszła forma słowa „być”');
  d('mam ma mają', '🎁', 'mieć', 'posiadać; „mam” = ja mam');
  d('miał', '🎁', 'mieć', 'przeszła forma słowa „mieć”');
  d('mogę można może', '💪', 'móc', 'mieć możliwość; „można” = jest możliwe');
  d('ja', '🙋', 'ja', 'słowo, którym mówię o sobie');
  d('on ona ono', '👤', 'on / ona / ono', 'osoba lub rzecz, o której mówimy');
  d('my', '👫', 'my', 'ja i inni');
  d('oni', '👥', 'oni', 'inni ludzie');
  d('ich', '👥', 'ich', 'należący do nich; także „ich” jako dopełnienie');
  d('mi', '🙋', 'ja', 'dla mnie');
  d('mnie', '🙋', 'ja', 'mnie; formy od słowa „ja”');
  d('jej', '👩', 'ona', 'należący do niej');
  d('jego', '👨', 'on', 'należący do niego');
  d('nam', '👫', 'my', 'dla nas');
  d('moja mój moje', '🙋', 'mój', 'należący do mnie');
  d('w', '📦', 'w', 'wewnątrz; w miesiącu, w mieście');
  d('na', '⬆️', 'na', 'na powierzchni; na dzień lub czas');
  d('z', '🤝', 'z', 'razem z; pochodzący z');
  d('do', '➡️', 'do', 'w kierunku; aż do');
  d('od', '↗️', 'od', 'początek miejsca lub czasu');
  d('po', '⏭️', 'po', 'później niż; po czymś');
  d('przed', '⏮️', 'przed', 'wcześniej niż; z przodu');
  d('o', '💬', 'o', 'na temat');
  d('dla', '🎁', 'dla', 'w intencji kogoś');
  d('bez', '🚫', 'bez', 'nie mając');
  d('przez', '↔️', 'przez', 'poprzez; w czasie');
  d('za', '↪️', 'za', 'z tyłu; w zamian');
  d('co', '📦', 'co', 'pyta o rzecz');
  d('kto', '👤', 'kto', 'pyta o osobę');
  d('który która które', '👉', 'który', 'pyta o wybór lub łączy zdania');
  d('to', '👆', 'to', 'ta rzecz; wskazuje');
  d('tego', '👆', 'to', 'forma słowa „to”');
  d('ten', '👆', 'ten', 'wskazuje bliską rzecz (rodzaj męski)');
  d('ta', '👆', 'ta', 'wskazuje bliską rzecz (rodzaj żeński)');
  d('ci te', '👆', 'ci / te', 'wskazuje wiele osób lub rzeczy');
  d('raz', '1️⃣', 'raz', 'jeden raz; jedna okazja');d('dwa', '2️⃣', 'dwa', 'liczba 2');
  d('roku lat lata', '📅', 'rok', 'dwanaście miesięcy');
  d('dnia dni dzień', '📅', 'dzień', 'dwadzieścia cztery godziny');
  d('rzadko', '🔻', 'rzadko', 'nie często');
  d('często', '🔁', 'często', 'wiele razy');
  d('zawsze', '♾️', 'zawsze', 'za każdym razem');
  d('nigdy', '🚫', 'nigdy', 'w żadnym czasie');
  return s;
})();
