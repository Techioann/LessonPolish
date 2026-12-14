/* Mapa gramatyki: siedem przypadków, części mowy, tryby i czasy.
   Teksty do dopasowania: słowo lub grupa słów w nawiasach klamrowych {słowo|KOD} jest do rozpoznania. */
KURS.mapa = {};

/* ---------- 1. Siedem przypadków ---------- */
KURS.mapa.zdanieDoKolejnosci = 'Mama Daje Cukierki Bardzo Niegrzecznym Małym Wnukom';

KURS.mapa.przypadki = [
  {
    kod: 'M', nazwa: 'Mianownik', pytania: 'kto? co?', obrazek: '🙋', scena: ['🐈', 'To jest kot.'],
    kiedy: ['podmiot zdania: kto coś robi? (Kot śpi.)', 'po „to jest”, „to są” (To jest mój brat.)', 'forma w słowniku'],
    przyimki: [],
    czasowniki: ['być (kto? co? – To jest dom.)', 'nazywać się (Ten pies nazywa się Burek.)'],
    koncowki: [['męski', 'kot, dom', 'koty, domy, studenci'], ['żeński', 'mama, noc', 'mamy, noce'], ['nijaki', 'okno, morze', 'okna, morza']],
    przyklady: [['🐕', '{Pies} biega po parku.'], ['👩‍🏫', '{Nauczycielka} czyta książkę.'], ['🌧️', 'Dziś pada {deszcz}.']],
    blad: ['To jest kota.', 'To jest kot.', 'Po „to jest” zawsze mianownik.']
  },
  {
    kod: 'D', nazwa: 'Dopełniacz', pytania: 'kogo? czego?', obrazek: '🚫', scena: ['🚫🐈', 'Nie ma kota.'],
    kiedy: ['przeczenie: nie mam, nie widzę, nie lubię (Nie mam czasu.)', 'ilość: dużo, mało, kilo, butelka (butelka wody)', 'czyje? (dom mamy, samochód taty)', 'po liczebnikach od pięciu (pięć kotów)', 'data (pierwszego maja)'],
    przyimki: ['bez', 'dla', 'do', 'od', 'z (skąd?)', 'u', 'obok', 'koło', 'podczas', 'według', 'wśród', 'zamiast', 'blisko'],
    czasowniki: ['szukać', 'potrzebować', 'bać się', 'uczyć się', 'słuchać', 'używać', 'życzyć', 'zapomnieć'],
    koncowki: [['męski', '-a (kota), często -u (domu)', '-ów (kotów, domów)'], ['żeński', '-y / -i (mamy, nocy)', 'bez końcówki (kobiet), -i (nocy)'], ['nijaki', '-a (okna)', 'bez końcówki (okien)']],
    przyklady: [['🥛', 'Poproszę szklankę {mleka}.'], ['🎁', 'To prezent dla {siostry}.'], ['🔍', 'Szukam {kluczy}.']],
    blad: ['Nie mam czas.', 'Nie mam czasu.', 'Po przeczeniu dopełnienie przechodzi w dopełniacz.']
  },
  {
    kod: 'C', nazwa: 'Celownik', pytania: 'komu? czemu?', obrazek: '🎯', scena: ['🥛➡️🐈', 'Daję mleko kotu.'],
    kiedy: ['odbiorca: komu daję, pokazuję, mówię?', 'po czasownikach: pomagać, dziękować, ufać', 'uczucia i stany: Jest mi zimno. Podoba mi się.'],
    przyimki: ['dzięki', 'ku', 'przeciw / przeciwko', 'wbrew'],
    czasowniki: ['dawać', 'pomagać', 'dziękować', 'ufać', 'wierzyć', 'przyglądać się', 'podobać się', 'kibicować'],
    koncowki: [['męski', '-owi (studentowi), wyjątki: kotu, psu, panu', '-om (kotom)'], ['żeński', '-e / -i / -y (kobiecie, nocy)', '-om (kobietom)'], ['nijaki', '-u (oknu)', '-om (oknom)']],
    przyklady: [['🎂', 'Kupiłem tort {mamie}.'], ['🤝', 'Pomagam {koledze}.'], ['🙏', 'Dziękuję {pani}.']],
    blad: ['Pomagam mama.', 'Pomagam mamie.', 'Pomagać – komu? – zawsze celownik.']
  },
  {
    kod: 'B', nazwa: 'Biernik', pytania: 'kogo? co?', obrazek: '👀', scena: ['👀🐈', 'Widzę kota.'],
    kiedy: ['dopełnienie po większości czasowników: mam, lubię, widzę, kupuję', 'kierunek po „na” i „w” (idę na pocztę, jadę w góry)', 'czas: w poniedziałek, na tydzień, przez rok'],
    przyimki: ['przez', 'na (dokąd?)', 'w (dokąd? kiedy?)', 'za (za co? – dziękuję za pomoc)', 'o (prosić o coś)', 'nad / pod / przed / między (dokąd?)'],
    czasowniki: ['mieć', 'lubić', 'kochać', 'widzieć', 'kupować', 'jeść', 'pić', 'czytać', 'znać'],
    koncowki: [['męski', 'żywotny = D (kota), nieżywotny = M (dom)', 'osoby = D (studentów), reszta = M (koty)'], ['żeński', '-ę (kobietę, kawę), na spółgłoskę = M (noc)', '= M (kobiety)'], ['nijaki', '= M (okno)', '= M (okna)']],
    przyklady: [['☕', 'Piję {kawę}.'], ['🏔️', 'Jedziemy w {góry}.'], ['📅', 'Do zobaczenia w {piątek}!']],
    blad: ['Lubię kawa.', 'Lubię kawę.', 'Lubić – kogo? co? – biernik. Rzeczowniki na -a mają -ę.']
  },
  {
    kod: 'N', nazwa: 'Narzędnik', pytania: 'z kim? z czym? (kim? czym?)', obrazek: '🛠️', scena: ['🧒🤝🐈', 'Bawię się z kotem.'],
    kiedy: ['z kim? razem (z mamą, z przyjacielem)', 'narzędzie: czym? (piszę długopisem)', 'środek transportu (jadę autobusem)', 'zawód i rola po „być” (jestem lekarzem)', 'miejsce: nad, pod, przed, za, między (gdzie?)'],
    przyimki: ['z (z kim?)', 'nad', 'pod', 'przed', 'za', 'między'],
    czasowniki: ['być (kim?)', 'zostać', 'interesować się', 'zajmować się', 'opiekować się', 'rządzić', 'kierować', 'martwić się'],
    koncowki: [['męski', '-em (kotem, domem)', '-ami (kotami), wyjątek: ludźmi'], ['żeński', '-ą (kobietą, nocą)', '-ami (kobietami)'], ['nijaki', '-em (oknem)', '-ami (oknami), wyjątek: dziećmi']],
    przyklady: [['🚌', 'Jadę do pracy {autobusem}.'], ['🩺', 'Moja siostra jest {lekarką}.'], ['🌉', 'Mieszkam nad {rzeką}.']],
    blad: ['Jestem student.', 'Jestem studentem.', 'Po „być” zawód i rola stoją w narzędniku.']
  },
  {
    kod: 'Ms', nazwa: 'Miejscownik', pytania: 'o kim? o czym? (gdzie?)', obrazek: '📍', scena: ['💭🐈', 'Myślę o kocie.'],
    kiedy: ['zawsze z przyimkiem!', 'miejsce: gdzie? (w Krakowie, na stole)', 'temat: o czym? (mówię o pracy)', 'po czymś: po obiedzie, po lekcji', 'przy kimś, przy czymś (przy oknie)'],
    przyimki: ['w (gdzie?)', 'na (gdzie?)', 'o (o czym?)', 'przy', 'po (po czym?)'],
    czasowniki: ['mówić o', 'myśleć o', 'marzyć o', 'pamiętać o', 'mieszkać w', 'zależeć na'],
    koncowki: [['męski', '-e (kocie, studencie), -u (domu)', '-ach (kotach)'], ['żeński', '-e / -i / -y (kobiecie, nocy)', '-ach (kobietach)'], ['nijaki', '-e / -u (oknie, dziecku)', '-ach (oknach)']],
    przyklady: [['🏙️', 'Mieszkam w {Warszawie}.'], ['📖', 'Książka leży na {stole}.'], ['🍽️', 'Po {obiedzie} idziemy na spacer.']],
    blad: ['Mieszkam w Warszawa.', 'Mieszkam w Warszawie.', 'Po „w” (gdzie?) – miejscownik.']
  },
  {
    kod: 'W', nazwa: 'Wołacz', pytania: 'o! (zwracamy się do kogoś)', obrazek: '📣', scena: ['📣🐈', 'Kocie, chodź!'],
    kiedy: ['zwracanie się do kogoś (Mamo! Tato!)', 'grzecznie: Panie profesorze! Pani doktor!', 'w listach: Droga Anno, Drogi Marku', 'niektóre formy wołacza wyglądają jak mianownik: pani, państwo (Szanowni państwo!)'],
    przyimki: [],
    czasowniki: [],
    koncowki: [['męski', '-e / -u (kocie, panie, synu)', '= M (koty, panowie)'], ['żeński', '-o / -u (mamo, babciu)', '= M (mamy)'], ['nijaki', '= M (dziecko)', '= M (dzieci)']],
    przyklady: [['👩', '{Mamo}, gdzie są moje klucze?'], ['👨‍🏫', 'Dzień dobry, {panie profesorze}!'], ['✉️', 'Droga {Anno}, dziękuję za list.']],
    blad: ['Anna, chodź tutaj!', 'Anno, chodź tutaj!', 'W mowie potocznej słyszy się mianownik, ale poprawny jest wołacz.']
  }
];

