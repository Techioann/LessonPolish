/*
  Duży słownik, część 1. Format jak w dane/slownik.js:
  hasło|część mowy|formy|definicja|przykład|obrazek|poziom
*/
/* Hasła z dużego słownika: analizator tekstu zna te słowa, ale nie tworzy z nich odmiany
   (pole bezOdmiany), bo automatyczna odmiana nie była dla nich sprawdzana. */
KURS.dodajDuzo = function (temat, tekst) {
  var od = KURS.slownik.length;
  KURS.dodajHasla(temat, tekst);
  for (var i = od; i < KURS.slownik.length; i++) KURS.slownik[i].bezOdmiany = true;
};

KURS.dodajDuzo('Zwierzęta', `
chomik|rzeczownik|m; D. chomika|mały gryzoń z torebkami w policzkach|Chomik biega w kołowrotku.|🐹|A1
królik|rzeczownik|m; D. królika|zwierzę z długimi uszami i krótkim ogonem|Królik chrupie sałatę.|🐰|A1
papuga|rzeczownik|ż; D. papugi|kolorowy ptak, który potrafi naśladować mowę|Papuga powtarza każde słowo.|🦜|A2
żółw|rzeczownik|m; D. żółwia|powolne zwierzę z twardą skorupą|Żółw schował głowę.|🐢|A2
rybka|rzeczownik|ż; D. rybki|mała ryba, często trzymana w domu|Rybka pływa w akwarium.|🐠|A1
słoń|rzeczownik|m; D. słonia|największe zwierzę lądowe, ma trąbę|Słoń pije wodę trąbą.|🐘|A1
lew|rzeczownik|m; D. lwa|duży dziki kot z grzywą|Lew śpi w cieniu.|🦁|A1
tygrys|rzeczownik|m; D. tygrysa|duży drapieżnik w czarne paski|Tygrys czai się w trawie.|🐯|A1
małpa|rzeczownik|ż; D. małpy|zwinne zwierzę, które wspina się po drzewach|Małpa obiera banana.|🐒|A1
żyrafa|rzeczownik|ż; D. żyrafy|wysokie zwierzę z bardzo długą szyją|Żyrafa zjada liście z czubka drzewa.|🦒|A2
zebra|rzeczownik|ż; D. zebry|dziki koń w czarno-białe paski|Zebra pasie się na sawannie.|🦓|A2
wielbłąd|rzeczownik|m; D. wielbłąda|zwierzę pustyni z garbem|Wielbłąd długo wytrzymuje bez wody.|🐪|B1
hipopotam|rzeczownik|m; D. hipopotama|ciężkie zwierzę, które lubi leżeć w wodzie|Hipopotam szeroko ziewa.|🦛|B1
nosorożec|rzeczownik|m; D. nosorożca|duży ssak z rogiem na nosie|Nosorożec ma grubą skórę.|🦏|B1
krokodyl|rzeczownik|m; D. krokodyla|duży gad z długą paszczą pełną zębów|Krokodyl leży nieruchomo w rzece.|🐊|A2
wąż|rzeczownik|m; D. węża|długi gad bez nóg; także gumowa rura na wodę|Wąż syczy w trawie.|🐍|A2
jaszczurka|rzeczownik|ż; D. jaszczurki|mały gad, który szybko biega po kamieniach|Jaszczurka grzeje się na słońcu.|🦎|B1
żaba|rzeczownik|ż; D. żaby|zielone zwierzę, które skacze i kumka|Żaba wskoczyła do stawu.|🐸|A1
ślimak|rzeczownik|m; D. ślimaka|powolne stworzenie noszące domek na grzbiecie|Ślimak zostawia lśniący ślad.|🐌|A2
pszczoła|rzeczownik|ż; D. pszczoły|owad, który robi miód|Pszczoła siada na kwiatku.|🐝|A2
osa|rzeczownik|ż; D. osy|owad w żółto-czarne paski, który żądli|Uważaj, osa krąży nad kompotem.|🐝|B1
mucha|rzeczownik|ż; D. muchy|mały, natrętny owad latający po domu|Mucha brzęczy przy oknie.|🪰|A2
komar|rzeczownik|m; D. komara|owad, który pije krew i zostawia swędzące bąble|Komar ugryzł mnie w rękę.|🦟|A2
motyl|rzeczownik|m; D. motyla|owad z dużymi, barwnymi skrzydłami|Motyl usiadł mi na dłoni.|🦋|A2
mrówka|rzeczownik|ż; D. mrówki|mały, pracowity owad żyjący w kopcu|Mrówka niesie okruszek.|🐜|A2
pająk|rzeczownik|m; D. pająka|stworzenie o ośmiu nogach, które przędzie sieć|Pająk siedzi w kącie.|🕷️|A2
biedronka|rzeczownik|ż; D. biedronki|mały czerwony chrząszcz w czarne kropki|Biedronka chodzi po liściu.|🐞|A2
świerszcz|rzeczownik|m; D. świerszcza|owad, który wieczorem głośno cyka|Świerszcz gra w trawie.|🦗|B2
chrząszcz|rzeczownik|m; D. chrząszcza|owad z twardymi skrzydłami|Chrząszcz brzmi w trzcinie.|🪲|B2
dzik|rzeczownik|m; D. dzika|leśny krewny świni o ciemnej szczecinie|Dziki ryją w ogródku.|🐗|B1
jeleń|rzeczownik|m; D. jelenia|leśny ssak z dużym porożem|Jeleń stoi na polanie.|🦌|B1
sarna|rzeczownik|ż; D. sarny|płochliwe zwierzę leśne o smukłych nogach|Sarna uciekła w krzaki.|🦌|B1
łoś|rzeczownik|m; D. łosia|ogromny leśny ssak z porożem w kształcie łopat|Łoś przeszedł przez drogę.|🦌|B2
borsuk|rzeczownik|m; D. borsuka|krępy ssak z paskami na pyszczku, żyjący w norze|Borsuk wychodzi nocą.|🦡|C1
bóbr|rzeczownik|m; D. bobra|gryzoń z płaskim ogonem, który buduje tamy|Bóbr przegryzł pień.|🦫|B1
wydra|rzeczownik|ż; D. wydry|zwinne zwierzę wodne, które łowi ryby|Wydra nurkuje w rzece.|🦦|B2
jeż|rzeczownik|m; D. jeża|małe zwierzę pokryte kolcami|Jeż zwinął się w kulkę.|🦔|A2
kret|rzeczownik|m; D. kreta|zwierzę, które kopie tunele pod ziemią|Kret usypał kopiec na trawniku.|🕳️|B2
szczur|rzeczownik|m; D. szczura|gryzoń większy od myszy|Szczur przebiegł przez piwnicę.|🐀|B1
nietoperz|rzeczownik|m; D. nietoperza|latający ssak, który w dzień śpi głową w dół|Nietoperz poluje po zmroku.|🦇|B1
sowa|rzeczownik|ż; D. sowy|nocny ptak o dużych oczach|Sowa huczy w lesie.|🦉|A2
wróbel|rzeczownik|m; D. wróbla|mały brązowy ptak spotykany w mieście|Wróbel dziobie okruszki.|🐦|B1
gołąb|rzeczownik|m; D. gołębia|szary ptak, którego pełno na miejskich placach|Gołąb siedzi na parapecie.|🕊️|B1
jaskółka|rzeczownik|ż; D. jaskółki|ptak z rozwidlonym ogonem, zwiastun wiosny|Jedna jaskółka wiosny nie czyni.|🐦|B2
łabędź|rzeczownik|m; D. łabędzia|duży biały ptak o długiej szyi|Łabędź płynie po stawie.|🦢|B1
kruk|rzeczownik|m; D. kruka|duży czarny ptak|Kruk usiadł na płocie.|🐦|B2
wrona|rzeczownik|ż; D. wrony|czarno-szary ptak, który kracze|Wrona kracze od rana.|🐦|B2
sroka|rzeczownik|ż; D. sroki|czarno-biały ptak lubiący błyszczące przedmioty|Sroka porwała kolczyk.|🐦|B2
dzięcioł|rzeczownik|m; D. dzięcioła|ptak, który stuka dziobem w drzewo|Dzięcioł stuka w pień.|🐦|B2
kukułka|rzeczownik|ż; D. kukułki|ptak podrzucający jaja do cudzych gniazd|Kukułka kuka w maju.|🐦|C1
pingwin|rzeczownik|m; D. pingwina|czarno-biały ptak z Antarktydy, który nie lata|Pingwin ślizga się po lodzie.|🐧|A2
flaming|rzeczownik|m; D. flaminga|różowy ptak, który stoi na jednej nodze|Flaming brodzi w płytkiej wodzie.|🦩|B2
paw|rzeczownik|m; D. pawia|ptak z wachlarzem kolorowych piór w ogonie|Paw rozłożył ogon.|🦚|B1
indyk|rzeczownik|m; D. indyka|duży ptak hodowany na mięso|Indyk gulgocze na podwórku.|🦃|B1
gęś|rzeczownik|ż; D. gęsi; lm gęsi|duży ptak domowy z długą szyją|Gęś syczy na obcych.|🦆|A2
kogut|rzeczownik|m; D. koguta|samiec kury, który pieje o świcie|Kogut obudził całą wieś.|🐓|A2
pisklę|rzeczownik|n; D. pisklęcia; lm pisklęta|młody ptak|Pisklę czeka w gnieździe.|🐣|B2
szczenię|rzeczownik|n; D. szczenięcia; lm szczenięta|bardzo młody pies|Szczenię śpi w koszyku.|🐶|B2
kociak|rzeczownik|m; D. kociaka|młody, mały kot|Kociak bawi się włóczką.|🐱|B1
źrebak|rzeczownik|m; D. źrebaka|młody koń|Źrebak biegnie za klaczą.|🐎|C1
baran|rzeczownik|m; D. barana|samiec owcy|Baran ma zakręcone rogi.|🐏|B1
koza|rzeczownik|ż; D. kozy|zwierzę z bródką, które daje mleko|Koza skubie krzak.|🐐|A2
osioł|rzeczownik|m; D. osła|zwierzę podobne do konia, z długimi uszami|Uparty osioł nie chce iść.|🐴|B1
byk|rzeczownik|m; D. byka|dorosły samiec bydła|Byk stoi za ogrodzeniem.|🐂|B1
wół|rzeczownik|m; D. wołu|dawniej: silny samiec bydła ciągnący pług|Wół ciągnął ciężki wóz.|🐂|C1
rekin|rzeczownik|m; D. rekina|drapieżna ryba morska o ostrych zębach|Rekin krąży przy łodzi.|🦈|B1
delfin|rzeczownik|m; D. delfina|inteligentny ssak morski|Delfin wyskakuje nad fale.|🐬|A2
wieloryb|rzeczownik|m; D. wieloryba|ogromny ssak żyjący w oceanie|Wieloryb wypuszcza fontannę wody.|🐋|B1
foka|rzeczownik|ż; D. foki|ssak morski z płetwami, który leży na plaży|Foka wygrzewa się na piasku.|🦭|B1
mors|rzeczownik|m; D. morsa|zwierzę polarne z kłami; tak mówimy też na osobę kąpiącą się zimą|Mors ma długie kły.|🦭|B2
ośmiornica|rzeczownik|ż; D. ośmiornicy|morskie stworzenie z ośmioma ramionami|Ośmiornica zmienia kolor.|🐙|B2
krab|rzeczownik|m; D. kraba|skorupiak, który chodzi bokiem|Krab schował się pod kamieniem.|🦀|B2
meduza|rzeczownik|ż; D. meduzy|przezroczyste stworzenie morskie o parzydełkach|Meduza może poparzyć.|🌊|B2
szczupak|rzeczownik|m; D. szczupaka|drapieżna ryba słodkowodna o długim pysku|Wędkarz złowił szczupaka.|🐟|B2
karp|rzeczownik|m; D. karpia|ryba, którą w Polsce je się na Wigilię|Na wigilijnym stole leży karp.|🐟|B1
śledź|rzeczownik|m; D. śledzia|mała ryba morska, często solona|Śledź w oleju to klasyka.|🐟|B1
łosoś|rzeczownik|m; D. łososia|ryba o różowym mięsie|Łosoś płynie pod prąd.|🐟|B1
pstrąg|rzeczownik|m; D. pstrąga|ryba żyjąca w zimnych strumieniach|Pstrąg z grilla smakuje świetnie.|🐟|B2
`);

