// Formulaire, calcul des étapes et affichage des cartes jour par jour.
(function () {
  const NB_JOURS = 10; // Open-Meteo prévoit environ 15 jours ; au-delà, les cartes affichent ⏳.
  const CLE_STOCKAGE = "hexatrek-meteo:saisie";

  const form = document.getElementById("form");
  const champDate = document.getElementById("date");
  const champKm = document.getElementById("km");
  const champRythme = document.getElementById("rythme");
  const erreur = document.getElementById("erreur");
  const liste = document.getElementById("jours");
  const resume = document.getElementById("resume");

  champKm.max = HEXA.KM_TOTAL;
  document.getElementById("km-total").textContent = formatKm(HEXA.KM_TOTAL);

  // ---------- Calcul des étapes (fonction pure, sans DOM) ----------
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

  // ---------- Formatage ----------
  function formatKm(km) {
    return km.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
  }
  function formatDate(d) {
    const s = d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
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

  // ---------- Affichage ----------
  function lienCarte(point) {
    const lat = point.lat.toFixed(5), lon = point.lon.toFixed(5);
    return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=13/${lat}/${lon}`;
  }

  function htmlPeriode(periode, km, point, prev) {
    const titre = periode === "jour" ? "Jour · départ" : "Nuit · bivouac";
    const sansDonnees = { icone: "⏳", texte: "Prévision pas encore disponible" };
    const { icone, texte } = prev ? HEXA.decrireCode(prev.code, periode) : sansDonnees;
    const infos = prev
      ? `<li><span>${periode === "jour" ? "Max" : "Min"}</span> ${prev.temp}°C</li>
         <li><span>Alt.</span> ${point.ele.toLocaleString("fr-FR")} m</li>
         <li><span>Vent</span> ${prev.vent} km/h</li>
         <li><span>Pluie</span> ${prev.pluie.toLocaleString("fr-FR")} mm</li>`
      : `<li><span>Alt.</span> ${point.ele.toLocaleString("fr-FR")} m</li>`;
    return `
      <section class="periode periode-${periode}">
        <div class="periode-icone" aria-hidden="true">${icone}</div>
        <div class="periode-corps">
          <h3>${titre} <span>km ${formatKm(km)}</span></h3>
          <p class="periode-texte">${texte}</p>
          <ul class="periode-infos">${infos}</ul>
          <a class="periode-lieu" href="${lienCarte(point)}" target="_blank" rel="noopener">Voir sur la carte ↗</a>
        </div>
      </section>`;
  }

  function htmlJour(etape, jour, nuit) {
    const { icone, texte } = jour.prev
      ? HEXA.decrireCode(jour.prev.code, "jour")
      : { icone: "⏳", texte: "Pas encore disponible" };
    const t = (p) => (p ? `${p.temp}°` : "–");
    return `
      <details class="jour"${etape.numero === 1 ? " open" : ""}>
        <summary>
          <div class="jour-date">
            <strong>${formatDate(etape.date)}</strong>
            <small>Jour ${etape.numero}</small>
          </div>
          <div class="jour-icone" aria-hidden="true">${icone}</div>
          <div class="jour-milieu">
            <span class="jour-km">km ${formatKm(etape.kmDepart)} → ${formatKm(etape.kmArrivee)}</span>
            <span class="jour-texte">${texte}</span>
          </div>
          <div class="jour-temps">
            <span class="t-jour" title="Max en journée, au départ">${t(jour.prev)}</span>
            <span class="t-nuit" title="Min la nuit, au bivouac">${t(nuit.prev)}</span>
          </div>
        </summary>
        <div class="jour-detail">
          ${htmlPeriode("jour", etape.kmDepart, jour.point, jour.prev)}
          ${htmlPeriode("nuit", etape.kmArrivee, nuit.point, nuit.prev)}
          ${etape.fin ? '<p class="arrivee">🏁 Arrivée à Hendaye !</p>' : ""}
        </div>
      </details>`;
  }

  async function afficher(saisie) {
    const etapes = calculerEtapes({ ...saisie, nbJours: NB_JOURS, kmTotal: HEXA.KM_TOTAL });
    liste.setAttribute("aria-busy", "true");
    liste.innerHTML = '<p class="chargement">Chargement des prévisions…</p>';

    // Deux demandes par jour : "jour" au km de départ, "nuit" au km d'arrivée.
    const demandes = etapes.flatMap((e) => [
      { point: HEXA.pointAuKm(e.kmDepart), date: e.date, periode: "jour" },
      { point: HEXA.pointAuKm(e.kmArrivee), date: e.date, periode: "nuit" },
    ]);

    let previsions;
    try {
      previsions = await HEXA.getPrevisions(demandes);
    } catch (err) {
      liste.innerHTML = `<p class="chargement">Impossible de récupérer la météo (${err.message}). Vérifie ta connexion et réessaie.</p>`;
      liste.removeAttribute("aria-busy");
      return;
    }

    const cartes = etapes.map((e, i) => {
      const dj = demandes[2 * i], dn = demandes[2 * i + 1];
      return htmlJour(
        e,
        { point: dj.point, prev: previsions[2 * i] },
        { point: dn.point, prev: previsions[2 * i + 1] }
      );
    });

    const dernier = etapes[etapes.length - 1];
    resume.textContent =
      `${etapes.length} jour${etapes.length > 1 ? "s" : ""} · ` +
      `km ${formatKm(saisie.kmActuel)} → ${formatKm(dernier.kmArrivee)} ` +
      `à ${formatKm(saisie.kmParJour)} km/jour`;
    liste.innerHTML = cartes.join("");
    liste.removeAttribute("aria-busy");
  }

  // ---------- Formulaire ----------
  function lireSaisie() {
    const kmActuel = parseFloat(champKm.value.replace(",", "."));
    const kmParJour = parseFloat(champRythme.value.replace(",", "."));
    if (!champDate.value) return { erreur: "Indique une date de départ." };
    if (!(kmActuel >= 0) || kmActuel >= HEXA.KM_TOTAL)
      return { erreur: `Le kilomètre doit être compris entre 0 et ${formatKm(HEXA.KM_TOTAL - 1)}.` };
    if (!(kmParJour > 0) || kmParJour > 80)
      return { erreur: "Le rythme doit être compris entre 1 et 80 km par jour." };
    return { dateDepart: lireDate(champDate.value), kmActuel, kmParJour };
  }

  function sauver() {
    try {
      localStorage.setItem(
        CLE_STOCKAGE,
        JSON.stringify({ date: champDate.value, km: champKm.value, rythme: champRythme.value })
      );
    } catch (_) {}
  }
  function restaurer() {
    try {
      const s = JSON.parse(localStorage.getItem(CLE_STOCKAGE) || "null");
      if (s) {
        champDate.value = s.date || "";
        champKm.value = s.km || "";
        champRythme.value = s.rythme || "";
        return true;
      }
    } catch (_) {}
    return false;
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const saisie = lireSaisie();
    if (saisie.erreur) {
      erreur.textContent = saisie.erreur;
      erreur.hidden = false;
      return;
    }
    erreur.hidden = true;
    sauver();
    afficher(saisie);
  });

  // Valeurs par défaut, puis affichage immédiat.
  if (!restaurer()) {
    champDate.value = dateDuJour();
    champKm.value = "0";
    champRythme.value = "25";
  }
  form.requestSubmit();

  // Exposé pour tests dans la console.
  HEXA.calculerEtapes = calculerEtapes;
})();
