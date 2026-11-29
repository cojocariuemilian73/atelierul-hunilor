
/* Runda 39: patru așezări noi pe secțiuni existente (doar clase + două mici fișe cu cifre luate din textul existent).
   A „vitrină” (tip Veluno): Tezaurul de la Pietroasa: text în stânga, planșa mare în dreapta, cu colț decupat.
   B „scenă cu repere” (tip Triloe 03): solidul lui Teodosie al II-lea în centru, cifrele-cheie în jur.
   C „episod” (tip Triloe 06): „Consecințe de lungă durată”: titlul în stânga, consecințele în dreapta, Delacroix larg dedesubt.
   D „vitrină ovală” (tip Skyline): mitul înlocuirii populației: ce se spune în stânga, craniul de la Mözs în oval, precizarea în dreapta.
   Prefix: r39-. */
(function () {
  function el(tag, cls, html) { var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; }
  function stat(num, label, dark) {
    var s = el('p', 'r39-stat' + (dark ? ' r39-dark' : ''));
    s.appendChild(el('b', 'r39-num', num)); s.appendChild(el('span', 'r39-lab', label));
    return s;
  }
  var done = {}, waitNote = 0;
  function A() {
    var row = Array.prototype.find.call(document.querySelectorAll('#sec-personalitati .sr-row'), function (r) { return /Pietroasa/.test(r.textContent) && r.querySelector('h3'); });
    if (!row) return false; row.classList.add('r39-vit'); return true;
  }
  function B() {
    var g = document.querySelector('#sec-migratie .gold-context'); if (!g) return false;
    if (g.classList.contains('r39-scn')) return true;
    var note = g.querySelector('aside.r9-note'), num = note && note.querySelector('.r9n-num'), unit = note && note.querySelector('.r9n-unit');
    if (!note || !num || !unit) return false;
    g.classList.add('r39-scn');
    var s1 = stat(num.textContent.trim(), unit.textContent.trim() + ': greutatea fixă a unui solid', true); s1.classList.add('r39-s1');
    var s2 = stat('408–450', 'domnia lui Teodosie al II-lea, care a plătit tributul'); s2.classList.add('r39-s2');
    num.classList.add('r39-moved'); unit.classList.add('r39-moved');
    g.appendChild(s1); g.appendChild(s2);
    return true;
  }
  function C() {
    var row = document.querySelector('#sec-personalitati .sr-row.ux-sticky-row'); if (!row) return false;
    var note = row.querySelector('.sr-media > aside.r9-note'), text = row.querySelector('.sr-text');
    if (!note && !row.querySelector('.sr-text > aside.r9-note') && ++waitNote < 20) return false;   // nota se adaugă puțin mai târziu
    if (note && text) text.appendChild(note);   // nota „Attila a intrat în legendă” trece în coloana de text
    row.classList.add('r39-ep'); return true;
  }
  function D() {
    var b = document.querySelector('#sec-personalitati .r10-band'); if (!b) return false;
    if (b.classList.contains('r39-ov')) return true;
    var t = b.querySelector('.r10-band-text'); if (!t) return false;
    b.classList.add('r39-ov');
    var box = el('div', 'r39-ov-stats');
    box.appendChild(stat('sec. V', 'craniul deformat de la Mözs, Ungaria'));
    box.appendChild(stat('2022', 'studiul genetic Maróti et al.'));
    t.appendChild(box);
    return true;
  }
  var tries = 0;
  function run() {
    var ok = true;
    [['A', A], ['B', B], ['C', C], ['D', D]].forEach(function (p) { if (!done[p[0]]) done[p[0]] = p[1](); ok = ok && done[p[0]]; });
    if (!ok && ++tries < 40) setTimeout(run, 250);
  }
  if (document.readyState === 'complete') run(); else addEventListener('load', run);
})();
