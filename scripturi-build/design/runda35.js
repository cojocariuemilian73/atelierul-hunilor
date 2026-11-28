/* Runda 35: titlul capitolului 04 devine „Atlasul Migrației Hunice” (cu majuscule la fiecare cuvânt). Prefix: r35-. */
(function () {
  function fix() {
    var h = document.querySelector('#sec-atlas .r2-head .sec-title');
    if (!h) return false;
    Array.prototype.forEach.call(h.querySelectorAll('.fw'), function (w) {
      var t = w.textContent;
      if (/^[a-zăâîșț]/.test(t)) w.textContent = t.charAt(0).toUpperCase() + t.slice(1);
    });
    return true;
  }
  var tries = 0;
  function again() { if (!fix() && ++tries < 40) setTimeout(again, 250); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', again); else again();
})();