/* Szybkie pytania: [podpowiedź, zdanie z {zaznaczonym} słowem, przypadek] */
KURS.mapa.rzad = [
  ['bez', 'Piję herbatę bez {cukru}.', 'D'], ['dla', 'Te kwiaty są dla {babci}.', 'D'], ['do', 'Idę do {apteki}.', 'D'],
  ['od', 'Dostałem list od {przyjaciela}.', 'D'], ['z (skąd?)', 'Wracam z {pracy}.', 'D'], ['u', 'Jestem u {lekarza}.', 'D'],
  ['obok', 'Stoję obok {kościoła}.', 'D'], ['podczas', 'Nie rozmawiamy podczas {lekcji}.', 'D'], ['zamiast', 'Piję herbatę zamiast {kawy}.', 'D'],
  ['dzięki', 'Zdałem egzamin dzięki {nauczycielce}.', 'C'], ['przeciwko', 'Gramy przeciwko {Niemcom}.', 'C'], ['wbrew', 'Zrobił to wbrew {rodzicom}.', 'C'],
  ['przez', 'Idziemy przez {park}.', 'B'], ['na (dokąd?)', 'Jadę na {wieś}.', 'B'], ['w (kiedy?)', 'Przyjdę w {sobotę}.', 'B'], ['za (za co?)', 'Dziękuję za {pomoc}.', 'B'],
  ['z (z kim?)', 'Idę do kina z {siostrą}.', 'N'], ['nad', 'Lampa wisi nad {stołem}.', 'N'], ['pod', 'Kot śpi pod {łóżkiem}.', 'N'], ['przed', 'Czekam przed {szkołą}.', 'N'], ['między', 'Siedzę między {Anią} a Tomkiem.', 'N'],
  ['w (gdzie?)', 'Pracuję w {banku}.', 'Ms'], ['na (gdzie?)', 'Książka leży na {półce}.', 'Ms'], ['o (o czym?)', 'Rozmawiamy o {filmie}.', 'Ms'], ['przy', 'Siedzę przy {oknie}.', 'Ms'], ['po (po czym?)', 'Po {kolacji} oglądamy film.', 'Ms'],
  ['szukać', 'Szukam {telefonu}.', 'D'], ['potrzebować', 'Potrzebuję {pomocy}.', 'D'], ['bać się', 'Dziecko boi się {psa}.', 'D'], ['słuchać', 'Słucham {muzyki}.', 'D'], ['uczyć się', 'Uczę się {języka polskiego}.', 'D'], ['nie mieć', 'Nie mam {samochodu}.', 'D'],
  ['pomagać', 'Pomagam {sąsiadce}.', 'C'], ['dziękować', 'Dziękuję {koledze}.', 'C'], ['ufać', 'Ufam {przyjaciółce}.', 'C'], ['podobać się', 'Ten film podoba się {widzom}.', 'C'],
  ['lubić', 'Lubię {zimę}.', 'B'], ['mieć', 'Mam {psa}.', 'B'], ['kupować', 'Kupuję {chleb}.', 'B'], ['znać', 'Znam {tę panią}.', 'B'],
  ['być (kim?)', 'Mój brat jest {kucharzem}.', 'N'], ['interesować się', 'Interesuję się {sportem}.', 'N'], ['opiekować się', 'Opiekuję się {dzieckiem}.', 'N'], ['jechać (czym?)', 'Jadę {pociągiem}.', 'N'],
  ['mówić o', 'Mówimy o {pogodzie}.', 'Ms'], ['marzyć o', 'Marzę o {podróży}.', 'Ms'], ['mieszkać w', 'Mieszkam w {Gdańsku}.', 'Ms'],
  ['zwracamy się', '{Tato}, pomóż mi!', 'W'], ['zwracamy się', '{Babciu}, dziękuję za obiad!', 'W'], ['zwracamy się', '{Kasiu}, chodź na obiad!', 'W']
];

