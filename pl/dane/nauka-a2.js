/* Dodatki do lekcji A2. Kolejność odpowiada kolejności lekcji w pliku a2.js. */
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.A2 = [
  { /* 1. Czas przeszły */
    slowa: [['⏪', 'wczoraj', 'w dniu przed dzisiejszym'], ['🎬', 'kino', 'tu oglądamy filmy'], ['📖', 'czytałem', 'mówi mężczyzna o czytaniu wczoraj'], ['🍽️', 'jadłam', 'mówi kobieta o jedzeniu wczoraj'], ['🚶', 'szedł', 'on w drodze, dawniej'], ['😴', 'spali', 'oni i sen w nocy, wczoraj'], ['⚽', 'grali', 'oni i piłka, wczoraj'], ['🕗', 'wcześnie', 'przed zwykłą porą']],
    zabawa: { typ: 'wybor', tytul: 'Maszyna czasu: kto to zrobił wczoraj?', grupy: [
      { nazwa: 'Kto?', opcje: [['🙋‍♂️', 'ja (mężczyzna)'], ['🙋‍♀️', 'ja (kobieta)'], ['👨', 'on'], ['👩', 'ona'], ['👬', 'oni'], ['👭', 'one']] },
      { nazwa: 'Co?', opcje: [['🏠', 'być w domu'], ['📖', 'czytać'], ['🚶', 'iść do parku']] }],
      wyniki: [
        [['🙋‍♂️🏠', 'Byłem w domu.'], ['🙋‍♂️📖', 'Czytałem.'], ['🙋‍♂️🚶', 'Szedłem do parku.']],
        [['🙋‍♀️🏠', 'Byłam w domu.'], ['🙋‍♀️📖', 'Czytałam.'], ['🙋‍♀️🚶', 'Szłam do parku.']],
        [['👨🏠', 'On był w domu.'], ['👨📖', 'On czytał.'], ['👨🚶', 'On szedł do parku.']],
        [['👩🏠', 'Ona była w domu.'], ['👩📖', 'Ona czytała.'], ['👩🚶', 'Ona szła do parku.']],
        [['👬🏠', 'Oni byli w domu.'], ['👬📖', 'Oni czytali.'], ['👬🚶', 'Oni szli do parku.']],
        [['👭🏠', 'One były w domu.'], ['👭📖', 'One czytały.'], ['👭🚶', 'One szły do parku.']]] }
  },
  { /* 2. Aspekt */
    slowa: [['🔄', 'robić', 'czynność trwa lub się powtarza'], ['✅', 'zrobić', 'czynność skończona'], ['✍️', 'pisać', 'niedokonany: długo, często'], ['📨', 'napisać', 'dokonany: list gotowy'], ['🥤', 'pić', 'niedokonany'], ['🥛', 'wypić', 'dokonany: szklanka pusta'], ['🛒', 'kupować', 'niedokonany'], ['🛍️', 'kupić', 'dokonany: zakupy w torbie']],
    zabawa: { typ: 'sortuj', tytul: 'Niedokonany czy dokonany?', kosze: ['🔄 niedokonany', '✅ dokonany'], rzeczy: [['📖', 'czytać', 0], ['📚', 'przeczytać', 1], ['🍳', 'gotować', 0], ['🍲', 'ugotować', 1], ['🎁', 'dawać', 0], ['🤲', 'dać', 1], ['🚪', 'otwierać', 0], ['🔓', 'otworzyć', 1], ['👀', 'widzieć', 0], ['🔭', 'zobaczyć', 1]] }
  },
  { /* 3. Czas przyszły */
    slowa: [['⏩', 'jutro', 'dzień po dzisiejszym'], ['📆', 'za tydzień', 'po siedmiu dniach'], ['🎂', 'upiekę', 'ciasto będzie gotowe'], ['🎬', 'będziemy oglądać', 'my i film, później'], ['💼', 'będę pracować', 'ja i praca, później'], ['📱', 'zadzwonię', 'telefon ode mnie, później'], ['🧳', 'pojadę', 'wyruszę w drogę'], ['🛌', 'będę odpoczywać', 'czas wolny przede mną']],
    zabawa: { typ: 'wybor', tytul: 'Oś czasu: ta sama czynność w trzech czasach.', grupy: [
      { nazwa: 'Czynność', opcje: [['📖', 'czytać książkę'], ['🍰', 'piec ciasto'], ['✉️', 'pisać list']] },
      { nazwa: 'Czas', opcje: [['⏪', 'wczoraj'], ['▶️', 'teraz'], ['⏩', 'jutro (trwa)'], ['🏁', 'jutro (skończę)']] }],
      wyniki: [
        [['📖⏪', 'Wczoraj czytałem książkę.', 'przeszły, niedokonany; mówi mężczyzna (kobieta: -łam)'], ['📖▶️', 'Teraz czytam książkę.', 'teraźniejszy'], ['📖⏩', 'Jutro będę czytać książkę.', 'przyszły złożony'], ['📖🏁', 'Jutro przeczytam książkę.', 'przyszły prosty — do końca']],
        [['🍰⏪', 'Wczoraj piekłem ciasto.', 'przeszły, niedokonany; mówi mężczyzna (kobieta: -łam)'], ['🍰▶️', 'Teraz piekę ciasto.', 'teraźniejszy'], ['🍰⏩', 'Jutro będę piec ciasto.', 'przyszły złożony'], ['🍰🏁', 'Jutro upiekę ciasto.', 'przyszły prosty — do końca']],
        [['✉️⏪', 'Wczoraj pisałem list.', 'przeszły, niedokonany; mówi mężczyzna (kobieta: -łam)'], ['✉️▶️', 'Teraz piszę list.', 'teraźniejszy'], ['✉️⏩', 'Jutro będę pisać list.', 'przyszły złożony'], ['✉️🏁', 'Jutro napiszę list.', 'przyszły prosty — do końca']]] }
  },
  { /* 4. Dopełniacz */
    slowa: [['🍋', 'cytryna', 'herbata bez cytryny'], ['🍬', 'cukier', 'kawa bez cukru'], ['🔑', 'klucz', 'szukam klucza'], ['🥤', 'szklanka wody', 'tyle, ile mieści szklanka'], ['🍎', 'kilo jabłek', 'ilość owoców'], ['🎁', 'prezent dla taty', 'podarunek'], ['👨‍👩‍👧', 'dużo ludzi', 'tłum'], ['🚫', 'nie mam', 'po tym stoi dopełniacz']],
    zabawa: { typ: 'wybor', tytul: 'Mam czy nie mam?', grupy: [
      { nazwa: 'Co?', opcje: [['🚗', 'samochód'], ['🚲', 'rower'], ['📖', 'książka'], ['🐈', 'kot']] },
      { nazwa: 'Ile?', opcje: [['1️⃣', 'jeden'], ['🚫', 'wcale'], ['🔢', 'dużo']] }],
      wyniki: [
        [['🚗', 'Mam samochód.', 'biernik'], ['🚫🚗', 'Nie mam samochodu.', 'dopełniacz'], ['🚗🚗🚗', 'Mam dużo samochodów.', 'dopełniacz liczby mnogiej']],
        [['🚲', 'Mam rower.', 'biernik'], ['🚫🚲', 'Nie mam roweru.', 'dopełniacz'], ['🚲🚲🚲', 'Mam dużo rowerów.', 'dopełniacz liczby mnogiej']],
        [['📖', 'Mam książkę.', 'biernik'], ['🚫📖', 'Nie mam książki.', 'dopełniacz'], ['📚📚📚', 'Mam dużo książek.', 'dopełniacz liczby mnogiej']],
        [['🐈', 'Mam kota.', 'biernik'], ['🚫🐈', 'Nie mam kota.', 'dopełniacz'], ['🐈🐈🐈', 'Mam dużo kotów.', 'dopełniacz liczby mnogiej']]] }
  },
  { /* 5. Narzędnik */
    slowa: [['🖊️', 'długopis', 'piszę długopisem'], ['🔪', 'nóż', 'kroję nożem'], ['🥄', 'łyżka', 'jem łyżką'], ['🚆', 'pociąg', 'jadę pociągiem'], ['⚽', 'sport', 'interesuję się sportem'], ['🔦', 'latarka', 'świecę latarką'], ['🐕', 'pies', 'idę z psem'], ['🍋', 'cytryna', 'herbata z cytryną']],
    zabawa: { typ: 'wybor', tytul: 'Czym jedziesz i z kim?', grupy: [
      { nazwa: 'Czym?', opcje: [['🚌', 'autobus'], ['🚆', 'pociąg'], ['🚲', 'rower'], ['✈️', 'samolot']] },
      { nazwa: 'Z kim?', opcje: [['👩', 'mama'], ['👦', 'brat'], ['👶', 'dzieci']] }],
      wyniki: [
        [['🚌👩', 'Jadę autobusem z mamą.'], ['🚌👦', 'Jadę autobusem z bratem.'], ['🚌👶', 'Jadę autobusem z dziećmi.']],
        [['🚆👩', 'Jadę pociągiem z mamą.'], ['🚆👦', 'Jadę pociągiem z bratem.'], ['🚆👶', 'Jadę pociągiem z dziećmi.']],
        [['🚲👩', 'Jadę rowerem z mamą.'], ['🚲👦', 'Jadę rowerem z bratem.'], ['🚲👶', 'Jadę rowerem z dziećmi.']],
        [['✈️👩', 'Lecę samolotem z mamą.', 'W powietrzu nie „jedziemy”, tylko „lecimy”.'], ['✈️👦', 'Lecę samolotem z bratem.'], ['✈️👶', 'Lecę samolotem z dziećmi.']]] }
  },
  { /* 6. Celownik */
    slowa: [['🎁', 'dawać', 'daję komu? co?'], ['🆘', 'pomagać', 'pomagam komu?'], ['🙏', 'dziękować', 'dziękuję komu?'], ['👩', 'mamie', 'celownik od „mama”'], ['👴', 'dziadkowi', 'celownik od „dziadek”'], ['👶', 'dziecku', 'celownik od „dziecko”'], ['🐕', 'psu', 'celownik od „pies”'], ['🥶', 'zimno mi', 'czuję chłód']],
    zabawa: { typ: 'wybor', tytul: 'Komu dasz prezent?', grupy: [
      { nazwa: 'Co dajesz?', opcje: [['💐', 'kwiaty'], ['📖', 'książka'], ['🍫', 'czekolada']] },
      { nazwa: 'Komu?', opcje: [['👩', 'mama'], ['👨', 'tata'], ['👶', 'dziecko'], ['👫', 'rodzice']] }],
      wyniki: [
        [['💐👩', 'Daję kwiaty mamie.'], ['💐👨', 'Daję kwiaty tacie.'], ['💐👶', 'Daję kwiaty dziecku.'], ['💐👫', 'Daję kwiaty rodzicom.']],
        [['📖👩', 'Daję książkę mamie.'], ['📖👨', 'Daję książkę tacie.'], ['📖👶', 'Daję książkę dziecku.'], ['📖👫', 'Daję książkę rodzicom.']],
        [['🍫👩', 'Daję czekoladę mamie.'], ['🍫👨', 'Daję czekoladę tacie.'], ['🍫👶', 'Daję czekoladę dziecku.'], ['🍫👫', 'Daję czekoladę rodzicom.']]] }
  },
  { /* 7. Stopniowanie */
    slowa: [['🐘', 'największy', 'żaden inny go nie przerasta'], ['🐭', 'mniejszy', 'nie tak duży jak inny'], ['🥇', 'najlepszy', 'na pierwszym miejscu'], ['📈', 'więcej', 'większa ilość'], ['📉', 'mniej', 'mniejsza ilość'], ['🚀', 'szybciej', 'w krótszym czasie'], ['🐢', 'wolniej', 'w dłuższym czasie'], ['💎', 'droższy', 'kosztuje więcej']],
    zabawa: { typ: 'wybor', tytul: 'Porównywarka.', grupy: [
      { nazwa: 'Cecha', opcje: [['📏', 'duży'], ['⚡', 'szybki'], ['💰', 'drogi']] },
      { nazwa: 'Stopień', opcje: [['1️⃣', 'równy'], ['2️⃣', 'wyższy'], ['3️⃣', 'najwyższy']] }],
      wyniki: [
        [['🐕', 'Pies jest duży.'], ['🐎 > 🐕', 'Koń jest większy niż pies.'], ['🐘', 'Słoń jest największy.']],
        [['🚲', 'Rower jest szybki.'], ['🚗 > 🚲', 'Samochód jest szybszy niż rower.'], ['✈️', 'Samolot jest najszybszy.']],
        [['📱', 'Telefon jest drogi.'], ['🚗 > 📱', 'Samochód jest droższy niż telefon.'], ['🏠', 'Dom jest najdroższy.']]] }
  },
  { /* 8. Tryb rozkazujący */
    slowa: [['🪟', 'Zamknij okno!', 'prośba, gdy wieje'], ['🤫', 'Bądź cicho!', 'prośba o ciszę'], ['🚭', 'Nie pal!', 'zakaz'], ['🪑', 'Proszę usiąść.', 'grzeczne zaproszenie'], ['📖', 'Czytaj!', 'polecenie do jednej osoby'], ['🚶', 'Chodźmy!', 'ruszamy razem'], ['🤲', 'Weź to!', 'od „wziąć”'], ['🍰', 'Poczęstuj się!', 'zachęta do jedzenia']],
    zabawa: { typ: 'wybor', tytul: 'Do kogo mówisz?', grupy: [
      { nazwa: 'Polecenie', opcje: [['📖', 'czytać'], ['🪑', 'usiąść'], ['🚪', 'wejść']] },
      { nazwa: 'Do kogo?', opcje: [['🧒', 'ty'], ['👫', 'my'], ['👥', 'wy'], ['🎩', 'pan']] }],
      wyniki: [
        [['🧒📖', 'Czytaj!'], ['👫📖', 'Czytajmy!'], ['👥📖', 'Czytajcie!'], ['🎩📖', 'Proszę przeczytać.']],
        [['🧒🪑', 'Usiądź!'], ['👫🪑', 'Usiądźmy!'], ['👥🪑', 'Usiądźcie!'], ['🎩🪑', 'Proszę usiąść.']],
        [['🧒🚪', 'Wejdź!'], ['👫🚪', 'Wejdźmy!'], ['👥🚪', 'Wejdźcie!'], ['🎩🚪', 'Proszę wejść.']]] }
  },
  { /* 9. Ciało i zdrowie */
    slowa: [['👁️', 'oko', 'nim widzimy'], ['👂', 'ucho', 'nim słyszymy'], ['👃', 'nos', 'czuje zapachy'], ['👄', 'usta', 'nimi mówimy'], ['🦷', 'ząb', 'nim gryziemy'], ['✋', 'ręka', 'nią chwytamy'], ['🦵', 'noga', 'na niej chodzimy'], ['❤️', 'serce', 'pompuje krew'], ['🤒', 'gorączka', 'za wysoka temperatura'], ['💊', 'lekarstwo', 'pomaga wyzdrowieć']],
    zabawa: { typ: 'wybor', tytul: 'U lekarza: co cię boli?', grupy: [
      { nazwa: 'Kliknij bolące miejsce', opcje: [['🗣️', 'głowa'], ['🦷', 'ząb'], ['👂', 'ucho'], ['🧣', 'gardło'], ['🤰', 'brzuch'], ['🦵', 'nogi'], ['👁️', 'oczy']] }],
      wyniki: [['🤕', 'Boli mnie głowa.', 'jedna rzecz: boli'], ['🦷', 'Boli mnie ząb.', 'jedna rzecz: boli'], ['👂', 'Boli mnie ucho.', 'jedna rzecz: boli'], ['🧣', 'Boli mnie gardło.', 'jedna rzecz: boli'], ['🤢', 'Boli mnie brzuch.', 'jedna rzecz: boli'], ['🦵🦵', 'Bolą mnie nogi.', 'liczba mnoga: bolą'], ['👁️👁️', 'Bolą mnie oczy.', 'liczba mnoga: bolą']] }
  },
  { /* 10. Zakupy i ubrania */
    slowa: [['👕', 'koszulka', 'lekkie ubranie na górę'], ['👔', 'koszula', 'z kołnierzem'], ['👖', 'spodnie', 'na nogi'], ['👗', 'sukienka', 'jedna część, damska'], ['🧥', 'płaszcz', 'długie okrycie'], ['🧣', 'szalik', 'na szyję'], ['🧤', 'rękawiczki', 'na dłonie'], ['👟', 'buty', 'na stopy']],
    zabawa: { typ: 'koszyk', tytul: 'Sklep z ubraniami: włóż do koszyka i zapłać.', towary: [['👕', 'koszulkę', 35], ['👔', 'koszulę', 89], ['👖', 'spodnie', 124], ['👗', 'sukienkę', 152], ['🧣', 'szalik', 43], ['👟', 'buty', 212]] }
  },
  { /* 11. Ruch */
    slowa: [['🚶', 'iść', 'pieszo, teraz, w jedną stronę'], ['🚗', 'jechać', 'pojazdem, teraz'], ['✈️', 'lecieć', 'w powietrzu'], ['⛵', 'płynąć', 'po wodzie'], ['🏃', 'biec', 'bardzo szybko na nogach'], ['🎫', 'bilet', 'dokument przejazdu'], ['🧳', 'bagaż', 'rzeczy w podróży'], ['🏨', 'hotel', 'nocleg w podróży']],
    zabawa: { typ: 'wybor', tytul: 'Jak się poruszasz?', grupy: [
      { nazwa: 'Sposób', opcje: [['🚶', 'pieszo'], ['🚗', 'pojazdem'], ['✈️', 'samolotem'], ['🏊', 'w wodzie']] },
      { nazwa: 'Kiedy?', opcje: [['➡️', 'teraz'], ['🔁', 'w każdy wtorek']] }],
      wyniki: [
        [['🚶➡️', 'Teraz idę do szkoły.'], ['🚶🔁', 'W każdy wtorek chodzę do szkoły.']],
        [['🚗➡️', 'Teraz jadę do pracy.'], ['🚗🔁', 'W każdy wtorek jeżdżę do pracy.']],
        [['✈️➡️', 'Teraz lecę do Gdańska.'], ['✈️🔁', 'W każdy wtorek latam do Gdańska.']],
        [['🏊➡️', 'Teraz płynę do brzegu.'], ['🏊🔁', 'W każdy wtorek pływam w basenie.']]] }
  },
  { /* 12. Pogoda */
    slowa: [['☀️', 'słońce', 'świeci na niebie'], ['☁️', 'chmura', 'zakrywa niebo'], ['🌧️', 'deszcz', 'woda z nieba'], ['❄️', 'śnieg', 'białe płatki'], ['⛈️', 'burza', 'błyska się i grzmi'], ['💨', 'wiatr', 'ruch powietrza'], ['🌫️', 'mgła', 'słabo widać'], ['🌈', 'tęcza', 'kolorowy łuk']],
    zabawa: { typ: 'wybor', tytul: 'Prognoza pogody: wybierz niebo.', grupy: [
      { nazwa: 'Niebo', opcje: [['☀️', 'słońce'], ['☁️', 'chmury'], ['🌧️', 'deszcz'], ['❄️', 'śnieg'], ['💨', 'wiatr']] },
      { nazwa: 'Dzień', opcje: [['📍', 'dzisiaj'], ['⏩', 'jutro']] }],
      wyniki: [
        [['😎', 'Dzisiaj świeci słońce.', 'Weź okulary!'], ['🌞', 'Jutro będzie świecić słońce.']],
        [['☁️', 'Dzisiaj jest pochmurno.'], ['☁️', 'Jutro będzie pochmurno.']],
        [['☔', 'Dzisiaj pada deszcz.', 'Weź parasol!'], ['☔', 'Jutro będzie padać deszcz.']],
        [['⛄', 'Dzisiaj pada śnieg.', 'Można ulepić bałwana.'], ['⛄', 'Jutro będzie padać śnieg.']],
        [['🍃', 'Dzisiaj wieje wiatr.'], ['🍃', 'Jutro będzie wiać wiatr.']]] }
  }
];
