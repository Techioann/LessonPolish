/* Dane do okna słowa w słowniku: stopniowanie, tryb rozkazujący, zaimki, słowa nieodmienne.
   Formy, które można zbudować z reguły, tworzy skrypt/slowo.js. */
KURS.slowo = {
  /* część mowy → krótkie objaśnienie */
  czesci: {
    'rzeczownik': 'Nazywa osoby, zwierzęta, rzeczy, miejsca i pojęcia. Odpowiada na pytanie: kto? co? Odmienia się przez przypadki i liczby.',
    'czasownik': 'Nazywa czynności i stany. Odpowiada na pytanie: co robi? co się z nim dzieje? Odmienia się przez osoby, liczby, czasy i tryby.',
    'przymiotnik': 'Mówi, jaki ktoś lub coś jest. Odpowiada na pytanie: jaki? jaka? jakie? Odmienia się przez przypadki, liczby i rodzaje.',
    'przysłówek': 'Mówi, jak, gdzie lub kiedy coś się dzieje. Nie odmienia się przez przypadki.',
    'zaimek': 'Zastępuje inne słowo albo na nie wskazuje. Większość zaimków odmienia się przez przypadki.',
    'spójnik': 'Łączy słowa lub zdania. Nie odmienia się.',
    'partykuła': 'Zmienia sens zdania lub dodaje opinię mówiącego. Nie odmienia się.',
    'liczebnik': 'Nazywa liczbę lub kolejność. Odpowiada na pytanie: ile? który z kolei? Wiele liczebników odmienia się przez przypadki i rodzaje.',
    'przyimek': 'Stoi przed innym słowem i pokazuje miejsce, czas lub cel. Sam się nie odmienia, ale decyduje o przypadku następnego słowa.',
    'wykrzyknik': 'Wyraża uczucia, wezwanie lub dźwięk. Nie odmienia się.',
    'wyrażenie': 'Połączenie kilku słów, które razem mają jedno znaczenie.'
  },

  /* rzeczowniki, które zwykle mają tylko liczbę pojedynczą */
  tylkoPojedyncza: ('zdrowie|powietrze|wiedza|szczęście|sprawiedliwość|odpowiedzialność|bezrobocie|wstyd|duma|zaufanie|internet|ubóstwo|muzyka|dziedzictwo|sedno|współczucie|zazdrość|odwaga|cierpliwość|upór|zło|współpraca|wykształcenie|wydajność|obsługa|przyroda|ochrona|recykling|samopoczucie|wypoczynek|bezsenność|leczenie|odporność|tolerancja|hipokryzja|nostalgia|melancholia|zdziwienie|równouprawnienie|teraźniejszość|przyszłość|przeszłość|dezinformacja|aprobata|dezaprobata|infrastruktura|ogrzewanie|poczucie humoru|zdrowie psychiczne|opinia publiczna|piłka nożna|gotówka|masło|mleko|mąka|ryż|niebo|wyobraźnia|inflacja|dyskryminacja').split('|'),

  /* wyrażenia i słowa spoza reguł: M, D, C, B, N, Ms, W / to samo w liczbie mnogiej ('' = brak) */
  tabele: {
    'lody': ['', 'lody, lodów, lodom, lody, lodami, lodach, lody'],
    'imponderabilia': ['', 'imponderabilia, imponderabiliów, imponderabiliom, imponderabilia, imponderabiliami, imponderabiliach, imponderabilia'],
    'konsensus': ['konsensus, konsensusu, konsensusowi, konsensus, konsensusem, konsensusie, konsensusie', 'konsensusy, konsensusów, konsensusom, konsensusy, konsensusami, konsensusach, konsensusy'],
    'media społecznościowe': ['', 'media społecznościowe, mediów społecznościowych, mediom społecznościowym, media społecznościowe, mediami społecznościowymi, mediach społecznościowych, media społecznościowe'],
    'rozkład jazdy': ['rozkład jazdy, rozkładu jazdy, rozkładowi jazdy, rozkład jazdy, rozkładem jazdy, rozkładzie jazdy, rozkładzie jazdy', 'rozkłady jazdy, rozkładów jazdy, rozkładom jazdy, rozkłady jazdy, rozkładami jazdy, rozkładach jazdy, rozkłady jazdy'],
    'prognoza pogody': ['prognoza pogody, prognozy pogody, prognozie pogody, prognozę pogody, prognozą pogody, prognozie pogody, prognozo pogody', 'prognozy pogody, prognoz pogody, prognozom pogody, prognozy pogody, prognozami pogody, prognozach pogody, prognozy pogody'],
    'zadanie domowe': ['zadanie domowe, zadania domowego, zadaniu domowemu, zadanie domowe, zadaniem domowym, zadaniu domowym, zadanie domowe', 'zadania domowe, zadań domowych, zadaniom domowym, zadania domowe, zadaniami domowymi, zadaniach domowych, zadania domowe'],
    'rozmowa kwalifikacyjna': ['rozmowa kwalifikacyjna, rozmowy kwalifikacyjnej, rozmowie kwalifikacyjnej, rozmowę kwalifikacyjną, rozmową kwalifikacyjną, rozmowie kwalifikacyjnej, rozmowo kwalifikacyjna', 'rozmowy kwalifikacyjne, rozmów kwalifikacyjnych, rozmowom kwalifikacyjnym, rozmowy kwalifikacyjne, rozmowami kwalifikacyjnymi, rozmowach kwalifikacyjnych, rozmowy kwalifikacyjne'],
    'klatka schodowa': ['klatka schodowa, klatki schodowej, klatce schodowej, klatkę schodową, klatką schodową, klatce schodowej, klatko schodowa', 'klatki schodowe, klatek schodowych, klatkom schodowym, klatki schodowe, klatkami schodowymi, klatkach schodowych, klatki schodowe'],
    'piłka nożna': ['piłka nożna, piłki nożnej, piłce nożnej, piłkę nożną, piłką nożną, piłce nożnej, piłko nożna', ''],
    'opinia publiczna': ['opinia publiczna, opinii publicznej, opinii publicznej, opinię publiczną, opinią publiczną, opinii publicznej, opinio publiczna', ''],
    'poczucie humoru': ['poczucie humoru, poczucia humoru, poczuciu humoru, poczucie humoru, poczuciem humoru, poczuciu humoru, poczucie humoru', ''],
    'zdrowie psychiczne': ['zdrowie psychiczne, zdrowia psychicznego, zdrowiu psychicznemu, zdrowie psychiczne, zdrowiem psychicznym, zdrowiu psychicznym, zdrowie psychiczne', ''],
    'trzęsienie ziemi': ['trzęsienie ziemi, trzęsienia ziemi, trzęsieniu ziemi, trzęsienie ziemi, trzęsieniem ziemi, trzęsieniu ziemi, trzęsienie ziemi', 'trzęsienia ziemi, trzęsień ziemi, trzęsieniom ziemi, trzęsienia ziemi, trzęsieniami ziemi, trzęsieniach ziemi, trzęsienia ziemi'],
    /* zaimki */
    'ja': ['ja, mnie, mnie / mi, mnie, mną, mnie, —', ''],
    'ty': ['ty, ciebie / cię, tobie / ci, ciebie / cię, tobą, tobie, ty', ''],
    'my': ['', 'my, nas, nam, nas, nami, nas, —'],
    'on': ['on, jego / go / niego, jemu / mu / niemu, jego / go / niego, nim, nim, —', 'oni, ich / nich, im / nim, ich / nich, nimi, nich, —'],
    'ona': ['ona, jej / niej, jej / niej, ją / nią, nią, niej, —', 'one, ich / nich, im / nim, je / nie, nimi, nich, —'],
    'kto': ['kto, kogo, komu, kogo, kim, kim, —', ''],
    'co': ['co, czego, czemu, co, czym, czym, —', ''],
    'nic': ['nic, niczego / nic, niczemu, nic, niczym, niczym, —', ''],
    'ktoś': ['ktoś, kogoś, komuś, kogoś, kimś, kimś, —', '']
  },
  nieodmienne: ['hobby'],
  /* hasła w liczbie mnogiej, które mają też liczbę pojedynczą */
  jedna: { buty: 'but', skarpetki: 'skarpetka', 'rękawiczki': 'rękawiczka', wnioski: 'wniosek', odpady: 'odpad', przepisy: 'przepis', kwalifikacje: 'kwalifikacja', 'pieniądze': 'pieniądz', rodzice: 'rodzic', pierogi: 'pieróg', 'włosy': 'włos', negocjacje: 'negocjacja (rzadko)' },
  /* z czym łączy się czasownik, gdy potrzebny jest przyimek albo „się” zmienia wzór */
  laczy: {
    'uczyć się': 'dopełniaczem: uczę się języka', 'spotykać się': '„z” i narzędnikiem: spotykam się z kolegą', 'cieszyć się': '„z” i dopełniaczem: cieszę się z prezentu', 'martwić się': '„o” i biernikiem: martwię się o syna', 'przyzwyczajać się': '„do” i dopełniaczem: przyzwyczajam się do miasta', 'zgadzać się': '„z” i narzędnikiem: zgadzam się z tobą', 'denerwować się': '„na” i biernikiem: denerwuję się na brata', 'przesiadać się': '„na” i biernikiem: przesiadam się na tramwaj', 'wyczerpać się': '',
    'czekać': '„na” i biernikiem: czekam na autobus', 'patrzeć': '„na” i biernikiem: patrzę na zegar', 'dzwonić': '„do” i dopełniaczem: dzwonię do mamy', 'zależeć': '„od” i dopełniaczem: to zależy od pogody', 'dążyć': '„do” i dopełniaczem: dążę do celu', 'polegać': '„na” i miejscownikiem: polegam na tobie', 'wpływać': '„na” i biernikiem: pogoda wpływa na nastrój', 'narzekać': '„na” i biernikiem: narzekam na hałas', 'głosować': '„na” i biernikiem: głosuję na kandydata', 'myśleć': '„o” i miejscownikiem: myślę o wakacjach', 'żartować': '„z” i dopełniaczem: żartuję z kolegi', 'pytać': '„o” i biernikiem: pytam o drogę', 'odpowiadać': '„na” i biernikiem: odpowiadam na pytanie', 'grać': '„w” i biernikiem (gram w piłkę) albo „na” i miejscownikiem (gram na gitarze)', 'decydować': '„o” i miejscownikiem: decyduję o zakupie', 'mieszkać': '„w” i miejscownikiem: mieszkam w mieście', 'pasować': '„do” i dopełniaczem: buty pasują do sukienki', 'zapominać': '„o” i miejscownikiem: zapominam o kluczach', 'pomagać': 'celownikiem: pomagam mamie', 'być': 'narzędnikiem: jestem nauczycielem'
  },
  wyjatki: { 'teściowa': { W: 'teściowo' } },

  /* przymiotnik|stopień wyższy|przysłówek|przeciwieństwo ; b = „bardziej…”, - = brak */
  przymiotniki: `smaczny|smaczniejszy|smacznie|niesmaczny
głodny|b|głodno|syty, najedzony
duży|większy|dużo|mały
mały|mniejszy|mało|duży
dobry|lepszy|dobrze|zły
zły|gorszy|źle|dobry
nowy|nowszy|nowo|stary
stary|starszy|staro|młody, nowy
młody|młodszy|młodo|stary
ładny|ładniejszy|ładnie|brzydki
brzydki|brzydszy|brzydko|ładny
ciepły|cieplejszy|ciepło|zimny
zimny|zimniejszy|zimno|ciepły
drogi|droższy|drogo|tani
tani|tańszy|tanio|drogi
szybki|szybszy|szybko|wolny
wolny|wolniejszy|wolno|szybki; zajęty
wysoki|wyższy|wysoko|niski
niski|niższy|nisko|wysoki
łatwy|łatwiejszy|łatwo|trudny
trudny|trudniejszy|trudno|łatwy
wesoły|weselszy|wesoło|smutny
smutny|smutniejszy|smutno|wesoły
zdrowy|zdrowszy|zdrowo|chory
chory|b|-|zdrowy
zmęczony|b|-|wypoczęty
cierpliwy|cierpliwszy|cierpliwie|niecierpliwy
odważny|odważniejszy|odważnie|tchórzliwy
uczciwy|uczciwszy|uczciwie|nieuczciwy
pracowity|b|pracowicie|leniwy
życzliwy|życzliwszy|życzliwie|nieżyczliwy
skrupulatny|b|skrupulatnie|niedbały
lakoniczny|b|lakonicznie|rozwlekły
ambiwalentny|b|ambiwalentnie|jednoznaczny
efemeryczny|b|efemerycznie|trwały
umeblowany|-|-|nieumeblowany
gorzki|b|gorzko|słodki
kwaśny|b|kwaśno|słodki
pikantny|b|pikantnie|łagodny
odnawialny|-|-|nieodnawialny
przewlekły|-|przewlekle|ostry
elegancki|b|elegancko|nieelegancki
ciekawy|ciekawszy|ciekawie|nudny
nudny|nudniejszy|nudno|ciekawy
głośny|głośniejszy|głośno|cichy
cichy|cichszy|cicho|głośny
czysty|czystszy|czysto|brudny
brudny|brudniejszy|brudno|czysty
pusty|b|pusto|pełny
pełny|pełniejszy|pełno|pusty
grzeczny|grzeczniejszy|grzecznie|niegrzeczny
nieśmiały|b|nieśmiało|śmiały
uparty|b|uparcie|uległy
zazdrosny|b|zazdrośnie|-
samodzielny|b|samodzielnie|niesamodzielny
wrażliwy|wrażliwszy|wrażliwie|niewrażliwy
zarozumiały|b|zarozumiale|skromny
rzetelny|b|rzetelnie|nierzetelny
przekonujący|b|przekonująco|nieprzekonujący
niezbędny|b|niezbędnie|zbędny
powszechny|powszechniejszy|powszechnie|rzadki
skomplikowany|b|-|prosty
wnikliwy|wnikliwszy|wnikliwie|powierzchowny
nieodzowny|b|nieodzownie|zbędny
dobitny|dobitniejszy|dobitnie|niewyraźny
wyrafinowany|b|-|prosty
ułomny|b|ułomnie|doskonały
istotny|istotniejszy|istotnie|nieistotny
niniejszy|-|-|-
ewentualny|-|ewentualnie|-
domniemany|-|-|pewny
pragmatyczny|b|pragmatycznie|niepraktyczny
anachroniczny|b|anachronicznie|nowoczesny
eklektyczny|b|eklektycznie|jednolity
nieodpowiedni|b|nieodpowiednio|odpowiedni
odpowiedni|b|odpowiednio|nieodpowiedni
wystarczający|-|wystarczająco|niewystarczający
niewystarczający|-|niewystarczająco|wystarczający
oczywisty|b|oczywiście|nieoczywisty
dokładny|dokładniejszy|dokładnie|niedokładny
przybliżony|-|-|dokładny
częsty|częstszy|często|rzadki
rzadki|rzadszy|rzadko|częsty
własny|-|-|cudzy
wspólny|-|wspólnie|osobny
osobisty|b|osobiście|publiczny
zawodowy|-|zawodowo|amatorski
dostępny|dostępniejszy|dostępnie|niedostępny
niedostępny|b|-|dostępny
bezpieczny|bezpieczniejszy|bezpiecznie|niebezpieczny
niebezpieczny|b|niebezpiecznie|bezpieczny
szkodliwy|b|szkodliwie|nieszkodliwy
użyteczny|b|użytecznie|bezużyteczny
bezużyteczny|b|bezużytecznie|użyteczny
wyraźny|wyraźniejszy|wyraźnie|niewyraźny
niewyraźny|b|niewyraźnie|wyraźny
istniejący|-|-|nieistniejący
dotychczasowy|-|-|nowy, przyszły
dalszy|-|dalej|bliższy
ostateczny|-|ostatecznie|wstępny
podstawowy|-|podstawowo|dodatkowy
różnorodny|b|różnorodnie|jednorodny
spójny|b|spójnie|niespójny
sprzeczny|b|sprzecznie|zgodny
nieuchronny|-|nieuchronnie|-
stanowczy|b|stanowczo|niezdecydowany
zakaźny|-|zakaźnie|niezakaźny`,

  /* tryb rozkazujący (ty), gdy nie wynika z reguły; - = rzadko używany */
  rozkaz: 'być:bądź mieć:miej robić:rób mówić:mów pisać:pisz słyszeć:- patrzeć:patrz widzieć:- iść:idź jechać:jedź jeść:jedz pić:pij spać:śpij wstawać:wstawaj myć:myj płacić:płać dawać:dawaj brać:bierz uczyć:ucz rozumieć:- wiedzieć:wiedz umieć:- móc:- musieć:- chcieć:chciej lubić:- myśleć:myśl kończyć:kończ tańczyć:tańcz twierdzić:twierdź smażyć:smaż piec:piecz wyzdrowieć:wyzdrowiej siedzieć:siedź stać:stój leżeć:leż dzwonić:dzwoń dostawać:dostawaj wydawać:wydawaj martwić:martw cieszyć:ciesz dotyczyć:- zależeć:- przyznawać:przyznawaj dążyć:dąż wyczerpać:- pasować:-',
  /* rzeczownik od czasownika, gdy nie jest to -ać → -anie; - = rzadko używany */
  odslownik: 'być:bycie mieć:- robić:robienie mówić:mówienie słyszeć:słyszenie patrzeć:patrzenie widzieć:widzenie iść:- jechać:- jeść:jedzenie pić:picie myć:mycie płacić:płacenie uczyć:uczenie rozumieć:rozumienie wiedzieć:- znać:- umieć:- móc:- musieć:- chcieć:- lubić:- myśleć:myślenie kończyć:kończenie tańczyć:tańczenie twierdzić:twierdzenie smażyć:smażenie piec:pieczenie wyzdrowieć:wyzdrowienie siedzieć:siedzenie leżeć:leżenie dzwonić:dzwonienie martwić:martwienie cieszyć:cieszenie dotyczyć:- zależeć:- dążyć:dążenie',
  /* czasowniki używane głównie w 3. osobie */
  trzecia: { 'dotyczyć': 'Tego czasownika używamy w 3. osobie: to dotyczy, te zasady dotyczą.', 'zależeć': 'Najczęściej używamy 3. osoby: to zależy od pogody, zależy mi na tobie.', 'wyczerpać się': 'Najczęściej używamy 3. osoby: bateria się wyczerpała, zapasy się wyczerpały.' },

  /* słowa nieodmienne: hasło|podobne słowa|jak używać|drugi przykład */
  uzycie: `dzisiaj|dziś|Odpowiada na pytanie: kiedy? Może stać na początku lub na końcu zdania.|Co robisz dzisiaj wieczorem?
jutro|-|Mówi o przyszłości, dlatego łączy się z czasem przyszłym. Czas teraźniejszy jest możliwy, gdy mamy plan: Jutro jadę do Krakowa.|Jutro będę pracować w domu.
wczoraj|-|Mówi o przeszłości, dlatego łączy się z czasem przeszłym.|Wczoraj kupiłam nowe buty.
teraz|obecnie, w tej chwili|Łączy się najczęściej z czasem teraźniejszym.|Teraz mieszkam w Poznaniu.
zawsze|za każdym razem, stale|Przeciwieństwo: nigdy.|Ona zawsze ma dobry humor.
nigdy|ani razu|Czasownik musi mieć „nie”: nigdy nie byłem, nigdy nie jem.|Nigdy nie piję kawy wieczorem.
często|wiele razy, regularnie|Stopniowanie: często, częściej, najczęściej. Przeciwieństwo: rzadko.|Coraz częściej gotuję w domu.
rzadko|niewiele razy, sporadycznie|Stopniowanie: rzadko, rzadziej, najrzadziej. Przeciwieństwo: często.|Rzadko chodzimy do kina.
wkrótce|niedługo, niebawem|Mówi o niedalekiej przyszłości.|Wkrótce zaczną się wakacje.
gdzie|w którym miejscu|Pyta o miejsce, w którym ktoś lub coś jest. O kierunek pytamy: dokąd? Łączy też zdania, a wtedy stoi przed nim przecinek.|Nie wiem, gdzie są klucze.
kiedy|o której godzinie, gdy|Pyta o czas. Łączy też zdania, a wtedy oddziela je przecinek.|Zadzwoń, kiedy wrócisz.
dlaczego|czemu, z jakiego powodu|Pyta o przyczynę. Odpowiedź zaczyna się często od „bo” lub „ponieważ”.|Nie rozumiem, dlaczego się gniewasz.
niedawno|ostatnio|Mówi o bliskiej przeszłości. Przeciwieństwo: dawno.|Niedawno skończyłem kurs.
wreszcie|nareszcie, w końcu|Pokazuje, że na coś długo czekaliśmy.|Wreszcie zdałam egzamin!
dotychczas|do tej pory, dotąd|Mówi o czasie od przeszłości do teraz.|Dotychczas mieszkałem z rodzicami.
niebawem|wkrótce, niedługo|Słowo książkowe. W rozmowie częściej mówimy: niedługo.|Niebawem otworzą nową szkołę.
nader|bardzo, niezwykle|Słowo książkowe. W rozmowie mówimy: bardzo.|To nader ciekawa książka.
i|oraz, a także|Przed jednym „i” zwykle nie ma przecinka. Gdy „i” się powtarza, przed drugim stawiamy przecinek: i chleb, i masło.|Czytam i słucham muzyki.
ale|lecz, jednak|Przed „ale” stawiamy przecinek.|Chcę iść, ale nie mam czasu.
bo|ponieważ, gdyż|Przed „bo” stawiamy przecinek. „Bo” zwykle nie zaczyna zdania. W oficjalnym tekście lepiej napisać: ponieważ.|Śpię dłużej, bo mam wolny dzień.
że|-|Przed „że” stawiamy przecinek. Często stoi po słowach: wiem, myślę, mówię, widzę.|Myślę, że masz rację.
żeby|aby, by|Przed „żeby” stawiamy przecinek. Ta sama osoba: żeby + bezokolicznik. Inna osoba: żeby + czas przeszły.|Chcę, żebyś przyszedł jutro.
chociaż|choć, mimo że|Pokazuje kontrast. Zdania oddziela przecinek.|Chociaż jestem zmęczony, pójdę na spacer.
aczkolwiek|chociaż, choć, jednak|Słowo książkowe, pasuje do oficjalnych tekstów. Przed „aczkolwiek” stawiamy przecinek. W rozmowie częściej mówimy: chociaż.|Film był ciekawy, aczkolwiek trochę za długi.
lub|albo|Łączy możliwości do wyboru. Przed jednym „lub” zwykle nie ma przecinka.|Zadzwoń lub napisz.
albo|lub|Łączy możliwości do wyboru. Przed jednym „albo” nie ma przecinka, przed powtórzonym jest: albo dziś, albo jutro.|Albo zostajesz, albo idziesz z nami.
więc|dlatego, zatem|Przed „więc” stawiamy przecinek. Pokazuje skutek.|Jestem chory, więc zostaję w domu.
jednak|ale, mimo to|Pokazuje kontrast. Może też stać w środku zdania: Zmienił jednak zdanie.|Padało, jednak poszliśmy na spacer.
ponieważ|bo, gdyż, dlatego że|Zdania oddziela przecinek. „Ponieważ” może zacząć zdanie.|Ponieważ pada, zostajemy w domu.
gdyby|jeśliby|Mówi o czymś, co nie jest prawdą lub jest mało możliwe. Końcówka osoby łączy się ze spójnikiem: gdybym, gdybyś, gdybyśmy.|Gdyby nie padało, poszlibyśmy na plażę.
mimo że|chociaż, choć|Przecinek stoi przed całym połączeniem „mimo że”, nie przed samym „że”.|Mimo że było zimno, spacerowaliśmy długo.
zatem|więc, a więc, toteż|Słowo książkowe. Pokazuje wniosek.|Nie ma pytań, zatem kończymy spotkanie.
albowiem|ponieważ, gdyż, bowiem|Słowo książkowe, dziś rzadkie. Przed „albowiem” stawiamy przecinek.|Milczał, albowiem nie znał odpowiedzi.
bynajmniej|wcale nie, zupełnie nie|Wzmacnia „nie”. Uwaga: „bynajmniej” nie znaczy „przynajmniej”!|Czy jesteś zły? Bynajmniej!
wszak|przecież|Słowo książkowe. Przypomina coś, co wszyscy wiedzą.|Wszak mieliśmy umowę.
jakoby|podobno, rzekomo|Mówiący nie jest pewny, czy to prawda.|Słyszałem, jakoby mieli zamknąć tę szkołę.
ja|-|Zwykle opuszczamy „ja”, bo końcówka czasownika pokazuje osobę. Krótka forma „mi” nie stoi na początku zdania.|Mnie też się to podoba.
ty|-|Zwykle opuszczamy „ty”, bo końcówka czasownika pokazuje osobę. Krótkie formy „cię”, „ci” nie stoją na początku zdania.|Daję ci słowo.
on|-|Po przyimku używamy form z „n”: do niego, z nim, o nim. Krótkie formy „go”, „mu” nie stoją na początku zdania. Liczba mnoga dla grupy z mężczyzną: oni.|Idę do niego.
ona|-|Po przyimku używamy form z „n”: do niej, z nią, o niej. Liczba mnoga dla grupy bez mężczyzn: one.|Rozmawiam z nią codziennie.
my|-|Zwykle opuszczamy „my”, bo końcówka czasownika pokazuje osobę.|Oni pomagają nam w pracy.
kto|-|Pyta o osobę. Czasownik ma formę męską: Kto to zrobił?|Z kim rozmawiasz?
co|-|Pyta o rzecz lub czynność. Czasownik ma formę nijaką: Co się stało?|O czym myślisz?
który|jaki|Odmienia się jak przymiotnik. Gdy łączy zdania, stawiamy przed nim przecinek.|To jest dom, w którym mieszkam.
każdy|wszyscy|Odmienia się jak przymiotnik, zwykle w liczbie pojedynczej.|Każdego dnia uczę się nowych słów.
nic|-|Czasownik musi mieć „nie”: nic nie wiem, nic nie mam.|Niczego się nie boję.
ktoś|jakaś osoba|Czasownik ma formę męską: Ktoś dzwonił.|Czekam na kogoś.`
};