/* Ramki zdań do odmieniacza: {} = miejsce na formę */
KURS.mapa.ramki = {
  lp: ['To jest {}.', 'Tu nie ma {}.', 'Przyglądam się {}.', 'Widzę {}.', 'Stoję przed {}.', 'Myślę o {}.', 'O, {}!'],
  lm: ['To są {}.', 'Tu nie ma {}.', 'Przyglądam się {}.', 'Widzę {}.', 'Stoję przed {}.', 'Myślę o {}.', 'O, {}!']
};

/* Teksty do dopasowania przypadków */
KURS.mapa.tekstyPrzypadki = [
  {
    poziom: 'A1', obrazek: '🏫', tytul: 'Dzień Ani',
    tekst: '{Ania|M} ma {kota|B}. Rano daje {kotu|C} {mleko|B}. Potem idzie do {szkoły|D}. W {szkole|Ms} rozmawia z {koleżanką|N}. Po {lekcjach|Ms} wraca do {domu|D}. „{Mamo|W}, jestem głodna!” – woła. {Mama|M} robi {obiad|B}. Nie ma dziś {zupy|D}, ale jest {makaron|M}.'
  },
  {
    poziom: 'A2', obrazek: '🎁', tytul: 'Prezent dla siostry',
    tekst: 'W {sobotę|B} {Piotr|M} jedzie {autobusem|N} do {centrum|D}. Kupuje {prezent|B} dla {siostry|D}. Szuka {ładnej książki|D}, ale w {księgarni|Ms} nie ma już {kryminałów|D}. W końcu wybiera {album|B} o {kotach|Ms}. Płaci {kartą|N} i dziękuje {sprzedawczyni|C}. Wieczorem daje {siostrze|C} {prezent|B}. „{Piotrze|W}, jest piękny!” – mówi {siostra|M}.'
  },
  {
    poziom: 'B1', obrazek: '✉️', tytul: 'List znad morza',
    tekst: 'Drogi {Marku|W}! Piszę do Ciebie z {Gdańska|D}. Mieszkam tu od {miesiąca|D} u {ciotki|D}. Codziennie spaceruję nad {morzem|N} i myślę o {naszych wakacjach|Ms}. Pomagam {ciotce|C} w {ogrodzie|Ms}, a ona uczy mnie {gotowania|D}. Wczoraj jeździliśmy {rowerami|N} po {lesie|Ms}. Interesuję się teraz {historią|N} {tego miasta|D}. Tęsknię za {Tobą|N}! Pozdrów {rodziców|B}!'
  },
  {
    poziom: 'B1', obrazek: '🏥', tytul: 'Dzień lekarki',
    tekst: '{Pani Ewa|M} jest {lekarką|N} w {szpitalu|Ms}. Pracuje tam od {dziesięciu lat|D}. Rano rozmawia z {pielęgniarkami|N}, a potem bada {pacjentów|B}. {Starszym pacjentom|C} tłumaczy wszystko bardzo spokojnie. Po {pracy|Ms} często nie ma już {siły|D}, więc wraca do {domu|D} {taksówką|N}. W {weekendy|B} odpoczywa nad {jeziorem|N} i nie myśli o {pracy|Ms}.'
  },
  {
    poziom: 'B2', obrazek: '📦', tytul: 'Przeprowadzka',
    tekst: 'Po {długich poszukiwaniach|Ms} {moja rodzina|M} znalazła wreszcie {nowe mieszkanie|B}. {Przeprowadzka|M} trwała {tydzień|B}. {Brat|M} pomagał {tacie|C} nosić {meble|B}, a ja pakowałam {książki|B} do {kartonów|D}. Zabrakło nam {taśmy|D}, więc pobiegłam do {sklepu|D} za {rogiem|N}. {Sąsiadka|M} przyniosła nam {ciasto|B} i życzyła nam {szczęścia|D} w {nowym domu|Ms}. Teraz każdego {wieczoru|D} siedzimy na {balkonie|Ms} i podziwiamy {widok|B} na {park|B}.'
  },
  {
    poziom: 'C1', obrazek: '🎓', tytul: 'Wykład o języku',
    tekst: '{Profesor Nowak|M} rozpoczął {wykład|B} od {krótkiego wstępu|D}. Opowiadał o {historii|Ms} {języka polskiego|D} i o {wpływie|Ms} {łaciny|D} na {słownictwo|B}. {Studentom|C} zależało przede wszystkim na {przykładach|Ms}, więc profesor posłużył się {fragmentami|N} {dawnych tekstów|D}. „{Szanowni państwo|W}, proszę zwrócić {uwagę|B} na {końcówki|B}!” – powiedział. Po {wykładzie|Ms} kilku studentów podziękowało {profesorowi|C} za {ciekawe zajęcia|B}.'
  }
];

