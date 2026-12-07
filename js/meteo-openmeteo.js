// Prévisions Open-Meteo (https://open-meteo.com), gratuites et sans clé.
//
// HEXA.getPrevisions(demandes) -> Promise<Array<prevision | null>>
//   demandes : [{ point: {lat, lon, ele}, date: Date, periode: "jour" | "nuit" }]
//   prevision : { temp, code, vent, pluie }   (°C, code WMO, km/h, mm)
//   null si la date est hors de la fenêtre de prévision (environ 16 jours).
//
// Tous les lieux partent dans UNE seule requête. On passe l'altitude de la trace
// pour qu'Open-Meteo corrige la température selon l'altitude réelle du sentier.
// "jour" = 8 h à 18 h (température max) ; "nuit" = 20 h à 7 h le lendemain (température min).
window.HEXA = window.HEXA || {};

(function () {
  const URL_API = "https://api.open-meteo.com/v1/forecast";
  const HEURES = {
    jour: { debut: 8, fin: 18, lendemain: false },
    nuit: { debut: 20, fin: 7, lendemain: true },
  };

  function iso(d) {
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }
  function plusUnJour(d) {
    const r = new Date(d);
    r.setDate(r.getDate() + 1);
    return r;
  }

  // Les heures "HH" (format "YYYY-MM-DDTHH:00") couvertes par une période.
  function heuresDe(date, periode) {
    const h = HEURES[periode];
    const p = (n) => String(n).padStart(2, "0");
    const liste = [];
    if (!h.lendemain) {
      for (let x = h.debut; x <= h.fin; x++) liste.push(`${iso(date)}T${p(x)}:00`);
    } else {
      for (let x = h.debut; x <= 23; x++) liste.push(`${iso(date)}T${p(x)}:00`);
      const d2 = iso(plusUnJour(date));
      for (let x = 0; x <= h.fin; x++) liste.push(`${d2}T${p(x)}:00`);
    }
    return liste;
  }

  // Code le plus fréquent (à égalité, le plus fort).
  function plusFrequent(codes) {
    const compte = {};
    codes.forEach((c) => (compte[c] = (compte[c] || 0) + 1));
    return Number(Object.keys(compte).sort((a, b) => compte[b] - compte[a] || b - a)[0]);
  }

  // Code représentatif d'une période :
  // 1. un orage, même bref, l'emporte ;
  // 2. sinon, des précipitations pendant au moins 2 h → la plus fréquente ;
  // 3. sinon, l'état du ciel le plus fréquent.
  function codeRepresentatif(codes) {
    const orages = codes.filter((c) => c >= 95);
    if (orages.length) return Math.max(...orages);
    const precip = codes.filter((c) => c >= 51);
    if (precip.length >= 2) return plusFrequent(precip);
    const ciel = codes.filter((c) => c < 51);
    return plusFrequent(ciel.length ? ciel : codes);
  }

  function agreger(horaire, date, periode) {
    const index = new Map(horaire.time.map((t, i) => [t, i]));
    const temps = [], codes = [], vents = [];
    let pluie = 0;
    for (const t of heuresDe(date, periode)) {
      const i = index.get(t);
      if (i === undefined || horaire.temperature_2m[i] == null) continue;
      temps.push(horaire.temperature_2m[i]);
      codes.push(horaire.weather_code[i]);
      vents.push(horaire.wind_speed_10m[i]);
      pluie += horaire.precipitation[i] || 0;
    }
    if (!temps.length) return null;
    return {
      temp: Math.round(periode === "jour" ? Math.max(...temps) : Math.min(...temps)),
      code: codeRepresentatif(codes),
      vent: Math.round(Math.max(...vents)),
      pluie: Math.round(pluie * 10) / 10,
    };
  }

  HEXA.getPrevisions = async function (demandes) {
    if (!demandes.length) return [];

    // Lieux uniques (deux demandes au même km partagent la même série).
    const lieux = [];
    const cleLieu = demandes.map(({ point }) => {
      const cle = `${point.lat.toFixed(4)},${point.lon.toFixed(4)}`;
      let i = lieux.findIndex((l) => l.cle === cle);
      if (i < 0) i = lieux.push({ cle, point }) - 1;
      return i;
    });

    const dates = demandes.map((d) => d.date.getTime());
    // Open-Meteo refuse toute la requête si une date sort de sa fenêtre (environ
    // aujourd'hui + 15 jours, comptés en UTC) : on borne la plage à aujourd'hui + 14,
    // et les jours hors fenêtre donneront null.
    const limite = new Date();
    limite.setHours(0, 0, 0, 0);
    limite.setDate(limite.getDate() + 14);
    const debut = new Date(Math.min(...dates));
    let fin = new Date(Math.min(plusUnJour(new Date(Math.max(...dates))), limite));
    if (debut > fin) return demandes.map(() => null);

    const appeler = async (dateFin) => {
      const params = new URLSearchParams({
        latitude: lieux.map((l) => l.point.lat.toFixed(4)).join(","),
        longitude: lieux.map((l) => l.point.lon.toFixed(4)).join(","),
        elevation: lieux.map((l) => l.point.ele).join(","),
        hourly: "temperature_2m,weather_code,wind_speed_10m,precipitation",
        timezone: "Europe/Paris",
        start_date: iso(debut),
        end_date: iso(dateFin),
      });
      const rep = await fetch(`${URL_API}?${params}`);
      const corps = await rep.json().catch(() => ({}));
      return { ok: rep.ok, corps, raison: corps.reason || `HTTP ${rep.status}` };
    };

    let r = await appeler(fin);
    // Si la fenêtre est plus courte que prévu, l'erreur donne la date maximale : on réessaie.
    const max = !r.ok && /end_date.*out of allowed range.* to (\d{4})-(\d{2})-(\d{2})/i.exec(r.raison);
    if (max) {
      fin = new Date(+max[1], +max[2] - 1, +max[3]);
      if (debut > fin) return demandes.map(() => null);
      r = await appeler(fin);
    }
    if (!r.ok) {
      if (/out of allowed range/i.test(r.raison)) return demandes.map(() => null);
      throw new Error(r.raison);
    }
    const series = Array.isArray(r.corps) ? r.corps : [r.corps];

    return demandes.map((d, n) => agreger(series[cleLieu[n]].hourly, d.date, d.periode));
  };
})();
