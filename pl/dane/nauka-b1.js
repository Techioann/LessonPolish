/* Dodatki do lekcji B1. Kolejność odpowiada kolejności lekcji w pliku b1.js. */
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.B1 = [
  { /* 1. Tryb przypuszczający */
    slowa: [['💭', 'marzenie', 'coś, czego bardzo pragniesz'], ['💰', 'wygrana', 'nagroda zdobyta w grze'], ['🎹', 'pianino', 'instrument z klawiszami'], ['🏝️', 'wyspa', 'ląd otoczony wodą'], ['💡', 'rada', 'podpowiedź, co zrobić'], ['🙏', 'prośba', 'grzeczne pytanie o pomoc'], ['❔', 'warunek', 'coś, od czego zależy skutek'], ['🎁', 'życzenie', 'to, czego komuś lub sobie chcemy']],
    zabawa: { typ: 'wybor', tytul: 'Co by było, gdyby…?', grupy: [
      { nazwa: 'Gdyby…', opcje: [['💰', 'milion'], ['⏰', 'czas'], ['🕊️', 'skrzydła']] },
      { nazwa: 'Kto mówi?', opcje: [['👨', 'mężczyzna'], ['👩', 'kobieta']] }],
      wyniki: [
        [['💰🏠', 'Gdybym miał milion, kupiłbym dom.'], ['💰🏠', 'Gdybym miała milion, kupiłabym dom.']],
        [['⏰📚', 'Gdybym miał czas, czytałbym więcej.'], ['⏰📚', 'Gdybym miała czas, czytałabym więcej.']],
        [['🕊️☁️', 'Gdybym miał skrzydła, poleciałbym do chmur.'], ['🕊️☁️', 'Gdybym miała skrzydła, poleciałabym do chmur.']]] }
  },
  { /* 2. Liczba mnoga męskoosobowa */
    slowa: [['🎓', 'studenci', 'liczba mnoga od „student”'], ['🎩', 'panowie', 'liczba mnoga od „pan”'], ['👦', 'chłopcy', 'liczba mnoga od „chłopiec”'], ['👨‍🏫', 'nauczyciele', 'uczą w szkole'], ['👨‍⚕️', 'lekarze', 'leczą ludzi'], ['👨‍🌾', 'rolnicy', 'pracują na polu'], ['👨‍🚒', 'strażacy', 'gaszą pożary'], ['🧑‍🍳', 'kucharze', 'gotują w restauracji']],
    zabawa: { typ: 'sortuj', tytul: '„Ci” czy „te”? Posortuj grupy.', kosze: ['ci 👨', 'te 👩🐕'], rzeczy: [['🎓', 'studenci', 0], ['🎩', 'panowie', 0], ['👨‍👩‍👦', 'rodzice', 0], ['👨‍🚒', 'strażacy', 0], ['👩', 'kobiety', 1], ['🧒', 'dzieci', 1], ['🐕', 'psy', 1], ['🌳', 'drzewa', 1], ['🚗', 'samochody', 1]] }
  },
  { /* 3. Liczebniki z rzeczownikami */
    slowa: [['1️⃣', 'jeden', 'z mianownikiem liczby pojedynczej'], ['2️⃣', 'dwa', 'rodzaj męski i nijaki'], ['👭', 'dwie', 'rodzaj żeński'], ['👬', 'dwaj', 'dwóch mężczyzn jako podmiot'], ['5️⃣', 'pięć', 'po nim dopełniacz liczby mnogiej'], ['🧒', 'dwoje', 'liczebnik zbiorowy, np. dzieci'], ['🔢', 'liczebnik', 'wyraz określający liczbę'], ['➕', 'razem', 'wszyscy lub wszystko łącznie']],
    zabawa: { typ: 'wybor', tytul: 'Policz: liczba i rzecz.', grupy: [
      { nazwa: 'Co liczysz?', opcje: [['🐈', 'kot'], ['💡', 'lampa'], ['🪟', 'okno']] },
      { nazwa: 'Ile?', opcje: [['1️⃣', '1'], ['2️⃣', '2'], ['5️⃣', '5']] }],
      wyniki: [
        [['🐈', 'Jeden kot śpi.'], ['🐈🐈', 'Dwa koty śpią.'], ['🐈🐈🐈🐈🐈', 'Pięć kotów śpi.', 'czasownik w liczbie pojedynczej']],
        [['💡', 'Jedna lampa świeci.'], ['💡💡', 'Dwie lampy świecą.'], ['💡💡💡💡💡', 'Pięć lamp świeci.', 'czasownik w liczbie pojedynczej']],
        [['🪟', 'Jedno okno jest otwarte.'], ['🪟🪟', 'Dwa okna są otwarte.'], ['🪟🪟🪟🪟🪟', 'Pięć okien jest otwartych.', 'dopełniacz: okien otwartych']]] }
  },
  { /* 4. Zaimki */
    slowa: [['🙋', 'mnie', 'dopełniacz i biernik od „ja”'], ['👉', 'ciebie', 'dopełniacz i biernik od „ty”'], ['👨', 'niego', 'po przyimku, o mężczyźnie'], ['👩', 'nią', 'z kim? o kobiecie'], ['👫', 'nami', 'z kim? o nas'], ['👥', 'nich', 'po przyimku, o grupie'], ['🪞', 'się', 'czynność wraca do wykonawcy'], ['🎒', 'swój', 'należy do wykonawcy czynności']],
    zabawa: { typ: 'wybor', tytul: 'Zastąp imię zaimkiem.', grupy: [
      { nazwa: 'O kim?', opcje: [['👨', 'Adam'], ['👩', 'Ewa'], ['👫', 'Adam i Ewa']] },
      { nazwa: 'Zdanie', opcje: [['🎁', 'prezent dla…'], ['🚶', 'idę z…'], ['👁️', 'widzę…']] }],
      wyniki: [
        [['🎁👨', 'To prezent dla niego.'], ['🚶👨', 'Idę z nim.'], ['👁️👨', 'Widzę go.']],
        [['🎁👩', 'To prezent dla niej.'], ['🚶👩', 'Idę z nią.'], ['👁️👩', 'Widzę ją.']],
        [['🎁👫', 'To prezent dla nich.'], ['🚶👫', 'Idę z nimi.'], ['👁️👫', 'Widzę ich.']]] }
  },
  { /* 5. Spójniki */
    slowa: [['➕', 'oraz', 'łączy, bez przecinka'], ['🔀', 'albo', 'daje wybór'], ['↔️', 'jednak', 'wprowadza przeciwieństwo'], ['❓', 'ponieważ', 'wprowadza przyczynę'], ['➡️', 'dlatego', 'wprowadza skutek'], ['⏳', 'dopóki', 'przez cały czas, kiedy'], ['🎯', 'żeby', 'wprowadza cel'], ['☂️', 'chociaż', 'mimo że']],
    zabawa: { typ: 'sortuj', tytul: 'Przecinek przed spójnikiem: tak czy nie?', kosze: ['✂️ przecinek', '🚫 bez przecinka'], rzeczy: [['⛓️', 'ale', 0], ['❓', 'bo', 0], ['🎯', 'żeby', 0], ['☂️', 'chociaż', 0], ['➡️', 'więc', 0], ['➕', 'i', 1], ['🔗', 'oraz', 1], ['🔀', 'albo', 1], ['🔁', 'lub', 1]] }
  },
  { /* 6. Który */
    slowa: [['🎸', 'gitara', 'instrument ze strunami'], ['🏘️', 'sąsiad', 'mieszka obok'], ['🎞️', 'film', 'oglądamy go w kinie'], ['🖊️', 'długopis', 'to, którym piszemy'], ['🏙️', 'miasto', 'to, w którym są ulice'], ['👩‍💼', 'architektka', 'kobieta, która projektuje budynki'], ['🧳', 'turyści', 'ludzie, którzy zwiedzają'], ['⛲', 'rynek', 'główny plac, przy którym stoją kamienice']],
    zabawa: { typ: 'wybor', tytul: 'Dopasuj formę „który”.', grupy: [
      { nazwa: 'Opisywane słowo', opcje: [['👦', 'chłopak'], ['👧', 'dziewczyna'], ['👶', 'dziecko']] },
      { nazwa: 'Rola w zdaniu', opcje: [['🗣️', 'kto śpiewa?'], ['👁️', 'kogo znam?'], ['🆘', 'komu pomagam?']] }],
      wyniki: [
        [['👦🎤', 'To chłopak, który śpiewa.', 'mianownik'], ['👦👁️', 'To chłopak, którego znam.', 'biernik'], ['👦🆘', 'To chłopak, któremu pomagam.', 'celownik']],
        [['👧🎤', 'To dziewczyna, która śpiewa.', 'mianownik'], ['👧👁️', 'To dziewczyna, którą znam.', 'biernik'], ['👧🆘', 'To dziewczyna, której pomagam.', 'celownik']],
        [['👶🎤', 'To dziecko, które śpiewa.', 'mianownik'], ['👶👁️', 'To dziecko, które znam.', 'biernik'], ['👶🆘', 'To dziecko, któremu pomagam.', 'celownik']]] }
  },
  { /* 7. Praca */
    slowa: [['📄', 'życiorys', 'spis wykształcenia i doświadczenia'], ['🤝', 'rozmowa kwalifikacyjna', 'spotkanie z pracodawcą'], ['📑', 'umowa', 'dokument z warunkami pracy'], ['💶', 'wynagrodzenie', 'pieniądze za pracę'], ['🏖️', 'urlop', 'płatny czas wolny'], ['📈', 'awans', 'wyższe stanowisko'], ['⏰', 'punktualność', 'przychodzenie na czas'], ['👔', 'szef', 'osoba, która kieruje']],
    zabawa: { typ: 'wybor', tytul: 'Rozmowa o pracę: jak odpowiesz?', grupy: [
      { nazwa: 'Pytanie rekrutera', opcje: [['🧰', 'Co pan umie?'], ['💪', 'Jakie są pana mocne strony?'], ['📅', 'Od kiedy może pan pracować?']] }],
      wyniki: [['🧰', 'Znam dobrze programy graficzne.', 'konkretna umiejętność'], ['💪', 'Jestem sumienny i samodzielny.', 'cechy w mianowniku'], ['📅', 'Mogę zacząć od pierwszego marca.', '„od” + dopełniacz']] }
  },
  { /* 8. List formalny */
    slowa: [['✉️', 'list', 'pismo wysyłane do kogoś'], ['📍', 'adresat', 'ten, do kogo piszesz'], ['🧾', 'faktura', 'dokument sprzedaży'], ['📎', 'załącznik', 'dodatkowy dokument do listu'], ['✍️', 'podpis', 'imię i nazwisko napisane ręcznie'], ['🗓️', 'data', 'dzień, miesiąc i rok'], ['🎩', 'zwrot grzecznościowy', 'na przykład „Szanowna Pani”'], ['📮', 'skrzynka pocztowa', 'tu wrzucamy listy']],
    zabawa: { typ: 'sortuj', tytul: 'Formalnie czy swobodnie?', kosze: ['🎩 formalnie', '🧢 swobodnie'], rzeczy: [['✉️', 'Szanowny Panie,', 0], ['🖋️', 'Z poważaniem', 0], ['📄', 'Uprzejmie proszę', 0], ['📎', 'W załączniku przesyłam', 0], ['👋', 'Hej!', 1], ['😘', 'Buziaki', 1], ['🤙', 'Na razie!', 1], ['🙂', 'Co tam?', 1]] }
  },
  { /* 9. Ruch z przedrostkami */
    slowa: [['🛬', 'przylecieć', 'dotrzeć samolotem'], ['🛫', 'odlecieć', 'oddalić się samolotem'], ['🚪', 'wejść', 'ruszyć do środka'], ['🏃', 'wyjść', 'ruszyć na zewnątrz'], ['🌉', 'przejść', 'pokonać drogę przez coś'], ['🔄', 'obejść', 'pójść dookoła'], ['🏁', 'dojechać', 'dotrzeć pojazdem do celu'], ['🤏', 'podejść', 'zbliżyć się']],
    zabawa: { typ: 'wybor', tytul: 'Przedrostek zmienia kierunek.', grupy: [
      { nazwa: 'Wybierz przedrostek', opcje: [['➡️', 'przy-'], ['⬅️', 'od-'], ['⬇️', 'we-'], ['⬆️', 'wy-'], ['↔️', 'prze-'], ['🔄', 'ob-']] }],
      wyniki: [['🚶🏠', 'Przyszedłem do domu.', 'dotarłem do celu'], ['🏠🚶', 'Odszedłem od okna.', 'oddaliłem się'], ['🚶🚪', 'Wszedłem do sklepu.', 'do środka'], ['🚪🚶', 'Wyszedłem ze sklepu.', 'na zewnątrz'], ['🚶🌉', 'Przeszedłem przez most.', 'na drugą stronę'], ['🚶⛲', 'Obszedłem fontannę.', 'dookoła']] }
  },
  { /* 10. Media */
    slowa: [['💻', 'komputer', 'urządzenie do pracy i nauki'], ['📱', 'telefon', 'dzwonimy z niego'], ['🌐', 'strona internetowa', 'miejsce w sieci'], ['🔑', 'hasło', 'tajny ciąg znaków'], ['📧', 'poczta elektroniczna', 'listy w sieci'], ['📰', 'gazeta', 'drukowane wiadomości'], ['📻', 'radio', 'słuchamy w nim audycji'], ['📺', 'telewizor', 'oglądamy na nim programy']],
    zabawa: { typ: 'wybor', tytul: 'Co robisz w sieci?', grupy: [
      { nazwa: 'Czynność', opcje: [['🔑', 'zalogować się'], ['⬇️', 'pobrać'], ['📤', 'udostępnić'], ['🗑️', 'usunąć'], ['🔍', 'wyszukać']] }],
      wyniki: [['🔑💻', 'Loguję się na swoje konto.'], ['⬇️📄', 'Pobieram plik.'], ['📤🖼️', 'Udostępniam zdjęcie znajomym.'], ['🗑️📧', 'Usuwam starą wiadomość.'], ['🔍🌐', 'Wyszukuję informacje o pogodzie.']] }
  }
];
