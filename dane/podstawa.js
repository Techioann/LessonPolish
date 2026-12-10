/* Wspólna baza danych kursu. Pozostałe pliki z folderu „dane” dopisują tu swoje treści. */
window.KURS = {
  poziomy: [],      // poziomy A1–C2 wraz z lekcjami
  gramatyka: [],    // tematy tablic gramatycznych
  slownik: []       // hasła słownika
};

/* Dodanie poziomu z lekcjami. */
KURS.dodajPoziom = function (poziom) { KURS.poziomy.push(poziom); };

/* Dodanie haseł słownika. Każdy wiersz: hasło|część mowy|formy|definicja|przykład|obrazek|poziom */
KURS.dodajHasla = function (temat, tekst) {
  tekst.trim().split('\n').forEach(function (wiersz) {
    var p = wiersz.trim().split('|');
    KURS.slownik.push({ haslo: p[0], czesc: p[1], formy: p[2], definicja: p[3], przyklad: p[4], obrazek: p[5], poziom: p[6], temat: temat });
  });
};