/* ---------- 2. Części mowy ---------- */
KURS.mapa.czesci = [
  { kod: 'rz', nazwa: 'rzeczownik', kolor: '#2563eb', obrazek: '📦', pytanie: 'kto? co?', rola: 'nazywa osoby, zwierzęta, rzeczy, miejsca i uczucia', odmienna: 'tak – przez przypadki i liczby', przyklady: ['mama', 'kot', 'Kraków', 'radość'], rozpoznaj: 'Możesz postawić przed nim „ten”, „ta” albo „to”.' },
  { kod: 'cz', nazwa: 'czasownik', kolor: '#dc2626', obrazek: '🏃', pytanie: 'co robi? co się dzieje?', rola: 'nazywa czynność albo stan', odmienna: 'tak – przez osoby, czasy i tryby', przyklady: ['biegać', 'śpi', 'czytałam', 'będzie'], rozpoznaj: 'Możesz dodać „ja”, „ty”, „on” albo zmienić czas.' },
  { kod: 'pm', nazwa: 'przymiotnik', kolor: '#16a34a', obrazek: '🎨', pytanie: 'jaki? jaka? jakie? który? czyj?', rola: 'opisuje rzeczownik: cechę, kolor, wielkość', odmienna: 'tak – jak rzeczownik, do którego pasuje', przyklady: ['duży', 'czerwona', 'polskie', 'mamin'], rozpoznaj: 'Stoi zwykle przy rzeczowniku i zmienia końcówkę razem z nim.' },
  { kod: 'lb', nazwa: 'liczebnik', kolor: '#d97706', obrazek: '🔢', pytanie: 'ile? który z kolei?', rola: 'mówi o liczbie albo kolejności', odmienna: 'tak – często w trudny sposób', przyklady: ['dwa', 'pięciu', 'trzeci', 'oboje'], rozpoznaj: 'Możesz go napisać cyfrą.' },
  { kod: 'za', nazwa: 'zaimek', kolor: '#9333ea', obrazek: '👉', pytanie: 'zastępuje inne słowo', rola: 'stoi zamiast rzeczownika, przymiotnika lub liczebnika', odmienna: 'zwykle tak', przyklady: ['ja', 'on', 'mój', 'ten', 'ktoś', 'nikt'], rozpoznaj: 'Wskazuje albo zastępuje, ale niczego nie nazywa.' },
  { kod: 'ps', nazwa: 'przysłówek', kolor: '#0d9488', obrazek: '⚡', pytanie: 'jak? gdzie? kiedy?', rola: 'opisuje czasownik, przymiotnik albo inny przysłówek', odmienna: 'nie – tylko stopniuje się (szybko, szybciej)', przyklady: ['szybko', 'wczoraj', 'bardzo', 'głośno'], rozpoznaj: 'Często kończy się na -o lub -e i stoi przy czasowniku.' },
  { kod: 'pi', nazwa: 'przyimek', kolor: '#db2777', obrazek: '📍', pytanie: '(nie ma pytania)', rola: 'łączy się z rzeczownikiem i wymaga przypadku', odmienna: 'nie', przyklady: ['w', 'na', 'do', 'z', 'bez', 'przez'], rozpoznaj: 'Stoi przed rzeczownikiem: w domu, na stole.' },
  { kod: 'sp', nazwa: 'spójnik', kolor: '#64748b', obrazek: '🔗', pytanie: '(nie ma pytania)', rola: 'łączy słowa albo zdania', odmienna: 'nie', przyklady: ['i', 'a', 'ale', 'bo', 'że', 'więc', 'gdyby'], rozpoznaj: 'Stoi między dwiema częściami i je łączy.' },
  { kod: 'pt', nazwa: 'partykuła', kolor: '#a16207', obrazek: '✨', pytanie: '(nie ma pytania)', rola: 'dodaje odcień: przeczenie, pytanie, wzmocnienie', odmienna: 'nie', przyklady: ['nie', 'czy', 'też', 'tylko', 'niech'], rozpoznaj: 'Zmienia sens zdania, ale sama nic nie nazywa.' },
  { kod: 'wy', nazwa: 'wykrzyknik', kolor: '#e11d48', obrazek: '😮', pytanie: '(nie ma pytania)', rola: 'wyraża uczucia albo naśladuje dźwięki', odmienna: 'nie', przyklady: ['ach', 'och', 'hej', 'hura', 'au'], rozpoznaj: 'Często stoi na początku i po nim jest przecinek albo wykrzyknik.' }
];

