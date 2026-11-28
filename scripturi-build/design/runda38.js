/* Runda 38: „Drumul hunilor” mai lin. Harta (camera, traseul, etapa) nu mai sare cu fiecare pas al rotiței:
   progresul afișat urmează derularea cu o mică întârziere (urmărire exponențială în funcție de timp).
   Când utilizatorul preferă mișcare redusă, harta urmează derularea direct, ca înainte. Prefix: r38-. */
(function () {
  var TAU = 260;   // ms: cât de repede ajunge harta din urmă derularea
  function patch(sc) {
    if (!sc || sc.__r38) return !!sc;
    sc.__r38 = true;
    var raw = sc.progress.bind(sc), shown = null, last = 0;
    sc.progress = function () {
      var target = raw(), now = performance.now();
      if (sc.mqReduce && sc.mqReduce.matches) { shown = target; return target; }
      if (shown === null || Math.abs(target - shown) > 0.3) { shown = target; last = now; return target; }   // salt mare (meniu, încărcare): direct
      var dt = Math.min(64, now - (last || now)); last = now;
      shown += (target - shown) * (1 - Math.exp(-dt / TAU));
      if (Math.abs(target - shown) < 1e-4) shown = target;
      else requestAnimationFrame(function () { sc.request(); });   // continuă până ajunge
      return shown;
    };
    return true;
  }
  var tries = 0;
  function again() { if (!patch(window.AH_SCROLLY) && ++tries < 60) setTimeout(again, 250); }
  if (document.readyState === 'complete') again(); else addEventListener('load', again);
})();
