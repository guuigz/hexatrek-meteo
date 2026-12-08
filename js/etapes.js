// Outils partagés par les pages : calcul des étapes, formatage, saisie enregistrée.
(function () {
  const CLE_STOCKAGE = "hexatrek-meteo:saisie";

  // Jour i : départ au km (kmActuel + i × rythme), arrivée au km suivant.
  // Prévision "jour" au km de départ, prévision "nuit" au km d'arrivée.
  function calculerEtapes({ dateDepart, kmActuel, kmParJour, nbJours, kmTotal }) {
    const etapes = [];
    for (let i = 0; i < nbJours; i++) {
      const kmDepart = kmActuel + i * kmParJour;
      if (kmDepart >= kmTotal) break;
      const kmArrivee = Math.min(kmTotal, kmDepart + kmParJour);
      const date = new Date(dateDepart);
      date.setDate(date.getDate() + i);
      etapes.push({ numero: i + 1, date, kmDepart, kmArrivee, fin: kmArrivee >= kmTotal });
    }
    return etapes;
  }

  function formatKm(km) {
    return km.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
  }
  function formatDate(d, options) {
    const s = d.toLocaleDateString("fr-FR", options);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function lireDate(valeur) {
    const [a, m, j] = valeur.split("-").map(Number);
    return new Date(a, m - 1, j);
  }
  function dateDuJour() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  // Saisie brute enregistrée : { date: "AAAA-MM-JJ", km: "…", rythme: "…" } ou null.
  function lireSaisieBrute() {
    try {
      return JSON.parse(localStorage.getItem(CLE_STOCKAGE) || "null");
    } catch (_) {
      return null;
    }
  }
  function ecrireSaisieBrute(s) {
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(s));
    } catch (_) {}
  }
  // Saisie enregistrée, convertie et validée ; null si absente ou invalide.
  function saisieEnregistree() {
    const s = lireSaisieBrute();
    if (!s || !s.date) return null;
    const kmActuel = parseFloat(String(s.km).replace(",", "."));
    const kmParJour = parseFloat(String(s.rythme).replace(",", "."));
    if (!(kmActuel >= 0) || kmActuel >= HEXA.KM_TOTAL || !(kmParJour > 0) || kmParJour > 80) return null;
    return { dateDepart: lireDate(s.date), kmActuel, kmParJour };
  }

  Object.assign(HEXA, {
    NB_JOURS: 10, // Open-Meteo prévoit environ 15 jours ; au-delà, les cartes l'indiquent.
    calculerEtapes,
    formatKm,
    dateLongue: (d) => formatDate(d, { weekday: "long", day: "numeric", month: "short" }),
    dateCourte: (d) => formatDate(d, { weekday: "short", day: "numeric", month: "short" }),
    lireDate,
    dateDuJour,
    // Signe moins typographique pour les températures négatives.
    deg: (t) => `${String(t).replace("-", "−")}°`,
    ico: (nom, classe = "ico") => `<svg class="${classe}" aria-hidden="true"><use href="#i-${nom}"/></svg>`,
    lireSaisieBrute,
    ecrireSaisieBrute,
    saisieEnregistree,
  });
})();