KURS.mapa.tekstyCzesci = [
  {
    poziom: 'A1', obrazek: '🐈', tytul: 'Leniwy kot',
    tekst: '{Mały|pm} {kot|rz} {spokojnie|ps} {śpi|cz} {na|pi} {miękkiej|pm} {kanapie|rz}. {Obok|pi} {niego|za} {leżą|cz} {dwie|lb} {kolorowe|pm} {piłki|rz}. {Ach|wy}, {kot|rz} {jest|cz} {bardzo|ps} {leniwy|pm}, {ale|sp} {my|za} {go|za} {kochamy|cz}! {Dzisiaj|ps} {nie|pt} {pada|cz} {deszcz|rz}.'
  },
  {
    poziom: 'A2', obrazek: '🍎', tytul: 'Na targu',
    tekst: '{Wczoraj|ps} {moja|za} {siostra|rz} {kupiła|cz} {trzy|lb} {czerwone|pm} {jabłka|rz} {i|sp} {jeden|lb} {duży|pm} {arbuz|rz}. {Zapłaciła|cz} {szybko|ps}, {bo|sp} {autobus|rz} {odjeżdżał|cz} {za|pi} {pięć|lb} {minut|rz}. {Hej|wy}, {czy|pt} {ty|za} {też|pt} {lubisz|cz} {arbuzy|rz}?'
  },
  {
    poziom: 'B1', obrazek: '🎹', tytul: 'Sąsiad pianista',
    tekst: '{Nasz|za} {nowy|pm} {sąsiad|rz} {gra|cz} {codziennie|ps} {na|pi} {starym|pm} {pianinie|rz}. {Pierwszego|lb} {dnia|rz} {grał|cz} {bardzo|ps} {głośno|ps}, {więc|sp} {wszyscy|za} {narzekali|cz}. {Teraz|ps} {gra|cz} {ciszej|ps} {i|sp} {pięknie|ps}. {Och|wy}, {gdyby|sp} {on|za} {zagrał|cz} {coś|za} {wesołego|pm}!'
  },
  {
    poziom: 'B2', obrazek: '⛰️', tytul: 'Wyprawa w góry',
    tekst: '{Choć|sp} {pogoda|rz} {była|cz} {fatalna|pm}, {pięciu|lb} {turystów|rz} {wyruszyło|cz} {w|pi} {góry|rz}. {Szli|cz} {powoli|ps} {przez|pi} {gęsty|pm} {las|rz}, {a|sp} {przewodnik|rz} {opowiadał|cz} {im|za} {stare|pm} {legendy|rz}. „{Hura|wy}, {widzę|cz} {schronisko|rz}!” – {krzyknął|cz} {ktoś|za}. {Nikt|za} {nie|pt} {ukrywał|cz} {radości|rz}.'
  }
];

