// Accès à la trace générée (js/trace.js) : position et altitude à n'importe quel km.
window.HEXA = window.HEXA || {};

(function () {
  const brute = HEXA.TRACE_BRUTE; // [lat, lon, ele], indice = km (dernier point = arrivée)
  const dernier = brute.length - 1;

  // Interpolation linéaire entre les deux kilomètres entiers qui encadrent `km`.
  HEXA.pointAuKm = function (km) {
    const k = Math.max(0, Math.min(HEXA.KM_TOTAL, km));
    const i = Math.min(Math.floor(k), dernier - 1);
    const a = brute[i];
    const b = brute[i + 1];
    const longueur = i + 1 === dernier ? HEXA.KM_TOTAL - i : 1;
    const t = Math.min(1, (k - i) / longueur);
    return {
      km: k,
      lat: a[0] + (b[0] - a[0]) * t,
      lon: a[1] + (b[1] - a[1]) * t,
      ele: Math.round(a[2] + (b[2] - a[2]) * t),
    };
  };
})();