KURS.dodajDuzo('Owoce, warzywa i zioła', `
banan|rzeczownik|m; D. banana|długi żółty owoc z ciepłych krajów|Jem banana na drugie śniadanie.|🍌|A1
pomarańcza|rzeczownik|ż; D. pomarańczy|soczysty owoc o grubej skórce w ciepłym, jaskrawym kolorze|Obieram pomarańczę.|🍊|A1
cytryna|rzeczownik|ż; D. cytryny|żółty, bardzo kwaśny owoc|Dodaj plasterek cytryny do herbaty.|🍋|A1
arbuz|rzeczownik|m; D. arbuza|wielki zielony owoc z czerwonym środkiem|Latem jemy zimnego arbuza.|🍉|A2
melon|rzeczownik|m; D. melona|słodki, okrągły owoc o jasnym miąższu|Melon pachnie latem.|🍈|B1
winogrono|rzeczownik|n; D. winogrona; lm winogrona|mały owoc rosnący w gronach|Winogrona są bardzo słodkie.|🍇|A2
brzoskwinia|rzeczownik|ż; D. brzoskwini|owoc z aksamitną skórką i dużą pestką|Brzoskwinia jest już dojrzała.|🍑|B1
morela|rzeczownik|ż; D. moreli|mały pomarańczowy owoc z pestką|Babcia robi dżem z moreli.|🍑|B1
wiśnia|rzeczownik|ż; D. wiśni|mały, kwaskowaty czerwony owoc z pestką|Z wiśni gotujemy kompot.|🍒|A2
czereśnia|rzeczownik|ż; D. czereśni|słodki owoc, krewny wiśni|Czereśnie rosną na drzewie.|🍒|B1
malina|rzeczownik|ż; D. maliny|mały, delikatny czerwony owoc z krzaka|Sok z malin pomaga na przeziębienie.|🍓|A2
jagoda|rzeczownik|ż; D. jagody|mały granatowy owoc z lasu|Zbieramy jagody w lesie.|🫐|B1
borówka|rzeczownik|ż; D. borówki|granatowy owoc podobny do jagody, ale większy|Borówka amerykańska jest słodka.|🫐|B2
poziomka|rzeczownik|ż; D. poziomki|mała leśna truskawka|Poziomki cudownie pachną.|🍓|B2
porzeczka|rzeczownik|ż; D. porzeczki|mały owoc rosnący w kiściach, czarny lub czerwony|Porzeczki są bardzo kwaśne.|🍒|B2
agrest|rzeczownik|m; D. agrestu|zielony, kwaśny owoc z kolczastego krzewu|Agrest dojrzewa w lipcu.|🍏|C1
ananas|rzeczownik|m; D. ananasa|egzotyczny owoc z zielonym pióropuszem|Ananas pasuje do sałatki.|🍍|A2
kiwi|rzeczownik|n; D. kiwi|brązowy, włochaty owoc z zielonym środkiem|Kiwi ma dużo witaminy C.|🥝|A2
mango|rzeczownik|n; D. mango|słodki, soczysty owoc tropikalny|To mango pięknie pachnie.|🥭|B1
granat|rzeczownik|m; D. granatu|czerwony owoc pełen nasion; także pocisk|Wyciskam sok z granatu.|🍎|C1
figa|rzeczownik|ż; D. figi|słodki owoc figowca|Suszone figi są jak miód.|🍐|B2
daktyl|rzeczownik|m; D. daktyla|bardzo słodki owoc palmy|Do ciasta dodaję daktyle.|🌴|B2
orzech|rzeczownik|m; D. orzecha|nasiono w twardej łupinie|Wiewiórka rozłupuje orzech.|🌰|A2
migdał|rzeczownik|m; D. migdała|podłużny orzeszek dodawany do ciast|Posyp ciasto migdałami.|🌰|B2
kasztan|rzeczownik|m; D. kasztana|brązowe nasiono drzewa w kolczastej skorupce|Dzieci zbierają kasztany.|🌰|B1
papryka|rzeczownik|ż; D. papryki|warzywo czerwone, żółte lub zielone; też przyprawa|Kroję paprykę w paski.|🫑|A2
sałata|rzeczownik|ż; D. sałaty|zielone, liściaste warzywo|Myję sałatę pod kranem.|🥬|A2
kalafior|rzeczownik|m; D. kalafiora|warzywo z białą, zbitą główką|Kalafior z masłem jest pyszny.|🥦|B1
brokuł|rzeczownik|m; D. brokuła|zielone warzywo podobne do małych drzewek|Gotuję brokuł na parze.|🥦|B1
szpinak|rzeczownik|m; D. szpinaku|zielone liście bogate w żelazo|Nie wszyscy lubią szpinak.|🥬|B1
por|rzeczownik|m; D. pora|długie warzywo o białej i zielonej części|Do zupy dodaję pora.|🥬|B2
seler|rzeczownik|m; D. selera|warzywo o mocnym zapachu, bulwa lub łodygi|Seler nadaje smak bulionowi.|🥬|B2
pietruszka|rzeczownik|ż; D. pietruszki|biały korzeń i zielone listki używane w kuchni|Posyp zupę pietruszką.|🌿|B1
koperek|rzeczownik|m; D. koperku|drobne zielone listki o świeżym zapachu|Młode ziemniaki z koperkiem są pyszne.|🌿|B1
szczypiorek|rzeczownik|m; D. szczypiorku|cienkie zielone listki cebuli|Jajecznica ze szczypiorkiem jest dobra.|🌿|B2
rzodkiewka|rzeczownik|ż; D. rzodkiewki|małe, czerwone, ostre warzywo|Rzodkiewka chrupie w zębach.|🥕|B1
burak|rzeczownik|m; D. buraka|ciemnoczerwony korzeń, z którego robi się barszcz|Gotuję buraki na zupę.|🍠|A2
dynia|rzeczownik|ż; D. dyni|duże, okrągłe pomarańczowe warzywo|Z dyni robię zupę krem.|🎃|B1
cukinia|rzeczownik|ż; D. cukinii|długie zielone warzywo podobne do ogórka|Smażę plasterki cukinii.|🥒|B2
bakłażan|rzeczownik|m; D. bakłażana|fioletowe, podłużne warzywo|Bakłażan dobrze smakuje z grilla.|🍆|B2
kukurydza|rzeczownik|ż; D. kukurydzy|żółte kolby z ziarenkami|Gotowana kukurydza jest słodka.|🌽|A2
groch|rzeczownik|m; D. grochu|drobne kuliste nasiona roślin strączkowych|Zupa z grochu syci na długo.|🌱|B1
fasola|rzeczownik|ż; D. fasoli|duże nasiona strączkowe|Fasola musi się długo gotować.|🌱|B1
soczewica|rzeczownik|ż; D. soczewicy|małe płaskie nasiona strączkowe|Z soczewicy robię kotlety.|🌱|C1
czosnek|rzeczownik|m; D. czosnku|ostra roślina w białych ząbkach|Dodaj dwa ząbki czosnku.|🧄|A2
imbir|rzeczownik|m; D. imbiru|ostry, aromatyczny korzeń dodawany do herbaty|Herbata z imbirem rozgrzewa.|🌿|B2
chrzan|rzeczownik|m; D. chrzanu|bardzo ostry korzeń, z którego robi się sos|Chrzan aż szczypie w nos.|🌿|C1
bazylia|rzeczownik|ż; D. bazylii|pachnące zioło znane z kuchni włoskiej|Bazylia pasuje do pomidorów.|🌿|B2
mięta|rzeczownik|ż; D. mięty|zioło o świeżym, chłodnym zapachu|Lubię herbatę z miętą.|🌿|B1
lawenda|rzeczownik|ż; D. lawendy|fioletowa roślina o kojącym zapachu|Lawenda pachnie w całym ogrodzie.|💐|B2
tymianek|rzeczownik|m; D. tymianku|drobne listki dodawane do mięs|Dodaję tymianek do pieczeni.|🌿|C1
rozmaryn|rzeczownik|m; D. rozmarynu|zioło o igiełkowatych listkach|Ziemniaki z rozmarynem są pyszne.|🌿|C1
majeranek|rzeczownik|m; D. majeranku|zioło dodawane do kiełbas i zup|Żurek bez majeranku to nie żurek.|🌿|C1
oregano|rzeczownik|n; D. oregano|włoska przyprawa do pizzy i sosów|Posyp pizzę oregano.|🌿|B2
liść laurowy|wyrażenie|m; D. liścia laurowego|suszona przyprawa do zup i sosów|Wrzuć do wywaru liść laurowy.|🍃|C1
`);

