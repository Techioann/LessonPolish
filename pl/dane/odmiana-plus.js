/* Odmiana słów z dużego słownika (dane/slownik-plus3.js … plus9.js).
   Formy regularne tworzy skrypt/slowo.js, tutaj są rodzaje, wyjątki i tabele pisane ręcznie.
   Tych form używa tylko okno słowa, Analizator ich nie czyta. */
(function () {
  var S = KURS.slowo;
  var O = KURS.odmiana = {
    /* rodzaj, którego nie widać w haśle: mr = męski rzeczowy */
    rodzaj: { satelita: 'mr' },

    /* rzeczowniki, które odmieniają się jak przymiotniki */
    jakPrzymiotnik: { 'księgowy': 'mo', radny: 'mo', 'oskarżony': 'mo', podejrzany: 'mo', krawcowa: 'ż', 'księgowa': 'ż', 'królowa': 'ż', wygrana: 'ż' },

    /* hasło|przypadek=forma; „l” po przypadku = liczba mnoga, przecinek = dwie formy, „lm” = temat liczby mnogiej */
    wyjatki: {},

    /* wyrażenia: hasło|rodzaj głównego rzeczownika|dopełniacz|przymiotnik (albo -)|zmiany */
    wyrazenia: {},

    /* tabele z kilkoma kolumnami: M, D, C, B, N, Ms, W */
    kolumny: {},

    /* czasowniki: hasło|ja|ty|dk/ndk (n, d)||T=…;P=… – gdy nie wystarczy zapis ze słownika */
    czasowniki: {},

    /* czasowniki używane tylko w 3. osobie: 1 = tylko „ono”, 2 = liczba pojedyncza i mnoga */
    tylko3: { 'mżyć': 1, 'grzmieć': 1, 'błyskać się': 1, 'ochładzać się': 1, 'ocieplać się': 1, 'padać': 2, 'boleć': 2, 'swędzieć': 2, 'kosztować': 2 }
  };

  `pszczoła|Dl=pszczół
sowa|Dl=sów
koza|Dl=kóz
osioł|C=osłu,osłowi
jagoda|Dl=jagód
morela|Dl=moreli,morel
brzoskwinia|Dl=brzoskwiń,brzoskwini
chochla|Dl=chochli
miska|Dl=misek
miotła|Dl=mioteł
wiadro|Dl=wiader
prześcieradło|Dl=prześcieradeł
willa|Dl=willi,will
msza|Dl=mszy
cło|Dl=ceł
przejazd|Ms=przejeździe
objazd|Ms=objeździe
koło|Dl=kół
pobocze|Dl=poboczy
zbocze|Dl=zboczy
bagno|Dl=bagien
pustynia|Dl=pustyń
dżungla|Dl=dżungli
igła|Dl=igieł
jodła|Dl=jodeł
sosna|Dl=sosen
brzoza|Dl=brzóz
topola|Dl=topoli
broda|Dl=bród
biodro|Dl=bioder
żebro|Dl=żeber
futro|Dl=futer
gęś|Nl=gęsiami,gęśmi
wątroba|Dl=wątrób
pogotowie|Dl=pogotowi
rak|B=raka
wirus|B=wirusa
anioł|B=anioła
wszechświat|C=wszechświatowi,wszechświatu
sprzedawczyni|B=sprzedawczynię;Dl=sprzedawczyń
wychowawczyni|B=wychowawczynię;Dl=wychowawczyń
drobne|Cl=drobnym;Nl=drobnymi;Msl=drobnych
żal|Dl=żalów,żali
krawiec|W=krawcze
szewc|W=szewcze
sędzia|C=sędziemu;B=sędziego;Ms=sędzi,sędzim;W=sędzio
zegarmistrz|Dl=zegarmistrzów
burmistrz|Dl=burmistrzów
mistrz|Dl=mistrzów
ksiądz|C=księdzu;W=księże;Dl=księży;Cl=księżom;Nl=księżmi;Msl=księżach
więzień|Dl=więźniów
złodziej|Dl=złodziei
król|Dl=królów
bóg|C=bogu;W=boże
tysiąc|Dl=tysięcy
ćwierć|lm=ćwierci
procent|Dl=procentów,procent
doba|Dl=dób
przedpołudnie|Dl=przedpołudni
pamięć|lm=pamięci
styl|Dl=stylów,styli
świątynia|Dl=świątyń
bitwa|Dl=bitew
grzywna|Dl=grzywien
bóbr|C=bobrowi`.split('\n').forEach(function (w) { var c = w.split('|'); O.wyjatki[c[0]] = c[1]; });

  `liść laurowy|mr|liścia|laurowy|Nl=liśćmi
hot dog|mr|doga|-|przed=hot
ekspres do kawy|mr|ekspresu|-|
forma do pieczenia|ż|formy|-|
płyn do naczyń|mr|płynu|-|
proszek do prania|mr|proszku|-|
deska do prasowania|ż|deski|-|
pasta do zębów|ż|pasty|-|
galeria handlowa|ż|galerii|handlowy|
wóz strażacki|mr|wozu|strażacki|
prawo jazdy|n|prawa|-|
tablica rejestracyjna|ż|tablicy|rejestracyjny|
pas bezpieczeństwa|mr|pasa|-|
Wielka Brytania|ż|Brytanii|wielki|poj
Stany Zjednoczone|lm|Stanów|zjednoczony|
klatka piersiowa|ż|klatki|piersiowy|
badanie krwi|n|badania|-|
zamek błyskawiczny|mr|zamka|błyskawiczny|
strój kąpielowy|mr|stroju|kąpielowy|
karta płatnicza|ż|karty|płatniczy|
odporność na stres|ż|odporności|-|poj
praca magisterska|ż|pracy|magisterski|
karta kredytowa|ż|karty|kredytowy|
dowód osobisty|mr|dowodu|osobisty|
karta pobytu|ż|karty|-|
chmura danych|ż|chmury|-|
sztuczna inteligencja|ż|inteligencji|sztuczny|poj
piłka ręczna|ż|piłki|ręczny|poj
skoki narciarskie|lm|skoków|narciarski|
kasa biletowa|ż|kasy|biletowy|`.split('\n').forEach(function (w) { var c = w.split('|'); O.wyrazenia[c[0]] = c; });

  /* ---------- liczebniki i zaimki ---------- */
  var OSOBY = 'grupa z mężczyzną', INNE = 'inne grupy i rzeczy', K = O.kolumny;
  K.jeden = [['męski', 'jeden, jednego, jednemu, jeden / jednego, jednym, jednym, jeden'], ['żeński', 'jedna, jednej, jednej, jedną, jedną, jednej, jedna'], ['nijaki', 'jedno, jednego, jednemu, jedno, jednym, jednym, jedno']];
  K.dwa = [[OSOBY, 'dwaj / dwóch, dwóch, dwóm, dwóch, dwoma, dwóch, dwaj'], ['męski i nijaki', 'dwa, dwóch, dwóm, dwa, dwoma, dwóch, dwa'], ['żeński', 'dwie, dwóch, dwóm, dwie, dwiema / dwoma, dwóch, dwie']];
  K.trzy = [[OSOBY, 'trzej / trzech, trzech, trzem, trzech, trzema, trzech, trzej'], [INNE, 'trzy, trzech, trzem, trzy, trzema, trzech, trzy']];
  K.cztery = [[OSOBY, 'czterej / czterech, czterech, czterem, czterech, czterema, czterech, czterej'], [INNE, 'cztery, czterech, czterem, cztery, czterema, czterech, cztery']];
  /* pięć → pięciu, z pięcioma */
  'pięć:pięciu:pięcioma sześć:sześciu:sześcioma siedem:siedmiu:siedmioma osiem:ośmiu:ośmioma dziewięć:dziewięciu:dziewięcioma dziesięć:dziesięciu:dziesięcioma jedenaście:jedenastu:jedenastoma dwanaście:dwunastu:dwunastoma dwadzieścia:dwudziestu:dwudziestoma trzydzieści:trzydziestu:trzydziestoma czterdzieści:czterdziestu:czterdziestoma pięćdziesiąt:pięćdziesięciu:pięćdziesięcioma sto:stu:stoma dwieście:dwustu:dwustoma pięćset:pięciuset: kilka:kilku:kilkoma kilkanaście:kilkunastu:kilkunastoma kilkadziesiąt:kilkudziesięciu:kilkudziesięcioma wiele:wielu:wieloma'.split(' ').forEach(function (x) {
    var c = x.split(':'), u = c[1], n = c[2] ? c[2] + ' / ' + u : u;
    K[c[0]] = [[OSOBY, [u, u, u, u, n, u, u].join(', ')], [INNE, [c[0], u, u, c[0], n, u, c[0]].join(', ')]];
  });
  K.zero = [['Liczba pojedyncza', 'zero, zera, zeru, zero, zerem, zerze, zero'], ['Liczba mnoga', 'zera, zer, zerom, zera, zerami, zerach, zera']];
  K['coś'] = [['Forma', 'coś, czegoś, czemuś, coś, czymś, czymś, —']];
  K.nikt = [['Forma', 'nikt, nikogo, nikomu, nikogo, nikim, nikim, —']];
  K.ktokolwiek = [['Forma', 'ktokolwiek, kogokolwiek, komukolwiek, kogokolwiek, kimkolwiek, kimkolwiek, —']];
  K.cokolwiek = [['Forma', 'cokolwiek, czegokolwiek, czemukolwiek, cokolwiek, czymkolwiek, czymkolwiek, —']];
  K.wszystko = [['Forma', 'wszystko, wszystkiego, wszystkiemu, wszystko, wszystkim, wszystkim, wszystko']];
  K.wszyscy = [[OSOBY, 'wszyscy, wszystkich, wszystkim, wszystkich, wszystkimi, wszystkich, wszyscy'], [INNE, 'wszystkie, wszystkich, wszystkim, wszystkie, wszystkimi, wszystkich, wszystkie']];
  K['żaden'] = [['męski', 'żaden, żadnego, żadnemu, żaden / żadnego, żadnym, żadnym, —'], ['żeński', 'żadna, żadnej, żadnej, żadną, żadną, żadnej, —'], ['nijaki', 'żadne, żadnego, żadnemu, żadne, żadnym, żadnym, —'], ['mnoga: ' + OSOBY, 'żadni, żadnych, żadnym, żadnych, żadnymi, żadnych, —'], ['mnoga: ' + INNE, 'żadne, żadnych, żadnym, żadne, żadnymi, żadnych, —']];
  K.czyj = [['męski', 'czyj, czyjego, czyjemu, czyj / czyjego, czyim, czyim, —'], ['żeński', 'czyja, czyjej, czyjej, czyją, czyją, czyjej, —'], ['nijaki', 'czyje, czyjego, czyjemu, czyje, czyim, czyim, —'], ['mnoga: ' + OSOBY, 'czyi, czyich, czyim, czyich, czyimi, czyich, —'], ['mnoga: ' + INNE, 'czyje, czyich, czyim, czyje, czyimi, czyich, —']];
  O.jakPrzymiotnikCale = ['pierwszy', 'drugi', 'trzeci', 'dziesiąty', 'setny', 'niektóry', 'taki'];
  O.uwagi = {
    'na zewnątrz': 'To wyrażenie się nie odmienia. Zawsze ma tę samą formę.',
    'pół': 'To słowo się nie odmienia: pół godziny, przed pół godziną.',
    'półtora': 'To słowo ma tylko dwie formy. „Półtora” łączymy z rodzajem męskim i nijakim (półtora roku, półtora jabłka), a „półtorej” z żeńskim (półtorej godziny).'
  };

  /* ---------- czasowniki ---------- */
  ['golić się|golę|golisz|n|', 'mżyć|mżę|mżysz|n|', 'padać|padam|padasz|n|', 'grzmieć|grzmię|grzmisz|n|', 'błyskać się|błyskam|błyskasz|n|', 'ochładzać się|ochładzam|ochładzasz|n|', 'ocieplać się|ocieplam|ocieplasz|n|', 'boleć|boleję|bolisz|n||T=boli,bolimy,bolicie,bolą', 'krwawić|krwawię|krwawisz|n|', 'swędzieć|swędzę|swędzisz|n|', 'kosztować|kosztuję|kosztujesz|n|',
    'gryźć|gryzę|gryziesz|n|B|P=gryzł,gryzła,gryźli', 'kraść|kradnę|kradniesz|n|B|P=kradł,kradła,kradli', 'wieźć|wiozę|wieziesz|n|B|P=wiózł,wiozła,wieźli', 'kwitnąć|kwitnę|kwitniesz|n||P=kwitł,kwitła,kwitli', 'więdnąć|więdnę|więdniesz|n||P=więdnął,więdła,więdli'
  ].forEach(function (w) { O.czasowniki[w.split('|')[0]] = w.replace(' się|', '|'); });

  S.rozkaz += ' gryźć:gryź kroić:krój dusić:duś upiec:upiecz solić:sól słodzić:słodź studzić:studź mrozić:mroź zabłądzić:zabłądź rosnąć:rośnij kwitnąć:kwitnij więdnąć:- sadzić:sadź grabić:grab kosić:koś leczyć:lecz krwawić:- kaszleć:kaszl mdleć:mdlej szyć:szyj prać:pierz nosić:noś golić:gol czesać:czesz kłócić:kłóć godzić:gódź płakać:płacz śmiać:śmiej krzyczeć:krzycz złościć:złość bać:bój wstydzić:wstydź dziwić:dziw tęsknić:tęsknij zazdrościć:zazdrość nienawidzić:- liczyć:licz tłumaczyć:tłumacz kraść:kradnij bronić:broń skazać:skaż skakać:skacz pędzić:pędź gonić:goń wychodzić:wychodź wchodzić:wchodź przychodzić:przychodź odchodzić:odchodź przechodzić:przechodź lecieć:leć płynąć:płyń nieść:nieś wozić:woź wieźć:wieź ciągnąć:ciągnij łapać:łap podnosić:podnoś kłaść:kładź kręcić:kręć drżeć:drżyj szeptać:szepcz nucić:nuć chwalić:chwal prosić:proś milczeć:milcz kłamać:kłam skarżyć:skarż wątpić:wątp wierzyć:wierz marzyć:marz śnić:śnij pragnąć:pragnij potrafić:- woleć:- gapić:gap kojarzyć:kojarz tworzyć:twórz mierzyć:mierz ważyć:waż karmić:karm kopać:kop łamać:łam burzyć:burz wiercić:wierć kleić:klej budzić:budź drzemać:drzem chrapać:chrap kąpać:kąp żenić:żeń rodzić:ródź ranić:rań przyjaźnić:przyjaźnij chronić:chroń karać:karz maleć:malej topnieć:topniej topić:top płonąć:płoń gasić:gaś niszczyć:niszcz tracić:trać gubić:gub walczyć:walcz ćwiczyć:ćwicz mnożyć:mnóż dzielić:dziel mżyć:- padać:- grzmieć:- błyskać:- ochładzać:- ocieplać:- boleć:- swędzieć:- kosztować:-';
  S.odslownik += ' gryźć:gryzienie żuć:żucie kroić:krojenie dusić:duszenie upiec:upieczenie solić:solenie słodzić:słodzenie studzić:studzenie mrozić:mrożenie zabłądzić:zabłądzenie rosnąć:rośnięcie kwitnąć:kwitnienie więdnąć:więdnięcie sadzić:sadzenie grabić:grabienie kosić:koszenie leczyć:leczenie krwawić:krwawienie mdleć:mdlenie szyć:szycie nosić:noszenie golić:golenie kłócić:kłócenie godzić:godzenie krzyczeć:krzyczenie złościć:złoszczenie wstydzić:wstydzenie dziwić:dziwienie zazdrościć:zazdroszczenie współczuć:współczucie liczyć:liczenie tłumaczyć:tłumaczenie bronić:bronienie pędzić:pędzenie gonić:gonienie wychodzić:wychodzenie wchodzić:wchodzenie przychodzić:przychodzenie odchodzić:odchodzenie przechodzić:przechodzenie lecieć:lecenie płynąć:płynięcie nieść:niesienie wozić:wożenie wieźć:wiezienie ciągnąć:ciągnięcie podnosić:podnoszenie kłaść:kładzenie kręcić:kręcenie drżeć:drżenie nucić:nucenie chwalić:chwalenie prosić:proszenie milczeć:milczenie skarżyć:skarżenie wątpić:wątpienie wierzyć:wierzenie marzyć:marzenie śnić:śnienie pragnąć:pragnienie gapić:gapienie kojarzyć:kojarzenie tworzyć:tworzenie mierzyć:mierzenie ważyć:ważenie karmić:karmienie psuć:psucie burzyć:burzenie wiercić:wiercenie kleić:klejenie budzić:budzenie rodzić:rodzenie ranić:ranienie chronić:chronienie topnieć:topnienie topić:topienie płonąć:płonięcie gasić:gaszenie niszczyć:niszczenie tracić:tracenie gubić:gubienie walczyć:walczenie ćwiczyć:ćwiczenie mnożyć:mnożenie dzielić:dzielenie bać:- kosztować:-';

  /* z czym łączy się czasownik */
  var L = { 'bać się': 'dopełniaczem: boję się burzy', 'wstydzić się': 'dopełniaczem: wstydzę się błędu', 'używać': 'dopełniaczem: używam telefonu', 'pragnąć': 'dopełniaczem: pragnę spokoju', 'żądać': 'dopełniaczem: żądam odpowiedzi', 'bronić': 'dopełniaczem: bronię kolegi', 'dotykać': 'dopełniaczem: dotykam ściany', 'domyślać się': 'dopełniaczem: domyślam się prawdy', 'zazdrościć': 'celownikiem: zazdroszczę bratu', 'współczuć': 'celownikiem: współczuję koleżance', 'dziękować': 'celownikiem: dziękuję mamie', 'ufać': 'celownikiem: ufam siostrze', 'wierzyć': 'celownikiem: wierzę tobie', 'przyglądać się': 'celownikiem: przyglądam się ptakom', 'wybaczać': 'celownikiem: wybaczam przyjacielowi', 'przeszkadzać': 'celownikiem: przeszkadzam sąsiadom', 'kibicować': 'celownikiem: kibicuję drużynie', 'doradzać': 'celownikiem: doradzam klientowi', 'opiekować się': 'narzędnikiem: opiekuję się psem', 'zarządzać': 'narzędnikiem: zarządzam firmą', 'kierować': 'narzędnikiem: kieruję zespołem', 'rzucać': 'narzędnikiem: rzucam piłką', 'tęsknić': '„za” i narzędnikiem: tęsknię za domem', 'marzyć': '„o” i miejscownikiem: marzę o podróży', 'dbać': '„o” i biernikiem: dbam o zdrowie', 'prosić': '„o” i biernikiem: proszę o pomoc', 'śmiać się': '„z” i dopełniaczem: śmieję się z żartu', 'rezygnować': '„z” i dopełniaczem: rezygnuję z kursu', 'rozmawiać': '„z” i narzędnikiem: rozmawiam z lekarzem', 'kłócić się': '„z” i narzędnikiem: kłócę się z bratem', 'umawiać się': '„z” i narzędnikiem: umawiam się z kolegą', 'przyjaźnić się': '„z” i narzędnikiem: przyjaźnię się z Anną', 'współpracować': '„z” i narzędnikiem: współpracuję z firmą', 'walczyć': '„z” i narzędnikiem: walczę z chorobą', 'chorować': '„na” i biernikiem: choruję na grypę' };
  Object.keys(L).forEach(function (k) { S.laczy[k] = L[k]; });

  /* ---------- poprawki męskoosobowe przymiotników ---------- */
  'oskarżony:oskarżeni łysy:łysi bosy:bosi opalony:opaleni roztargniony:roztargnieni uszkodzony:uszkodzeni mrożony:mrożeni wędzony:wędzeni kiszony:kiszeni spragniony:spragnieni przeziębiony:przeziębieni zatłoczony:zatłoczeni pierwszy:pierwsi drugi:drudzy'.split(' ').forEach(function (x) { var c = x.split(':'); KURS.analizator.meskoosobowe[c[0]] = c[1]; });

  /* ---------- słowa, które mają odmianę w Analizatorze ---------- */
  var W = { 'pizza': { C: 'pizzy', Ms: 'pizzy', Ml: 'pizze', Bl: 'pizze', Wl: 'pizze' }, 'narzędzie': { Dl: 'narzędzi' }, wojsko: { Dl: 'wojsk' }, 'połowa': { Dl: 'połów' }, 'południe': { Dl: 'południ' }, 'popołudnie': { Dl: 'popołudni' }, 'kość': { Nl: 'kośćmi' }, 'liść': { Nl: 'liśćmi' }, 'dłoń': { Nl: 'dłońmi / dłoniami' }, 'świat': { C: 'światu' }, lew: { C: 'lwu' }, Niemiec: { W: 'Niemcze' }, Ukrainiec: { W: 'Ukraińcze' }, naukowiec: { W: 'naukowcu / naukowcze' }, sportowiec: { W: 'sportowcu / sportowcze' } };
  Object.keys(W).forEach(function (k) { S.wyjatki[k] = W[k]; });
  S.nieodmienne.push('kiwi', 'mango', 'oregano', 'judo');

  /* rzeczowniki, których zwykle używamy tylko w liczbie pojedynczej */
  S.tylkoPojedyncza = S.tylkoPojedyncza.concat(('agrest szpinak koperek szczypiorek groch soczewica imbir chrzan bazylia tymianek rozmaryn majeranek oregano judo kukurydza wołowina wieprzowina drób smalec oliwa cynamon wanilia głód czosnek natura pogoda krew żwir kurz lawa kora szron gołoledź wilgoć północ południe wschód zachód ' +
    'ślina wzrok słuch węch dotyk pogotowie astma cukrzyca nadciśnienie obuwie bawełna wełna biżuteria benzyna punktualność uczciwość życzliwość lenistwo pracowitość skromność hojność entuzjazm euforia niezadowolenie zadowolenie samotność spokój gniew wściekłość irytacja rozpacz przygnębienie przerażenie zakłopotanie obrzydzenie wstręt pogarda nienawiść czułość wdzięczność litość zdumienie podziw nuda ' +
    'wuef plastyka religia matematyka geografia biologia chemia fizyka informatyka filozofia marketing korupcja przemoc ekonomia popyt podaż eksport import handel rolnictwo turystyka hokej boks tenis koszykówka siatkówka pływanie bieganie jeździectwo żeglarstwo poezja proza malarstwo Wielkanoc niepodległość starożytność średniowiecze kosmos wszechświat dodawanie odejmowanie mnożenie dzielenie metro ' +
    'styczeń luty marzec kwiecień maj czerwiec lipiec sierpień wrzesień październik listopad grudzień Polska Ukraina Słowacja Litwa Białoruś Francja Hiszpania Japonia Grecja Turcja').split(' '));
})();
