// Codes météo WMO (ceux qu'utilise Open-Meteo) → icône + texte court en français.
// Les données factices utilisent déjà ces codes : brancher Open-Meteo ne changera pas l'affichage.
window.HEXA = window.HEXA || {};

HEXA.CODES_METEO = {
  0:  { jour: "☀️", nuit: "🌙", texte: "Ciel clair" },
  1:  { jour: "🌤️", nuit: "🌙", texte: "Plutôt dégagé" },
  2:  { jour: "⛅", nuit: "☁️", texte: "Partiellement nuageux" },
  3:  { jour: "☁️", nuit: "☁️", texte: "Couvert" },
  45: { jour: "🌫️", nuit: "🌫️", texte: "Brouillard" },
  48: { jour: "🌫️", nuit: "🌫️", texte: "Brouillard givrant" },
  51: { jour: "🌦️", nuit: "🌧️", texte: "Bruine légère" },
  53: { jour: "🌦️", nuit: "🌧️", texte: "Bruine" },
  55: { jour: "🌧️", nuit: "🌧️", texte: "Bruine forte" },
  56: { jour: "🧊", nuit: "🧊", texte: "Bruine verglaçante" },
  57: { jour: "🧊", nuit: "🧊", texte: "Forte bruine verglaçante" },
  61: { jour: "🌦️", nuit: "🌧️", texte: "Pluie faible" },
  63: { jour: "🌧️", nuit: "🌧️", texte: "Pluie" },
  65: { jour: "🌧️", nuit: "🌧️", texte: "Forte pluie" },
  66: { jour: "🧊", nuit: "🧊", texte: "Pluie verglaçante" },
  67: { jour: "🧊", nuit: "🧊", texte: "Forte pluie verglaçante" },
  71: { jour: "🌨️", nuit: "🌨️", texte: "Neige faible" },
  73: { jour: "🌨️", nuit: "🌨️", texte: "Neige" },
  75: { jour: "❄️", nuit: "❄️", texte: "Forte neige" },
  77: { jour: "🌨️", nuit: "🌨️", texte: "Grains de neige" },
  80: { jour: "🌦️", nuit: "🌧️", texte: "Averses" },
  81: { jour: "🌧️", nuit: "🌧️", texte: "Averses" },
  82: { jour: "⛈️", nuit: "⛈️", texte: "Averses violentes" },
  85: { jour: "🌨️", nuit: "🌨️", texte: "Averses de neige" },
  86: { jour: "❄️", nuit: "❄️", texte: "Fortes averses de neige" },
  95: { jour: "⛈️", nuit: "⛈️", texte: "Orage" },
  96: { jour: "⛈️", nuit: "⛈️", texte: "Orage avec grêle" },
  99: { jour: "⛈️", nuit: "⛈️", texte: "Orage avec forte grêle" },
};

HEXA.decrireCode = function (code, periode) {
  const c = HEXA.CODES_METEO[code] || { jour: "❔", nuit: "❔", texte: "Inconnu" };
  return { icone: periode === "nuit" ? c.nuit : c.jour, texte: c.texte };
};