/* ---------- 3. Tryby, czasy i aspekt ---------- */
KURS.mapa.tryby = [
  { kod: 'oz', nazwa: 'tryb oznajmujący', kolor: '#2563eb', obrazek: '📢', rola: 'mówi, co się dzieje naprawdę: teraz, kiedyś albo w przyszłości', budowa: 'zwykłe formy w trzech czasach', przyklady: ['Czytam książkę.', 'Wczoraj padał deszcz.', 'Jutro pojedziemy nad morze.'] },
  { kod: 'rk', nazwa: 'tryb rozkazujący', kolor: '#dc2626', obrazek: '👉', rola: 'prośba, rada, polecenie, zakaz', budowa: 'ty: czytaj! · my: czytajmy! · wy: czytajcie! · on: niech czyta!', przyklady: ['Zamknij okno, proszę.', 'Chodźmy do kina!', 'Nie spóźniajcie się!'] },
  { kod: 'pp', nazwa: 'tryb przypuszczający', kolor: '#9333ea', obrazek: '💭', rola: 'marzenie, warunek, grzeczna prośba', budowa: 'forma czasu przeszłego + by + końcówka: czytał-by-m, czytała-by-ś', przyklady: ['Chciałbym kawę.', 'Gdybym miała czas, pojechałabym do Rzymu.', 'Mógłbyś mi pomóc?'] }
];

