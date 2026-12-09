
/* Runda 42: punctele roșii de pe fotografii, pe telefon (≤ 768 px).
   Pe calculator rămâne descrierea plutitoare din runda 2; pe telefon descrierea apare sub fotografie,
   cu buton de închidere, iar atingerea pozei (în afara punctelor) nu mai deschide modul pe tot ecranul. */
(function () {
  var mq = window.matchMedia('(max-width: 768px)');
  var open = null; // { point, panel }
  var uid = 0;

  // pe calculator pagina rămâne neatinsă: descrierile și indiciile există în DOM doar pe telefon
  function unprepare() {
    Array.prototype.forEach.call(document.querySelectorAll('.r42-detail, .photo-hint.r42-made'), function (n) { n.remove(); });
    Array.prototype.forEach.call(document.querySelectorAll('.photo-hint.r42-hint'), function (n) { n.classList.remove('r42-hint'); });
    Array.prototype.forEach.call(document.querySelectorAll('.photo-points[data-r42]'), function (b) { delete b.dataset.r42; });
    Array.prototype.forEach.call(document.querySelectorAll('.photo-point[aria-controls^="r42-"]'), function (p) {
      p.removeAttribute('aria-controls'); p.removeAttribute('aria-expanded');
    });
  }

  function prepare() {
    if (!mq.matches) return;
    Array.prototype.forEach.call(document.querySelectorAll('.photo-points'), function (box) {
      if (box.dataset.r42) return;
      box.dataset.r42 = '1';
      var fig = box.parentElement;
      var panel = document.createElement('div');
      panel.className = 'r42-detail';
      panel.id = 'r42-detail-' + (++uid);
      panel.hidden = true;
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-live', 'polite');
      panel.innerHTML = '<b></b><div class="r42-txt"></div><button type="button" class="r42-close" aria-label="Închide descrierea">×</button>';
      box.insertAdjacentElement('afterend', panel);
      var hint = fig.querySelector('.photo-hint');
      if (!hint) {
        hint = document.createElement('span');
        hint.className = 'photo-hint r42-made';
        hint.textContent = 'Atinge punctele roșii pentru detalii.';
        panel.insertAdjacentElement('afterend', hint);
      }
      hint.classList.add('r42-hint');
      Array.prototype.forEach.call(box.querySelectorAll('.photo-point'), function (p) {
        p.setAttribute('aria-controls', panel.id);
        p.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function close(focusPoint) {
    if (!open) return;
    var o = open; open = null;
    o.panel.hidden = true;
    o.panel.classList.remove('r42-in');
    o.point.setAttribute('aria-expanded', 'false');
    o.point.classList.remove('r2-on');
    if (focusPoint) o.point.focus({ preventScroll: true });
  }

  function show(p) {
    var box = p.closest('.photo-points');
    if (!box) return;
    if (!box.dataset.r42) prepare();
    var panel = document.getElementById(p.getAttribute('aria-controls'));
    if (!panel) return;
    if (open && open.point === p) { close(); return; }
    close();
    panel.querySelector('b').textContent = p.dataset.title || p.getAttribute('aria-label') || '';
    panel.querySelector('.r42-txt').textContent = p.dataset.detail || '';
    panel.hidden = false;
    fit(panel);
    panel.classList.remove('r42-in'); void panel.offsetWidth; panel.classList.add('r42-in');
    p.setAttribute('aria-expanded', 'true');
    open = { point: p, panel: panel };
    // descrierea trebuie să se vadă: dacă iese sub marginea ecranului, derulează doar cât e nevoie
    var r = panel.getBoundingClientRect();
    if (r.bottom > innerHeight - 16) window.scrollBy({ top: r.bottom - innerHeight + 24, behavior: 'smooth' });
  }

  // descrierea ocupă tot rândul: în fișele cu grilă (poză mică + legendă) trece sub amândouă,
  // iar sub pozele înguste se lățește până la coloana textului
  function fit(panel) {
    panel.style.gridColumn = ''; panel.style.order = ''; panel.style.marginLeft = ''; panel.style.marginRight = ''; panel.style.width = '';
    var parent = panel.parentElement, cs = getComputedStyle(parent);
    if (cs.display.indexOf('grid') !== -1 && cs.gridTemplateColumns.split(' ').length > 1) {
      panel.style.gridColumn = '1 / -1'; panel.style.order = '2';
    }
    var col = panel.closest('.main-col') || document.querySelector('#page-acasa .main-col');
    if (!col || panel.offsetWidth >= 280) return;
    var c = col.getBoundingClientRect(), p = parent.getBoundingClientRect();
    panel.style.width = Math.round(c.width) + 'px';
    panel.style.marginLeft = Math.round(c.left - p.left) + 'px';
    panel.style.marginRight = Math.round(p.right - c.right) + 'px';
  }

  function flash(box) {
    box.classList.remove('r42-flash'); void box.offsetWidth; box.classList.add('r42-flash');
    setTimeout(function () { box.classList.remove('r42-flash'); }, 1100);
  }

  window.addEventListener('click', function (e) {
    if (!mq.matches || !e.target.closest) return;
    var p = e.target.closest('.photo-point');
    if (p) { e.preventDefault(); e.stopPropagation(); show(p); return; }
    if (e.target.closest('.r42-close')) { e.preventDefault(); close(true); return; }
    var img = e.target.closest('.photo-points > img');
    if (img) { e.preventDefault(); e.stopPropagation(); flash(img.parentElement); return; }
    if (open && !e.target.closest('.r42-detail')) close();
  }, true);

  // definiția din glosar, pe telefon: atingerea emite întâi „mouseover” (care o deschide) și apoi „click”
  // (care o închidea la loc), așa că fișa clipea și dispărea. Acum: o atingere deschide, a doua închide,
  // atingerea în afara termenului (sau pe fișă) închide.
  var glOn = null, glWasOpen = false;
  window.addEventListener('pointerdown', function (e) {
    if (!mq.matches || !e.target.closest) return;
    var g = e.target.closest('.gl'), tip = document.getElementById('gl-tip');
    glWasOpen = !!(g && tip && !tip.hidden && glOn === g);
  }, true);
  window.addEventListener('click', function (e) {
    if (!mq.matches || !e.target.closest) return;
    var tip = document.getElementById('gl-tip');
    if (!tip) return;
    var g = e.target.closest('.gl');
    if (g) {
      e.stopPropagation();
      if (glWasOpen) { tip.hidden = true; glOn = null; }
      else { g.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })); glOn = g; }
      glWasOpen = false;
      return;
    }
    if (!tip.hidden) { tip.hidden = true; glOn = null; }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && open) close(true);
  });

  function onMq() {
    close();
    if (mq.matches) prepare(); else unprepare();
  }
  if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prepare); else prepare();
  window.addEventListener('load', prepare);
})();