/* te same poprawki przydają się w Analizatorze */
(function (A) {
  if (!A) return;
  function dopisz(h, w) { A.poprawki[h] = A.poprawki[h] ? A.poprawki[h] + ';' + w : w; }
  dopisz('cel', 'Dl=celów');
  dopisz('dobro', 'Dl=dóbr');
  dopisz('wegetarianin', 'Cl=wegetarianom;Nl=wegetarianami;Msl=wegetarianach');
  dopisz('nastolatek', 'Ml=nastolatki,nastolatkowie');
  A.meskoosobowe['przybliżony'] = 'przybliżeni';
  Array.prototype.push.apply(A.czasowniki, [
    'obiecywać|obiecuję|obiecujesz|n|B', 'zapobiegać|zapobiegam|zapobiegasz|n|C', 'przesiadać|przesiadam|przesiadasz|n|', 'wyzdrowieć|wyzdrowieję|wyzdrowiejesz|d||T=wyzdrowieje,wyzdrowiejemy,wyzdrowiejecie,wyzdrowieją', 'przymierzać|przymierzam|przymierzasz|n|B', 'pasować|pasuję|pasujesz|n|',
    'narzekać|narzekam|narzekasz|n|', 'zgadzać|zgadzam|zgadzasz|n|', 'denerwować|denerwuję|denerwujesz|n|B', 'przyzwyczajać|przyzwyczajam|przyzwyczajasz|n|B', 'porównywać|porównuję|porównujesz|n|B', 'uzasadniać|uzasadniam|uzasadniasz|n|B', 'osiągać|osiągam|osiągasz|n|B', 'podkreślać|podkreślam|podkreślasz|n|B',
    'zaniedbywać|zaniedbuję|zaniedbujesz|n|B', 'przeciwdziałać|przeciwdziałam|przeciwdziałasz|n|C', 'zatrudniać|zatrudniam|zatrudniasz|n|B', 'zwalniać|zwalniam|zwalniasz|n|B', 'pobierać|pobieram|pobierasz|n|B', 'udostępniać|udostępniam|udostępniasz|n|B', 'głosować|głosuję|głosujesz|n|', 'przegrywać|przegrywam|przegrywasz|n|B',
    'zauważać|zauważam|zauważasz|n|B', 'wspominać|wspominam|wspominasz|n|B', 'przekonywać|przekonuję|przekonujesz|n|B', 'odmawiać|odmawiam|odmawiasz|n|', 'zgłaszać|zgłaszam|zgłaszasz|n|B', 'wynajmować|wynajmuję|wynajmujesz|n|B', 'odwoływać|odwołuję|odwołujesz|n|B', 'przypominać|przypominam|przypominasz|n|B',
    'dotyczyć|dotyczę|dotyczysz|n|D', 'zależeć|zależę|zależysz|n|', 'przyznawać|przyznaję|przyznajesz|n|B', 'zaprzeczać|zaprzeczam|zaprzeczasz|n|C', 'potwierdzać|potwierdzam|potwierdzasz|n|B', 'odrzucać|odrzucam|odrzucasz|n|B', 'ograniczać|ograniczam|ograniczasz|n|B', 'wpływać|wpływam|wpływasz|n|', 'odczuwać|odczuwam|odczuwasz|n|B',
    'dążyć|dążę|dążysz|n|', 'polegać|polegam|polegasz|n|', 'przeważać|przeważam|przeważasz|n|', 'zaniechać|zaniecham|zaniechasz|d|D', 'wyróżniać|wyróżniam|wyróżniasz|n|B', 'skłaniać|skłaniam|skłaniasz|n|B', 'zniechęcać|zniechęcam|zniechęcasz|n|B', 'wyczerpać|wyczerpię|wyczerpiesz|d|B'
  ]);
})(KURS.analizator);