KURS.mapa.czasy = [
  { nazwa: 'czas przeszły', obrazek: '⏪', budowa: 'temat + -ł- + końcówka osoby (robiłem, robiłaś, robili)', przyklad: 'Wczoraj czytałam gazetę.' },
  { nazwa: 'czas teraźniejszy', obrazek: '⏺️', budowa: 'tylko czasowniki niedokonane (robię, robisz)', przyklad: 'Teraz czytam gazetę.' },
  { nazwa: 'czas przyszły złożony', obrazek: '⏩', budowa: 'będę + bezokolicznik albo forma na -ł (będę robić / będę robił) – czasowniki niedokonane', przyklad: 'Jutro będę czytać gazetę.' },
  { nazwa: 'czas przyszły prosty', obrazek: '🎯', budowa: 'czasownik dokonany w formie „teraźniejszej” (zrobię, przeczytam)', przyklad: 'Jutro przeczytam ten artykuł.' }
];

KURS.mapa.aspekt = [
  ['robić', 'zrobić'], ['czytać', 'przeczytać'], ['pisać', 'napisać'], ['jeść', 'zjeść'], ['pić', 'wypić'],
  ['mówić', 'powiedzieć'], ['brać', 'wziąć'], ['kupować', 'kupić'], ['uczyć się', 'nauczyć się'], ['oglądać', 'obejrzeć']
];

/* Czasowniki do kreatora trybów.
   ter: ja, ty, on, my, wy, oni · prz: on, ona, oni · roz: ty, my, wy · pp: ja (m), ja (ż), on, oni · zdanie: dopełnienie do przykładu z „ty” */
