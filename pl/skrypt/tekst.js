/* Wielkość tekstu dla osób, które słabo widzą. Cała strona liczy rozmiary w „rem”,
   więc wystarczy zmienić rozmiar na elemencie <html>. Plik działa w <head>, aby tekst nie „skakał” po otwarciu. */
(function () {
  'use strict';
  var KLUCZ = 'polski-wielkosc-tekstu';
  var ROZMIARY = [[100, 'Normalny'], [120, 'Duży'], [140, 'Bardzo duży'], [170, 'Największy']];
  var wybrany = 100;
  function znany(r) { return ROZMIARY.some(function (x) { return x[0] === r; }); }
  function ustaw(r) {
    wybrany = znany(r) ? r : 100;
    document.documentElement.style.fontSize = wybrany === 100 ? '' : wybrany + '%';
    document.documentElement.classList.toggle('duzy-tekst', wybrany >= 140);
  }
  try { ustaw(Number(localStorage.getItem(KLUCZ))); } catch (blad) { /* brak zapisu: rozmiar normalny */ }

  document.addEventListener('DOMContentLoaded', function () {
    var guzik = document.querySelector('.przycisk-tekst'), panel = document.getElementById('panel-tekst');
    var opcje = panel.querySelector('.opcje');
    function zamknij() { panel.hidden = true; guzik.setAttribute('aria-expanded', 'false'); }
    ROZMIARY.forEach(function (x) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opcja';
      b.innerHTML = '<span aria-hidden="true" style="font-size:' + x[0] / 100 + 'em">A</span> ' + x[1];
      b.onclick = function () {
        ustaw(x[0]);
        try { localStorage.setItem(KLUCZ, String(x[0])); } catch (blad) { /* tylko na tę wizytę */ }
        zaznacz();
        window.dispatchEvent(new Event('resize')); /* Feed liczy wysokość kart */
      };
      opcje.appendChild(b);
    });
    function zaznacz() {
      Array.prototype.forEach.call(opcje.children, function (b, i) {
        var tak = ROZMIARY[i][0] === wybrany;
        b.classList.toggle('wybrana', tak);
        b.setAttribute('aria-pressed', String(tak));
      });
    }
    zaznacz();
    guzik.onclick = function () {
      panel.hidden = !panel.hidden;
      guzik.setAttribute('aria-expanded', String(!panel.hidden));
    };
    panel.querySelector('.zamknij-tekst').onclick = function () { zamknij(); guzik.focus(); };
    document.addEventListener('keydown', function (zd) { if (zd.key === 'Escape' && !panel.hidden) { zamknij(); guzik.focus(); } });
    window.addEventListener('hashchange', zamknij);
  });
})();
