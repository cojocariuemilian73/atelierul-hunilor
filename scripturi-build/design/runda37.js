/* Runda 37: citatul lui Iordanes („O luptă cumplită…”) coboară după rândul „Sfârșitul hegemoniei · 453 – 469”. Prefix: r37-. */
(function () {
  function move() {
    var pq = Array.prototype.find.call(document.querySelectorAll('#sec-personalitati figure.pq'), function (p) { return /cumplit/.test(p.textContent); });
    var row = document.querySelector('#sec-personalitati .r21-year');
    row = row && row.closest('.sr-row');
    if (!pq || !row) return false;
    if (pq.previousElementSibling === row) return true;
    row.parentNode.insertBefore(pq, row.nextSibling);
    pq.classList.add('r37-pq');
    return true;
  }
  var tries = 0;
  function again() { if (!move() && ++tries < 40) setTimeout(again, 250); }
  if (document.readyState === 'complete') again(); else addEventListener('load', again);
})();
