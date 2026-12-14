/*
  Kolejność lekcji (wersja 2).
  Liczby to numery lekcji w plikach a1.js, a2.js… (od zera). Lekcje i ich dodatki
  (KURS.nauka) przestawiamy razem, a zapisane postępy przenosi skrypt/aplikacja.js.

  A1: „Kolory i przymiotniki” zaraz po „Rodzaju” (przymiotnik ma rodzaj rzeczownika),
      „Czas teraźniejszy” wcześniej (czasowniki są potrzebne w każdej lekcji),
      „Pytania i przeczenia” po „mieć” i „Jedzeniu” (przeczenie zmienia biernik w dopełniacz).
  A2: „Czasowniki ruchu” zaraz po aspekcie i czasie przyszłym (iść / chodzić to podobna para).
  B2: „Imiesłowy przymiotnikowe” przed „Stroną bierną” (strona bierna używa imiesłowu biernego).
*/
KURS.kolejnosc = {
  wersja: 2,
  A1: [0, 1, 3, 10, 6, 2, 4, 5, 11, 7, 8, 9],
  A2: [0, 1, 2, 10, 3, 4, 5, 6, 7, 8, 9, 11],
  B2: [1, 0, 2, 3, 4, 5, 6, 7, 8, 9]
};
KURS.poziomy.forEach(function (p) {
  var k = KURS.kolejnosc[p.kod];
  if (!k) return;
  var lekcje = p.lekcje, dodatki = KURS.nauka && KURS.nauka[p.kod];
  p.lekcje = k.map(function (i) { return lekcje[i]; });
  if (dodatki) KURS.nauka[p.kod] = k.map(function (i) { return dodatki[i]; });
});
