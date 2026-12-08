// Codes météo WMO (ceux d'Open-Meteo) → icône dessinée (jour / nuit) + texte court en français.
// Les icônes sont des <symbol> déclarés dans index.html (#i-…).
window.HEXA = window.HEXA || {};

HEXA.CODES_METEO = {
  0:  { jour: "soleil",       nuit: "lune",       texte: "Ciel clair" },
  1:  { jour: "soleil",       nuit: "lune",       texte: "Plutôt dégagé" },
  2:  { jour: "soleil-nuage", nuit: "lune-nuage", texte: "Éclaircies" },
  3:  { jour: "nuage",        nuit: "nuage",      texte: "Couvert" },
  45: { jour: "brouillard",   nuit: "brouillard", texte: "Brouillard" },
  48: { jour: "brouillard",   nuit: "brouillard", texte: "Brouillard givrant" },
  51: { jour: "bruine",       nuit: "bruine",     texte: "Bruine légère" },
  53: { jour: "bruine",       nuit: "bruine",     texte: "Bruine" },
  55: { jour: "bruine",       nuit: "bruine",     texte: "Bruine forte" },
  56: { jour: "verglas",      nuit: "verglas",    texte: "Bruine verglaçante" },
  57: { jour: "verglas",      nuit: "verglas",    texte: "Forte bruine verglaçante" },
  61: { jour: "pluie",        nuit: "pluie",      texte: "Pluie faible" },
  63: { jour: "pluie",        nuit: "pluie",      texte: "Pluie" },
  65: { jour: "pluie",        nuit: "pluie",      texte: "Forte pluie" },
  66: { jour: "verglas",      nuit: "verglas",    texte: "Pluie verglaçante" },
  67: { jour: "verglas",      nuit: "verglas",    texte: "Forte pluie verglaçante" },
  71: { jour: "neige",        nuit: "neige",      texte: "Neige faible" },
  73: { jour: "neige",        nuit: "neige",      texte: "Neige" },
  75: { jour: "neige",        nuit: "neige",      texte: "Forte neige" },
  77: { jour: "neige",        nuit: "neige",      texte: "Grains de neige" },
  80: { jour: "averse",       nuit: "pluie",      texte: "Averses" },
  81: { jour: "averse",       nuit: "pluie",      texte: "Averses" },
  82: { jour: "orage",        nuit: "orage",      texte: "Averses violentes" },
  85: { jour: "neige",        nuit: "neige",      texte: "Averses de neige" },
  86: { jour: "neige",        nuit: "neige",      texte: "Fortes averses de neige" },
  95: { jour: "orage",        nuit: "orage",      texte: "Orage" },
  96: { jour: "orage",        nuit: "orage",      texte: "Orage avec grêle" },
  99: { jour: "orage",        nuit: "orage",      texte: "Orage avec forte grêle" },
};

HEXA.decrireCode = function (code, periode) {
  const c = HEXA.CODES_METEO[code] || { jour: "nuage", nuit: "nuage", texte: "Temps indéterminé" };
  return { icone: periode === "nuit" ? c.nuit : c.jour, texte: c.texte };
};

// Ce qui demande de la prudence pour une étape : orage, neige, verglas, nuit très froide, vent fort.
HEXA.alertes = function (jour, nuit) {
  const liste = [];
  const codes = [jour, nuit].filter(Boolean).map((p) => p.code);
  const a = (c) => codes.some((x) => c.includes(x));
  if (codes.some((c) => c >= 95) || a([82])) liste.push({ icone: "orage", texte: "Orage", niveau: "fort" });
  const NEIGE = [71, 73, 75, 77, 85, 86];
  if (a(NEIGE)) {
    const deJour = jour && NEIGE.includes(jour.code);
    liste.push({ icone: "neige", texte: deJour ? "Neige" : "Neige la nuit", niveau: "moyen" });
  }
  if (a([56, 57, 66, 67])) liste.push({ icone: "verglas", texte: "Verglas", niveau: "fort" });
  if (nuit && nuit.temp <= -5) liste.push({ icone: "gel", texte: `Nuit à ${nuit.temp}°`, niveau: "moyen" });
  const vent = Math.max(jour ? jour.vent : 0, nuit ? nuit.vent : 0);
  if (vent >= 50) liste.push({ icone: "vent", texte: `Vent ${vent} km/h`, niveau: "moyen" });
  return liste.slice(0, 2);
};
