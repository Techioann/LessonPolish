/* Dodatki do lekcji B2. Kolejność odpowiada kolejności lekcji w pliku b2.js. */
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.B2 = [
  { /* 1. Strona bierna */
    slowa: [['🌉', 'zbudowany', 'powstał dzięki budowniczym'], ['✍️', 'napisany', 'ktoś go napisał'], ['🔒', 'zamknięty', 'nie można wejść'], ['🧼', 'umyty', 'już czysty po wodzie i mydle'], ['💌', 'zaproszony', 'ktoś prosi go na spotkanie'], ['🍰', 'upieczony', 'wyjęty gotowy z piekarnika'], ['🖼️', 'skradziony', 'zabrany przez złodzieja'], ['🏆', 'nagrodzony', 'dostał wyróżnienie']],
    zabawa: { typ: 'wybor', tytul: 'Odwróć zdanie.', grupy: [
      { nazwa: 'Co się stało?', opcje: [['🌉', 'most'], ['📕', 'książka'], ['🪟', 'okno']] },
      { nazwa: 'Strona', opcje: [['▶️', 'czynna'], ['◀️', 'bierna']] }],
      wyniki: [
        [['👷🌉', 'Robotnicy zbudowali most.'], ['🌉👷', 'Most został zbudowany przez robotników.']],
        [['👩📕', 'Autorka napisała książkę.'], ['📕👩', 'Książka została napisana przez autorkę.']],
        [['💨🪟', 'Wiatr otworzył okno.'], ['🪟💨', 'Okno zostało otwarte przez wiatr.']]] }
  },
  { /* 2. Imiesłowy przymiotnikowe */
    slowa: [['😴', 'śpiący', 'taki, który śpi'], ['😭', 'płaczący', 'taki, który płacze'], ['⏳', 'czekający', 'taki, który czeka'], ['🐕', 'szczekający', 'taki, który szczeka'], ['📖', 'przeczytany', 'ktoś go przeczytał do końca'], ['🥔', 'ugotowany', 'ktoś go ugotował'], ['💔', 'złamany', 'ktoś lub coś go złamało'], ['🚭', 'niepalący', 'taki, który nie pali']],
    zabawa: { typ: 'sortuj', tytul: 'Imiesłów czynny czy bierny?', kosze: ['🏃 czynny', '📦 bierny'], rzeczy: [['😴', 'śpiący', 0], ['😭', 'płaczący', 0], ['⏳', 'czekający', 0], ['🎤', 'śpiewający', 0], ['📖', 'przeczytany', 1], ['🧼', 'umyty', 1], ['🔒', 'zamknięty', 1], ['🍲', 'ugotowany', 1]] }
  },
  { /* 3. Imiesłowy przysłówkowe */
    slowa: [['🚶', 'idąc', 'w czasie drogi'], ['📰', 'czytając', 'w czasie lektury'], ['🎵', 'śpiewając', 'w czasie piosenki'], ['🍽️', 'zjadłszy', 'po skończonym posiłku'], ['🏠', 'wróciwszy', 'po powrocie'], ['✅', 'skończywszy', 'po zakończeniu'], ['👀', 'patrząc', 'w czasie spoglądania'], ['🤷', 'nie wiedząc', 'bez tej wiedzy']],
    zabawa: { typ: 'wybor', tytul: 'Dwie czynności w jednym zdaniu.', grupy: [
      { nazwa: 'Czynność', opcje: [['☕', 'pić kawę i czytać'], ['🏠', 'wrócić i zasnąć'], ['🎵', 'sprzątać i śpiewać']] },
      { nazwa: 'Forma', opcje: [['1️⃣', 'dwa orzeczenia'], ['2️⃣', 'z imiesłowem']] }],
      wyniki: [
        [['☕📰', 'Piła kawę i czytała gazetę.'], ['☕📰', 'Pijąc kawę, czytała gazetę.', 'te same chwile: -ąc']],
        [['🏠😴', 'Wrócił do domu i zasnął.'], ['🏠😴', 'Wróciwszy do domu, zasnął.', 'najpierw powrót: -wszy']],
        [['🧹🎵', 'Sprzątał i śpiewał.'], ['🧹🎵', 'Sprzątając, śpiewał.', 'te same chwile: -ąc']]] }
  },
  { /* 4. Rzeczowniki odczasownikowe */
    slowa: [['📚', 'czytanie', 'od „czytać”'], ['🏊', 'pływanie', 'od „pływać”'], ['🚭', 'palenie', 'od „palić”'], ['🧼', 'mycie', 'od „myć”'], ['🎀', 'otwarcie', 'od „otworzyć”'], ['🅿️', 'parkowanie', 'od „parkować”'], ['🏛️', 'zwiedzanie', 'od „zwiedzać”'], ['🍳', 'gotowanie', 'od „gotować”']],
    zabawa: { typ: 'wybor', tytul: 'Zrób z czasownika rzeczownik.', grupy: [
      { nazwa: 'Czasownik', opcje: [['🚭', 'palić'], ['🏊', 'pływać'], ['🧼', 'myć'], ['🎀', 'otworzyć']] }],
      wyniki: [['🚭', 'Zakaz palenia.', 'palić → palenie'], ['🏊', 'Lekcje pływania.', 'pływać → pływanie'], ['🧼', 'Mycie rąk chroni zdrowie.', 'myć → mycie'], ['🎀', 'Zapraszamy na otwarcie wystawy.', 'otworzyć → otwarcie']] }
  },
  { /* 5. Formy bezosobowe */
    slowa: [['🏗️', 'zbudowano', 'ktoś to postawił'], ['🔒', 'zamknięto', 'ktoś to zamknął'], ['🔬', 'odkryto', 'ktoś to znalazł jako pierwszy'], ['✅', 'można', 'jest taka możliwość'], ['⚠️', 'trzeba', 'jest to konieczne'], ['⛔', 'nie wolno', 'jest zakazane'], ['👀', 'widać', 'da się zobaczyć'], ['👂', 'słychać', 'da się usłyszeć']],
    zabawa: { typ: 'sortuj', tytul: 'Zakaz, konieczność czy możliwość?', kosze: ['⛔ zakaz', '⚠️ konieczność', '✅ możliwość'], rzeczy: [['🚭', 'nie wolno palić', 0], ['🚫', 'zabrania się wchodzić', 0], ['📵', 'nie należy dzwonić', 0], ['💳', 'trzeba zapłacić', 1], ['🎫', 'należy skasować bilet', 1], ['⏰', 'trzeba wcześnie wstać', 1], ['📷', 'można fotografować', 2], ['🪑', 'wolno usiąść', 2]] }
  },
  { /* 6. Mowa zależna */
    slowa: [['🗣️', 'powiedzieć', 'przekazać słowami'], ['❓', 'zapytać', 'poprosić o odpowiedź'], ['💪', 'twierdzić', 'być przekonanym i to mówić'], ['😳', 'przyznać', 'potwierdzić niechętnie'], ['🙅', 'zaprzeczyć', 'powiedzieć, że to nieprawda'], ['🤞', 'zapewniać', 'chcieć kogoś przekonać'], ['➕', 'dodać', 'uzupełnić wypowiedź'], ['💡', 'poradzić', 'dać wskazówkę']],
    zabawa: { typ: 'wybor', tytul: 'Przekaż cudze słowa.', grupy: [
      { nazwa: 'Oryginał', opcje: [['🍲', '„Jestem głodny”.'], ['🕗', '„Kiedy wrócisz?”'], ['🧹', '„Posprzątaj!”'], ['🎬', '„Lubisz kino?”']] }],
      wyniki: [['🗣️', 'Powiedział, że jest głodny.', 'zdanie oznajmujące: że'], ['❓', 'Zapytał, kiedy wrócę.', 'pytanie: to samo słowo pytające'], ['🙏', 'Poprosił, żebym posprzątał.', 'polecenie: żebym'], ['🎬', 'Zapytał, czy lubię kino.', 'pytanie tak lub nie: czy']] }
  },
  { /* 7. Liczebniki zbiorowe */
    slowa: [['🧒', 'dwoje', 'o dzieciach i parze'], ['👶', 'troje', 'na przykład dzieci: trzy osoby'], ['🐶', 'pięcioro', 'na przykład szczeniąt'], ['🕐', 'półtorej', 'godziny'], ['📅', 'półtora', 'roku'], ['🍰', 'ćwierć', 'jedna z czterech części'], ['➗', 'pół', 'jedna z dwóch części'], ['🎻', 'skrzypce', 'tylko w liczbie mnogiej']],
    zabawa: { typ: 'sortuj', tytul: '„Półtora” czy „półtorej”?', kosze: ['półtora (m, n)', 'półtorej (ż)'], rzeczy: [['📅', 'roku', 0], ['🍎', 'kilograma', 0], ['📏', 'metra', 0], ['🥛', 'litra', 0], ['🕐', 'godziny', 1], ['⏱️', 'minuty', 1], ['🥄', 'łyżki', 1], ['🛣️', 'mili', 1]] }
  },
  { /* 8. Frazeologizmy */
    slowa: [['🐘', 'przesadzać', 'robić z igły widły'], ['🍞', 'bułka z masłem', 'coś bardzo łatwego'], ['🧵', 'owijać w bawełnę', 'nie mówić wprost'], ['🐱', 'kot w worku', 'rzecz kupiona bez sprawdzenia'], ['🤞', 'trzymać kciuki', 'życzyć powodzenia'], ['🧊', 'przełamać lody', 'pokonać nieśmiałość'], ['🪰', 'mieć muchy w nosie', 'być w złym humorze'], ['🚰', 'lać wodę', 'mówić bez treści']],
    zabawa: { typ: 'wybor', tytul: 'Który frazeologizm pasuje?', grupy: [
      { nazwa: 'Sytuacja', opcje: [['📝', 'łatwy egzamin'], ['🗣️', 'długa, pusta mowa'], ['😠', 'zły humor szefa'], ['🍀', 'ktoś ma ważny dzień']] }],
      wyniki: [['🍞🧈', 'Ten egzamin to bułka z masłem.'], ['🚰', 'On tylko leje wodę.'], ['🪰👃', 'Szef ma dziś muchy w nosie.'], ['🤞', 'Trzymam za ciebie kciuki!']] }
  },
  { /* 9. Argumentowanie */
    slowa: [['🚩', 'teza', 'zdanie, którego bronimy'], ['🧱', 'argument', 'uzasadnienie tezy'], ['🔎', 'przykład', 'konkretny dowód'], ['🔄', 'kontrargument', 'zdanie przeciwne'], ['🏁', 'wniosek', 'to, co wynika na końcu'], ['🤝', 'zgoda', 'to samo zdanie co rozmówca'], ['🙅', 'sprzeciw', 'brak zgody'], ['⚖️', 'kompromis', 'rozwiązanie pośrednie']],
    zabawa: { typ: 'sortuj', tytul: 'Do której części rozprawki pasuje zwrot?', kosze: ['🚪 wstęp', '🧱 argumenty', '🏁 zakończenie'], rzeczy: [['🤔', 'Warto się zastanowić, czy…', 0], ['💬', 'Uważam, że…', 0], ['1️⃣', 'Po pierwsze,', 1], ['➕', 'Ponadto', 1], ['🔎', 'Świadczy o tym fakt, że…', 1], ['📌', 'Reasumując,', 2], ['✅', 'Z tego wynika, że…', 2], ['🎯', 'Podsumowując,', 2]] }
  },
  { /* 10. Środowisko i społeczeństwo */
    slowa: [['♻️', 'recykling', 'ponowne wykorzystanie odpadów'], ['🌫️', 'smog', 'zanieczyszczone powietrze'], ['🌡️', 'ocieplenie klimatu', 'wzrost temperatury na Ziemi'], ['⚡', 'energia odnawialna', 'ze słońca, wiatru i wody'], ['🗳️', 'wybory', 'głosowanie obywateli'], ['🤲', 'wolontariat', 'pomoc bez zapłaty'], ['🏛️', 'samorząd', 'władze gminy lub miasta'], ['🚲', 'ścieżka rowerowa', 'droga dla rowerów']],
    zabawa: { typ: 'sortuj', tytul: 'Posegreguj odpady.', kosze: ['🟦 papier', '🟨 metale i plastik', '🟩 szkło', '🟫 bio'], rzeczy: [['📰', 'gazeta', 0], ['📦', 'karton', 0], ['🥫', 'puszka', 1], ['🧴', 'plastikowa butelka', 1], ['🏺', 'słoik', 2], ['🍾', 'szklana butelka', 2], ['🍌', 'skórka od banana', 3], ['🍎', 'ogryzek', 3]] }
  }
];