KURS.dodajDuzo('Jedzenie i picie', `
jajecznica|rzeczownik|ż; D. jajecznicy|potrawa z roztrzepanych jajek smażonych na maśle|Na śniadanie robię jajecznicę.|🍳|A2
naleśnik|rzeczownik|m; D. naleśnika|cienki placek smażony na patelni|Naleśnik z serem to mój przysmak.|🥞|A2
kotlet|rzeczownik|m; D. kotleta|płaski kawałek mięsa smażony w panierce|Na obiad jest kotlet schabowy.|🍖|A2
sałatka|rzeczownik|ż; D. sałatki|zimne danie z pokrojonych warzyw lub innych składników|Sałatka jarzynowa stoi w lodówce.|🥗|A1
frytki|rzeczownik|lm; D. frytek|cienkie paski ziemniaków smażone w oleju|Dzieci uwielbiają frytki.|🍟|A1
pizza|rzeczownik|ż; D. pizzy|włoski placek z sosem i serem|Zamawiamy pizzę na wieczór.|🍕|A1
hamburger|rzeczownik|m; D. hamburgera|bułka z kotletem i dodatkami|Ten hamburger jest ogromny.|🍔|A1
hot dog|wyrażenie|m; D. hot doga|bułka z parówką i sosem|Kupiłem hot doga na stacji.|🌭|A2
parówka|rzeczownik|ż; D. parówki|mała kiełbaska, którą się gotuje|Jem parówki z musztardą.|🌭|A2
boczek|rzeczownik|m; D. boczku|tłuste mięso z brzucha świni|Jajka na boczku to sycące śniadanie.|🥓|B1
schab|rzeczownik|m; D. schabu|chude mięso wieprzowe z grzbietu|Pieczony schab kroję na plastry.|🥩|B2
wołowina|rzeczownik|ż; D. wołowiny|mięso z krowy lub byka|Gulasz z wołowiny długo się gotuje.|🥩|B1
wieprzowina|rzeczownik|ż; D. wieprzowiny|mięso ze świni|W tej kiełbasie jest wieprzowina.|🥓|B1
drób|rzeczownik|m; D. drobiu|mięso z kur, kaczek i indyków|Drób jest lekkostrawny.|🍗|B2
pasztet|rzeczownik|m; D. pasztetu|gęsta masa z mięsa do smarowania pieczywa|Kanapka z pasztetem smakuje mi najbardziej.|🥪|B1
smalec|rzeczownik|m; D. smalcu|wytopiony tłuszcz wieprzowy|Smalec ze skwarkami smaruje się na chlebie.|🥓|C1
twaróg|rzeczownik|m; D. twarogu|biały, kruchy ser z kwaśnego mleka|Twaróg z miodem to mój deser.|🧀|B1
jogurt|rzeczownik|m; D. jogurtu|gęsty, kwaskowy produkt z mleka|Jem jogurt z owocami.|🥛|A1
śmietana|rzeczownik|ż; D. śmietany|tłusta część mleka używana do zup i sosów|Zabielam zupę śmietaną.|🥛|A2
kefir|rzeczownik|m; D. kefiru|kwaśny napój mleczny|Kefir świetnie gasi pragnienie.|🥛|B2
maślanka|rzeczownik|ż; D. maślanki|napój pozostały po robieniu masła|Maślanka jest zdrowa i lekka.|🥛|B2
olej|rzeczownik|m; D. oleju|tłusty płyn roślinny do smażenia|Wlej łyżkę oleju na patelnię.|🛢️|A2
oliwa|rzeczownik|ż; D. oliwy|tłuszcz wyciskany z oliwek|Polewam sałatę oliwą.|🫒|B1
oliwka|rzeczownik|ż; D. oliwki|mały owoc śródziemnomorskiego drzewa, zielony lub czarny|Te oliwki są słone.|🫒|B1
ocet|rzeczownik|m; D. octu|bardzo kwaśny płyn do marynowania|Do marynaty dodaj ocet.|🍶|B1
musztarda|rzeczownik|ż; D. musztardy|ostry, żółty sos do mięsa|Musztarda pasuje do kiełbasy.|🟡|B1
keczup|rzeczownik|m; D. keczupu|czerwony sos z pomidorów|Frytki z keczupem są pyszne.|🥫|A2
majonez|rzeczownik|m; D. majonezu|gęsty, jasny sos z żółtek i oleju|Dodaj łyżkę majonezu.|🥫|A2
sos|rzeczownik|m; D. sosu|gęsty płyn podawany do potraw|Sos grzybowy jest wyśmienity.|🥣|A2
pieprz|rzeczownik|m; D. pieprzu|ostra czarna przyprawa w ziarenkach|Dopraw mięso solą i pieprzem.|🧂|A2
cynamon|rzeczownik|m; D. cynamonu|aromatyczna brązowa przyprawa|Posypuję jabłka cynamonem.|🟤|B2
goździk|rzeczownik|m; D. goździka|kwiat albo przyprawa o mocnym zapachu|Do kompotu wrzuciłam goździk.|🌸|C1
wanilia|rzeczownik|ż; D. wanilii|słodki aromat z egzotycznej rośliny|Lody o smaku wanilii są moje ulubione.|🍦|B2
drożdże|rzeczownik|lm; D. drożdży|żywe grzyby, dzięki którym ciasto rośnie|Rozpuść drożdże w ciepłym mleku.|🍞|B2
mus|rzeczownik|m; D. musu|delikatny, puszysty deser z przetartych składników|Mus czekoladowy rozpływa się w ustach.|🍫|C1
czekolada|rzeczownik|ż; D. czekolady|słodycz z kakao|Tabliczka czekolady poprawia nastrój.|🍫|A1
cukierek|rzeczownik|m; D. cukierka|mała słodycz zawinięta w papierek|Dziecko dostało cukierka.|🍬|A1
ciastko|rzeczownik|n; D. ciastka; lm ciastka|mały słodki wypiek|Do kawy podam ciastko.|🍪|A1
tort|rzeczownik|m; D. tortu|ozdobne ciasto z kremem na uroczystości|Na urodziny upiekliśmy tort.|🎂|A1
pączek|rzeczownik|m; D. pączka|okrągłe, smażone ciasto z nadzieniem; także zawiązek kwiatu|W tłusty czwartek jemy pączki.|🍩|A2
sernik|rzeczownik|m; D. sernika|ciasto z twarogu|Babciny sernik jest najlepszy.|🍰|B1
szarlotka|rzeczownik|ż; D. szarlotki|ciasto z jabłkami|Szarlotka pachnie w całym domu.|🥧|B1
makowiec|rzeczownik|m; D. makowca|zawijane ciasto z czarnymi ziarenkami|Na Wielkanoc pieczemy makowiec.|🥮|B2
mak|rzeczownik|m; D. maku|czarne drobne ziarenka; także czerwony kwiat polny|Mak sypie się na bułki.|🌺|B2
pierniczek|rzeczownik|m; D. pierniczka|małe korzenne ciasteczko na święta|Pierniczki wieszamy na choince.|🍪|B1
kisiel|rzeczownik|m; D. kisielu|gęsty, ciepły deser owocowy|Kisiel truskawkowy smakuje dzieciom.|🍮|C1
budyń|rzeczownik|m; D. budyniu|gęsty deser z mleka i mąki|Budyń waniliowy jest już gotowy.|🍮|B2
dżem|rzeczownik|m; D. dżemu|słodka masa z gotowanych owoców|Smaruję bułkę dżemem.|🍓|A2
konfitura|rzeczownik|ż; D. konfitury|gęsta masa z całych owoców smażonych z cukrem|Konfitura z róży jest wyjątkowa.|🍯|C1
płatki|rzeczownik|lm; D. płatków|suche jedzenie z ziaren zalewane mlekiem|Jem płatki z mlekiem.|🥣|A2
kasza|rzeczownik|ż; D. kaszy|drobne ziarna zbóż gotowane w wodzie|Kasza gryczana pasuje do gulaszu.|🌾|B1
otręby|rzeczownik|lm; D. otrąb|łuski ziaren bogate w błonnik|Dodaję otręby do jogurtu.|🌾|C2
zapiekanka|rzeczownik|ż; D. zapiekanki|danie pieczone pod serem; także bułka z pieczarkami|Na mieście kupiłem zapiekankę.|🥖|B1
gulasz|rzeczownik|m; D. gulaszu|gęsta potrawa z kawałków mięsa w sosie|Gulasz gotuje się od rana.|🍲|B1
żurek|rzeczownik|m; D. żurku|kwaśna zupa na zakwasie z żytniej mąki|Żurek z jajkiem to wielkanocny klasyk.|🥣|B1
barszcz|rzeczownik|m; D. barszczu|czerwona zupa z buraków|Na Wigilię jemy barszcz z uszkami.|🍲|A2
krupnik|rzeczownik|m; D. krupniku|zupa z kaszą jęczmienną|Krupnik rozgrzewa zimą.|🍲|C1
gołąbki|rzeczownik|lm; D. gołąbków|mięso z ryżem zawinięte w liście kapusty|Mama robi gołąbki w sosie pomidorowym.|🥬|B2
oscypek|rzeczownik|m; D. oscypka|wędzony ser z polskich gór|Grillowany oscypek z żurawiną jest pyszny.|🧀|B2
kompot|rzeczownik|m; D. kompotu|napój z gotowanych owoców|Babcia gotuje kompot z wiśni.|🥤|A2
lemoniada|rzeczownik|ż; D. lemoniady|chłodny napój z cytryn i cukru|W upał piję lemoniadę.|🍋|B1
oranżada|rzeczownik|ż; D. oranżady|słodki napój gazowany|Dzieci proszą o oranżadę.|🥤|B2
wódka|rzeczownik|ż; D. wódki|mocny napój alkoholowy|Na weselnych stołach stała wódka.|🍸|B1
szampan|rzeczownik|m; D. szampana|musujące wino pite przy uroczystościach|O północy otwieramy szampana.|🍾|B1
drink|rzeczownik|m; D. drinka|mieszany napój, często z alkoholem|Zamówiłam drinka bez alkoholu.|🍹|B1
koktajl|rzeczownik|m; D. koktajlu|napój zmiksowany z owoców i mleka|Koktajl truskawkowy jest gęsty.|🥤|B1
zakwas|rzeczownik|m; D. zakwasu|sfermentowana mieszanka do chleba lub zupy|Chleb na zakwasie długo jest świeży.|🍞|C1
wywar|rzeczownik|m; D. wywaru|płyn po gotowaniu warzyw lub mięsa|Na wywarze z kości robię zupę.|🍲|C1
nadzienie|rzeczownik|n; D. nadzienia|to, co wkłada się do środka pieroga lub bułki|Lubię nadzienie z kapusty i grzybów.|🥟|B2
składnik|rzeczownik|m; D. składnika|jedna z rzeczy, z których robi się potrawę|Brakuje nam jednego składnika.|🧂|B2
porcja|rzeczownik|ż; D. porcji|ilość jedzenia dla jednej osoby|Poproszę małą porcję.|🍽️|B1
smak|rzeczownik|m; D. smaku|to, co czujemy językiem podczas jedzenia|Ta zupa ma dziwny smak.|👅|A2
apetyt|rzeczownik|m; D. apetytu|chęć na jedzenie|Dziecko straciło apetyt.|😋|B1
głód|rzeczownik|m; D. głodu|uczucie, że chce się jeść|Czuję silny głód.|🍽️|B1
pragnienie|rzeczownik|n; D. pragnienia|uczucie, że chce się pić; także silne życzenie|Zimna woda gasi pragnienie.|🥤|B1
gryźć|czasownik|ndk; dk ugryźć; gryzę, gryziesz|rozdrabniać coś zębami|Pies gryzie kość.|🦴|B1
żuć|czasownik|ndk; żuję, żujesz|długo miażdżyć coś zębami|Nie żuj gumy na lekcji.|😬|B2
połykać|czasownik|ndk; dk połknąć; połykam|przesuwać coś z ust do żołądka|Boli mnie, kiedy połykam.|😖|B2
`);

