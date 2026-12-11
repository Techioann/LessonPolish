/* Shared course database. The other files in the “dane” folder add their content here. */
window.KURS = {
  poziomy: [],      // levels A1–C2 with lessons
  gramatyka: [],    // grammar topics
  slownik: []       // dictionary entries
};

/* Adds a level with its lessons. */
KURS.dodajPoziom = function (poziom) { KURS.poziomy.push(poziom); };

/* Adds dictionary entries. Each line: headword|part of speech|forms|definition|example|picture|level */
KURS.dodajHasla = function (temat, tekst) {
  tekst.trim().split('\n').forEach(function (wiersz) {
    var p = wiersz.trim().split('|');
    KURS.slownik.push({ haslo: p[0], czesc: p[1], formy: p[2], definicja: p[3], przyklad: p[4], obrazek: p[5], poziom: p[6], temat: temat });
  });
};
/*
  Block types:  t = text, k = cards [picture, word, explanation], tab = table (title, headings, rows),
  d = dialogue [picture, person, line], p = examples, w = tip, u = careful, z = sentence parts [words, role, colour key]
  Exercises:  ['w', question, correct, wrong, wrong]  ['u', sentence, answer]  ['z', sentence to build]  ['pary', [[a, b]]]
  Colour keys for sentence parts: M subject, D verb, B object, C time, Ms place, N manner, W extra
*/
