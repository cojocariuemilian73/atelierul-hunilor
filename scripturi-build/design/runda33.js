/* Runda 33: textul rămas singur în „Marea Migrație” („Șocul de la 375…”) intră în fișa efectului de domino,
   sub titlul ei, pe două coloane. Pagina goală rămasă în urmă dispare. Prefix: r33-. */
(function () {
  function move() {
    var row = document.querySelector('#sec-migratie .sr-row.r17-solo');
    var dmn = document.querySelector('#sec-migratie .dmn');
    var head = dmn && dmn.querySelector('.dmn-head');
    if (!row || !head) return false;
    var text = row.querySelector('.sr-text');
    if (!text) return false;
    text.classList.add('r33-intro');
    head.parentNode.insertBefore(text, head.nextSibling);
    var page = row.parentNode;
    row.remove();
    if (page && page.classList.contains('r14-page') && !page.children.length) page.remove();
    return true;
  }
  var tries = 0;
  function again() { if (!move() && ++tries < 40) setTimeout(again, 250); }
  if (document.readyState === 'complete') again(); else addEventListener('load', again);
})();