KURS.dodajDuzo('Kuchnia i gotowanie', `
kuchenka|rzeczownik|ż; D. kuchenki|urządzenie z palnikami do gotowania|Kuchenka gazowa stoi pod oknem.|🍳|A2
piekarnik|rzeczownik|m; D. piekarnika|zamykana komora do pieczenia|Włóż ciasto do piekarnika.|🔥|A2
mikrofalówka|rzeczownik|ż; D. mikrofalówki|urządzenie do szybkiego podgrzewania jedzenia|Odgrzej zupę w mikrofalówce.|📡|B1
zmywarka|rzeczownik|ż; D. zmywarki|maszyna do mycia naczyń|Zmywarka umyje talerze.|🧼|B1
zlew|rzeczownik|m; D. zlewu|miska z odpływem w kuchni|Brudne naczynia leżą w zlewie.|🚰|B1
kran|rzeczownik|m; D. kranu|zawór, z którego leci woda|Zakręć kran, bo woda się marnuje.|🚰|A2
blat|rzeczownik|m; D. blatu|płaska powierzchnia mebla, na której się pracuje|Kroję warzywa na blacie.|🟫|B2
deska|rzeczownik|ż; D. deski|płaski kawałek drewna, np. do krojenia|Połóż chleb na desce.|🪵|B1
tarka|rzeczownik|ż; D. tarki|przyrząd do ścierania warzyw i sera|Ścieram marchewkę na tarce.|🥕|B2
sitko|rzeczownik|n; D. sitka; lm sitka|przyrząd z dziurkami do przecedzania|Przecedź herbatę przez sitko.|☕|B2
chochla|rzeczownik|ż; D. chochli|duża łyżka do nalewania zupy|Nalej zupę chochlą.|🥄|B2
trzepaczka|rzeczownik|ż; D. trzepaczki|przyrząd do ubijania piany i śmietany|Ubij białka trzepaczką.|🥚|C1
mikser|rzeczownik|m; D. miksera|urządzenie do mieszania i ubijania|Mikser buczy w kuchni.|🌀|B1
blender|rzeczownik|m; D. blendera|urządzenie do rozdrabniania na gładką masę|Zmiksuj zupę blenderem.|🌀|B1
ekspres do kawy|wyrażenie|m; D. ekspresu do kawy|maszyna, która sama parzy napój z ziaren|Nowy ekspres do kawy stoi na blacie.|☕|B2
toster|rzeczownik|m; D. tostera|urządzenie do opiekania kromek chleba|Włóż kromki do tostera.|🍞|B1
miska|rzeczownik|ż; D. miski|głębokie, okrągłe naczynie|Wsyp mąkę do miski.|🥣|A2
dzbanek|rzeczownik|m; D. dzbanka|naczynie z uchwytem do nalewania|W dzbanku jest woda z cytryną.|🫖|B1
filiżanka|rzeczownik|ż; D. filiżanki|mała, delikatna czarka do kawy lub herbaty|Filiżanka stoi na spodeczku.|☕|A2
spodek|rzeczownik|m; D. spodka|mały talerzyk pod filiżankę|Odstaw łyżeczkę na spodek.|🍽️|C1
szklanka|rzeczownik|ż; D. szklanki|naczynie ze szkła bez ucha|Poproszę szklankę wody.|🥛|A1
kieliszek|rzeczownik|m; D. kieliszka|małe naczynie na wino lub wódkę|Podnieśmy kieliszek za zdrowie.|🍷|B1
butelka|rzeczownik|ż; D. butelki|wysokie naczynie z wąską szyjką|Butelka soku stoi w lodówce.|🍾|A2
słoik|rzeczownik|m; D. słoika|szklane naczynie z zakrętką|Kiszę ogórki w słoiku.|🏺|B1
puszka|rzeczownik|ż; D. puszki|metalowe opakowanie na jedzenie lub napoje|Otwórz puszkę fasoli.|🥫|B1
pudełko|rzeczownik|n; D. pudełka; lm pudełka|mały pojemnik z pokrywką|Schowałem kanapkę do pudełka.|📦|A2
pokrywka|rzeczownik|ż; D. pokrywki|to, czym zamyka się garnek|Przykryj garnek pokrywką.|🍲|B2
rondel|rzeczownik|m; D. rondla|niski garnek z długą rączką|W rondlu podgrzewam sos.|🍲|C1
brytfanna|rzeczownik|ż; D. brytfanny|duże naczynie do pieczenia mięsa|Włóż mięso do brytfanny.|🍖|C2
forma do pieczenia|wyrażenie|ż; D. formy do pieczenia|naczynie nadające kształt ciastu|Forma do pieczenia musi być posmarowana masłem.|🍰|B2
wałek|rzeczownik|m; D. wałka|drewniany walec do ciasta|Rozwałkuj ciasto wałkiem.|🥖|B2
ścierka|rzeczownik|ż; D. ścierki|kawałek materiału do wycierania|Wytrzyj ręce w ścierkę.|🧻|B2
gąbka|rzeczownik|ż; D. gąbki|miękka kostka do mycia|Gąbka leży przy zlewie.|🧽|B2
serwetka|rzeczownik|ż; D. serwetki|mały kawałek papieru lub materiału do ust|Podaj mi serwetkę.|🧻|B1
obrus|rzeczownik|m; D. obrusa|tkanina, którą przykrywa się stół|Na święta kładziemy biały obrus.|🤍|B1
kroić|czasownik|ndk; dk pokroić; kroję, kroisz|dzielić nożem na kawałki|Pokrój chleb na kromki.|🔪|A2
obierać|czasownik|ndk; dk obrać; obieram|usuwać skórkę z owocu lub warzywa|Obieram ziemniaki nożykiem.|🥔|B1
siekać|czasownik|ndk; dk posiekać; siekam|kroić bardzo drobno|Posiekaj cebulę jak najdrobniej.|🧅|B2
mieszać|czasownik|ndk; dk wymieszać; mieszam|poruszać łyżką, żeby składniki się połączyły|Mieszaj sos, żeby się nie przypalił.|🥄|B1
ugniatać|czasownik|ndk; dk ugnieść; ugniatam|mocno naciskać i wyrabiać ciasto rękami|Ugniataj ciasto kilka minut.|🤲|C1
ubijać|czasownik|ndk; dk ubić; ubijam|mieszać szybko, aż powstanie piana|Ubij śmietanę z cukrem.|🥛|B2
dusić|czasownik|ndk; dk udusić; duszę, dusisz|gotować pod przykryciem w małej ilości płynu|Duś mięso na małym ogniu.|🍲|B2
zagotować|czasownik|dk; ndk gotować; zagotuję, zagotujesz|doprowadzić płyn do wrzenia|Zagotuj wodę na herbatę.|♨️|B2
upiec|czasownik|dk; ndk piec; upiekę, upieczesz|przygotować coś w piekarniku|Upiekę ci ciasto na urodziny.|🎂|B1
przyprawiać|czasownik|ndk; dk przyprawić; przyprawiam|dodawać do potrawy sól, pieprz lub zioła|Przyprawiam zupę do smaku.|🧂|B2
solić|czasownik|ndk; dk posolić; solę, solisz|dodawać soli|Nie sól zbyt mocno.|🧂|B1
słodzić|czasownik|ndk; dk posłodzić; słodzę, słodzisz|dodawać cukru lub miodu|Nie słodzę herbaty.|🍯|B1
studzić|czasownik|ndk; dk ostudzić; studzę, studzisz|sprawiać, że coś robi się chłodniejsze|Studzę zupę przed jedzeniem.|🌬️|B2
mrozić|czasownik|ndk; dk zamrozić; mrożę, mrozisz|przechowywać w bardzo niskiej temperaturze|Mrożę truskawki na zimę.|❄️|B2
podgrzewać|czasownik|ndk; dk podgrzać; podgrzewam|sprawiać, że jedzenie robi się ciepłe|Podgrzewam mleko w rondlu.|🔥|B1
nalewać|czasownik|ndk; dk nalać; nalewam|wlewać płyn do naczynia|Nalej mi herbaty.|💧|B1
podawać|czasownik|ndk; dk podać; podaję|stawiać jedzenie na stole; przekazywać coś komuś|Podaję obiad o pierwszej.|🍽️|B1
nakrywać|czasownik|ndk; dk nakryć; nakrywam|kłaść na stole talerze i sztućce|Nakryj do stołu, proszę.|🍴|B1
`);

