/* Runda 34: citatul lui Ieronim („Orașul care a cucerit lumea…”) intră în rândul cu zidurile lui Teodosie,
   în dreapta, deasupra celor trei direcții. Prefix: r34-. */
(function () {
  function move() {
    var row = document.querySelector('#sec-migratie .sr-row.r17-big');
    var list = row && row.querySelector('.domino-list');
    var pq = document.querySelector('#sec-migratie figure.pq');
    if (!row || !list || !pq) return false;
    if (row.contains(pq)) return true;
    pq.classList.add('r34-pq');
    list.parentNode.insertBefore(pq, list);
    row.classList.add('r34-bg');
    return true;
  }
  var tries = 0;
  function again() { if (!move() && ++tries < 40) setTimeout(again, 250); }
  if (document.readyState === 'complete') again(); else addEventListener('load', again);
})();