KURS.mapa.czasowniki = [
  { inf: 'robić', obrazek: '🛠️', ter: ['robię', 'robisz', 'robi', 'robimy', 'robicie', 'robią'], prz: ['robił', 'robiła', 'robili'], roz: ['rób', 'róbmy', 'róbcie'], pp: ['robiłbym', 'robiłabym', 'robiłby', 'robiliby'], zdanie: 'zadanie' },
  { inf: 'czytać', obrazek: '📖', ter: ['czytam', 'czytasz', 'czyta', 'czytamy', 'czytacie', 'czytają'], prz: ['czytał', 'czytała', 'czytali'], roz: ['czytaj', 'czytajmy', 'czytajcie'], pp: ['czytałbym', 'czytałabym', 'czytałby', 'czytaliby'], zdanie: 'książkę' },
  { inf: 'pisać', obrazek: '✍️', ter: ['piszę', 'piszesz', 'pisze', 'piszemy', 'piszecie', 'piszą'], prz: ['pisał', 'pisała', 'pisali'], roz: ['pisz', 'piszmy', 'piszcie'], pp: ['pisałbym', 'pisałabym', 'pisałby', 'pisaliby'], zdanie: 'list' },
  { inf: 'mówić', obrazek: '🗣️', ter: ['mówię', 'mówisz', 'mówi', 'mówimy', 'mówicie', 'mówią'], prz: ['mówił', 'mówiła', 'mówili'], roz: ['mów', 'mówmy', 'mówcie'], pp: ['mówiłbym', 'mówiłabym', 'mówiłby', 'mówiliby'], zdanie: 'prawdę' },
  { inf: 'iść', obrazek: '🚶', ter: ['idę', 'idziesz', 'idzie', 'idziemy', 'idziecie', 'idą'], prz: ['szedł', 'szła', 'szli'], roz: ['idź', 'idźmy', 'idźcie'], pp: ['szedłbym', 'szłabym', 'szedłby', 'szliby'], zdanie: 'do domu' },
  { inf: 'jeść', obrazek: '🍲', ter: ['jem', 'jesz', 'je', 'jemy', 'jecie', 'jedzą'], prz: ['jadł', 'jadła', 'jedli'], roz: ['jedz', 'jedzmy', 'jedzcie'], pp: ['jadłbym', 'jadłabym', 'jadłby', 'jedliby'], zdanie: 'zupę' },
  { inf: 'pić', obrazek: '💧', ter: ['piję', 'pijesz', 'pije', 'pijemy', 'pijecie', 'piją'], prz: ['pił', 'piła', 'pili'], roz: ['pij', 'pijmy', 'pijcie'], pp: ['piłbym', 'piłabym', 'piłby', 'piliby'], zdanie: 'wodę' },
  { inf: 'mieć', obrazek: '🎒', ter: ['mam', 'masz', 'ma', 'mamy', 'macie', 'mają'], prz: ['miał', 'miała', 'mieli'], roz: ['miej', 'miejmy', 'miejcie'], pp: ['miałbym', 'miałabym', 'miałby', 'mieliby'], zdanie: 'cierpliwość' },
  { inf: 'być', obrazek: '🧍', ter: ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są'], prz: ['był', 'była', 'byli'], roz: ['bądź', 'bądźmy', 'bądźcie'], pp: ['byłbym', 'byłabym', 'byłby', 'byliby'], zdanie: 'w domu' },
  { inf: 'spać', obrazek: '😴', ter: ['śpię', 'śpisz', 'śpi', 'śpimy', 'śpicie', 'śpią'], prz: ['spał', 'spała', 'spali'], roz: ['śpij', 'śpijmy', 'śpijcie'], pp: ['spałbym', 'spałabym', 'spałby', 'spaliby'], zdanie: 'długo' },
  { inf: 'brać', obrazek: '☂️', ter: ['biorę', 'bierzesz', 'bierze', 'bierzemy', 'bierzecie', 'biorą'], prz: ['brał', 'brała', 'brali'], roz: ['bierz', 'bierzmy', 'bierzcie'], pp: ['brałbym', 'brałabym', 'brałby', 'braliby'], zdanie: 'parasol' },
  { inf: 'pomagać', obrazek: '🤝', ter: ['pomagam', 'pomagasz', 'pomaga', 'pomagamy', 'pomagacie', 'pomagają'], prz: ['pomagał', 'pomagała', 'pomagali'], roz: ['pomagaj', 'pomagajmy', 'pomagajcie'], pp: ['pomagałbym', 'pomagałabym', 'pomagałby', 'pomagaliby'], zdanie: 'mamie' }
];

KURS.mapa.tekstyTryby = [
  {
    poziom: 'A2', obrazek: '🎬', tytul: 'Plan na wieczór',
    tekst: '{Słuchaj|rk}, {mam|oz} pomysł! {Gdybyśmy mieli|pp} więcej czasu, {pojechalibyśmy|pp} nad morze. Ale teraz {pracujemy|oz}, więc {zróbmy|rk} coś prostego: {chodźmy|rk} do kina. {Zadzwoń|rk} do Ani i {zapytaj|rk}, czy {pójdzie|oz} z nami. {Byłoby|pp} miło!'
  },
  {
    poziom: 'B1', obrazek: '💌', tytul: 'Wiadomość od mamy',
    tekst: 'Mama {pisze|oz} do syna: „{Pamiętaj|rk} o śniadaniu i {nie siedź|rk} do późna przy komputerze. {Chciałabym|pp} cię wkrótce zobaczyć. Tata {mówi|oz}, że {przyjedzie|oz} w sobotę. {Ucałuj|rk} od nas babcię!”'
  },
  {
    poziom: 'B2', obrazek: '💼', tytul: 'W biurze',
    tekst: 'Szef {powiedział|oz}: „{Przygotujcie|rk} raport do piątku. {Wolałbym|pp} nie czekać dłużej.” Pracownicy {odpowiedzieli|oz}, że {zrobią|oz} wszystko na czas. Jeden z nich {dodał|oz}: „Czy {moglibyśmy|pp} dostać jeszcze jeden dzień?” „{Zobaczymy|oz}” – {odparł|oz} szef. „Ale {nie spóźniajcie się|rk}!”'
  }
];

/* Plan skutecznej nauki */
KURS.mapa.plan = [
  ['👁️', 'Zobacz', 'Każdy przypadek, część mowy i tryb ma swój kolor. Najpierw tylko patrz na kolory w tekście.'],
  ['❓', 'Zapytaj', 'Do każdego słowa zadaj pytanie: kogo? czego? komu? Pytanie prowadzi do przypadku.'],
  ['🎯', 'Dopasuj', 'Klikaj słowa w tekstach i wybieraj kolor. Błąd to informacja, nie porażka.'],
  ['🔁', 'Powtórz', 'Wróć jutro. Strona pamięta Twoje słabe punkty i podsuwa je częściej w treningu.']
];