KURS.dodajDuzo('Dom i przedmioty', `
dywan|rzeczownik|m; D. dywanu|miękka tkanina leżąca na podłodze|Kot śpi na dywanie.|🧶|A2
kanapa|rzeczownik|ż; D. kanapy|duży miękki mebel do siedzenia dla kilku osób|Siedzimy na kanapie i oglądamy film.|🛋️|A1
fotel|rzeczownik|m; D. fotela|miękkie siedzisko dla jednej osoby z poręczami|Dziadek drzemie w fotelu.|💺|A2
biurko|rzeczownik|n; D. biurka; lm biurka|mebel do pisania i pracy|Na biurku leży zeszyt.|🖥️|A1
regał|rzeczownik|m; D. regału|mebel z wieloma półkami|Na regale stoją książki.|📚|B1
komoda|rzeczownik|ż; D. komody|niski mebel z szufladami|Skarpetki leżą w komodzie.|🗄️|B1
szuflada|rzeczownik|ż; D. szuflady|wysuwana część mebla do przechowywania|Klucze są w szufladzie.|🗃️|B1
wieszak|rzeczownik|m; D. wieszaka|przedmiot, na którym wiszą ubrania|Powieś kurtkę na wieszaku.|🧥|A2
firanka|rzeczownik|ż; D. firanki|cienka tkanina wisząca w oknie|Biała firanka lekko się porusza.|🪟|B1
zasłona|rzeczownik|ż; D. zasłony|gruba tkanina do zakrywania okna|Zasuń zasłonę, bo świeci słońce.|🪟|B1
roleta|rzeczownik|ż; D. rolety|zwijana osłona na okno|Wieczorem opuść roletę.|🪟|B2
parapet|rzeczownik|m; D. parapetu|półka pod oknem|Na parapecie stoją kwiaty.|🪴|B1
klamka|rzeczownik|ż; D. klamki|uchwyt do otwierania drzwi|Nacisnął klamkę i wszedł.|🚪|B2
zawias|rzeczownik|m; D. zawiasu|metalowe połączenie, na którym obracają się drzwi|Stary zawias skrzypi.|🔩|C1
próg|rzeczownik|m; D. progu|belka u dołu wejścia|Potknął się o próg.|🚪|B2
sufit|rzeczownik|m; D. sufitu|górna powierzchnia pokoju|Lampa wisi pod sufitem.|⬜|B1
kominek|rzeczownik|m; D. kominka|palenisko w ścianie domu|W kominku trzaska ogień.|🔥|B1
komin|rzeczownik|m; D. komina|pionowa rura na dachu, którą uchodzi dym|Z komina leci dym.|🏭|B1
strych|rzeczownik|m; D. strychu|przestrzeń pod dachem|Stare zabawki leżą na strychu.|📦|B2
garaż|rzeczownik|m; D. garażu|miejsce na samochód|Auto stoi w garażu.|🚗|A2
ogródek|rzeczownik|m; D. ogródka|mały kawałek ziemi z roślinami przy domu|Babcia pielęgnuje ogródek.|🌷|A2
podwórko|rzeczownik|n; D. podwórka; lm podwórka|otwarta przestrzeń przy domu|Dzieci grają na podwórku.|🏡|B1
płot|rzeczownik|m; D. płotu|ogrodzenie z desek lub metalu|Kot przeskoczył przez płot.|🚧|B1
brama|rzeczownik|ż; D. bramy|duże wejście w ogrodzeniu|Brama jest otwarta.|⛩️|B1
furtka|rzeczownik|ż; D. furtki|małe drzwiczki w ogrodzeniu|Zamknij furtkę za sobą.|🚪|B2
dzwonek|rzeczownik|m; D. dzwonka|urządzenie przy drzwiach lub w szkole, które głośno daje sygnał|Dzwonek zadzwonił dwa razy.|🔔|A2
wycieraczka|rzeczownik|ż; D. wycieraczki|mata przed drzwiami; też część auta czyszcząca szybę|Wytrzyj buty o wycieraczkę.|🧹|B2
kontakt|rzeczownik|m; D. kontaktu|gniazdko elektryczne; także łączność z kimś|Włóż ładowarkę do kontaktu.|🔌|B1
gniazdko|rzeczownik|n; D. gniazdka; lm gniazdka|miejsce w ścianie na wtyczkę|Gniazdko jest przy łóżku.|🔌|B2
wtyczka|rzeczownik|ż; D. wtyczki|końcówka kabla wkładana do prądu|Wyciągnij wtyczkę z gniazdka.|🔌|B2
włącznik|rzeczownik|m; D. włącznika|przycisk do zapalania światła|Włącznik jest po prawej stronie.|💡|B2
żarówka|rzeczownik|ż; D. żarówki|szklana bańka, która świeci|Wymień przepaloną żarówkę.|💡|B1
świeca|rzeczownik|ż; D. świecy|woskowy słupek z knotem, który się pali|Zapalamy świecę przy kolacji.|🕯️|B1
zapałki|rzeczownik|lm; D. zapałek|cienkie patyczki do rozpalania ognia|Nie baw się zapałkami.|🔥|B1
zapalniczka|rzeczownik|ż; D. zapalniczki|małe urządzenie dające płomień|Zapalniczka się skończyła.|🔥|B2
wazon|rzeczownik|m; D. wazonu|naczynie na kwiaty|Włóż tulipany do wazonu.|💐|B1
doniczka|rzeczownik|ż; D. doniczki|naczynie z ziemią na roślinę|Doniczka stoi na parapecie.|🪴|B2
ramka|rzeczownik|ż; D. ramki|obramowanie zdjęcia lub obrazu|Zdjęcie dziadków jest w ramce.|🖼️|B1
plakat|rzeczownik|m; D. plakatu|duży wydruk z ogłoszeniem lub grafiką|Na ścianie wisi plakat filmowy.|📜|B1
kosz|rzeczownik|m; D. kosza|pojemnik pleciony albo na śmieci|Wyrzuć papier do kosza.|🗑️|A2
miotła|rzeczownik|ż; D. miotły|szczotka na długim kiju do zamiatania|Zamiatam podłogę miotłą.|🧹|B1
mop|rzeczownik|m; D. mopa|narzędzie do mycia podłogi|Umyj podłogę mopem.|🧽|B2
wiadro|rzeczownik|n; D. wiadra; lm wiadra|duży pojemnik z uchwytem na wodę|Przynieś wiadro wody.|🪣|B1
płyn do naczyń|wyrażenie|m; D. płynu do naczyń|środek do mycia talerzy i garnków|Płyn do naczyń mocno się pieni.|🧼|B2
proszek do prania|wyrażenie|m; D. proszku do prania|środek do czyszczenia ubrań w pralce|Kup proszek do prania.|🧺|B2
żelazko|rzeczownik|n; D. żelazka; lm żelazka|urządzenie do prasowania|Uważaj, żelazko jest gorące.|👔|B1
deska do prasowania|wyrażenie|ż; D. deski do prasowania|stojak, na którym wygładza się ubrania|Rozłóż deskę do prasowania.|👕|B2
suszarka|rzeczownik|ż; D. suszarki|urządzenie do suszenia włosów lub prania|Suszarka huczy w łazience.|💨|B1
grzejnik|rzeczownik|m; D. grzejnika|urządzenie ogrzewające pokój|Ten grzejnik jest bardzo ciepły.|♨️|B2
klimatyzator|rzeczownik|m; D. klimatyzatora|urządzenie chłodzące powietrze|Latem włączamy klimatyzator.|❄️|B2
wentylator|rzeczownik|m; D. wentylatora|urządzenie z łopatkami, które porusza powietrze|Wentylator daje przyjemny chłód.|🌀|B2
alarm|rzeczownik|m; D. alarmu|sygnał ostrzegający o niebezpieczeństwie|W banku włączył się alarm.|🚨|B1
budzik|rzeczownik|m; D. budzika|zegar, który rano dzwoni, żebyś wstał|Budzik dzwoni o szóstej.|⏰|A1
dywanik|rzeczownik|m; D. dywanika|mała, miękka tkanina kładziona na podłodze|Przy łóżku leży dywanik.|🧶|B2
materac|rzeczownik|m; D. materaca|gruba miękka warstwa, na której się śpi|Twardy materac jest dobry dla pleców.|🛏️|B2
prześcieradło|rzeczownik|n; D. prześcieradła; lm prześcieradła|płótno rozkładane na łóżku|Co tydzień zmieniam prześcieradło.|🛏️|B2
pościel|rzeczownik|ż; D. pościeli|poszewki i prześcieradła razem|Świeża pościel pachnie proszkiem.|🛏️|B2
koc|rzeczownik|m; D. koca|gruba, miękka okrywa|Przykryj się kocem.|🧣|A2
ręcznik|rzeczownik|m; D. ręcznika|tkanina do wycierania ciała|Podaj mi czysty ręcznik.|🛁|A2
wanna|rzeczownik|ż; D. wanny|duży zbiornik, w którym można się kąpać na leżąco|Leżę w wannie z pianą.|🛁|B1
prysznic|rzeczownik|m; D. prysznica|sitko, z którego leje się woda przy myciu na stojąco|Rano biorę prysznic.|🚿|A2
umywalka|rzeczownik|ż; D. umywalki|misa z kranem w łazience|Umyj ręce w umywalce.|🚰|B1
toaleta|rzeczownik|ż; D. toalety|miejsce z sedesem; ubikacja|Gdzie jest toaleta?|🚻|A1
sedes|rzeczownik|m; D. sedesu|muszla w ubikacji|Sedes trzeba regularnie czyścić.|🚽|C1
szczotka|rzeczownik|ż; D. szczotki|przedmiot z włosiem do czyszczenia lub czesania|Szczotka leży na półce.|🪥|B1
pasta do zębów|wyrażenie|ż; D. pasty do zębów|miętowa maść do mycia uzębienia|Skończyła się pasta do zębów.|🪥|A2
mydło|rzeczownik|n; D. mydła; lm mydła|kostka lub płyn do mycia rąk|Umyj ręce mydłem.|🧼|A1
szampon|rzeczownik|m; D. szamponu|płyn do mycia włosów|Ten szampon ładnie pachnie.|🧴|A2
grzebień|rzeczownik|m; D. grzebienia|przyrząd z ząbkami do czesania|Uczesz się grzebieniem.|💇|B1
`);
