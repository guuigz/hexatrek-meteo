// Formulaire, calcul des étapes et affichage des cartes jour par jour.
(function () {
  const { NB_JOURS, calculerEtapes, formatKm, dateLongue, dateCourte, lireDate, dateDuJour, deg, ico } = HEXA;

  const $ = (id) => document.getElementById(id);
  const form = $("form");
  const champDate = $("date");
  const champKm = $("km");
  const champRythme = $("rythme");
  const bouton = $("valider");
  const erreur = $("erreur");
  const liste = $("jours");
  const resume = $("resume");
  const titre = $("titre-jours");
  const barre = $("barre");

  champKm.max = HEXA.KM_TOTAL;
  $("km-total").textContent = formatKm(HEXA.KM_TOTAL);

  function lienCarte(point) {
    const lat = point.lat.toFixed(5), lon = point.lon.toFixed(5);
    return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=13/${lat}/${lon}`;
  }

  // ---------- Affichage ----------
  function htmlPeriode(periode, km, point, prev) {
    const estJour = periode === "jour";
    const { icone, texte } = prev
      ? HEXA.decrireCode(prev.code, periode)
      : { icone: "attente", texte: "Pas encore prévu" };
    const infos = prev
      ? `<li>${ico("montagne")}<span>${point.ele.toLocaleString("fr-FR")} m</span></li>
         <li>${ico("vent")}<span>${prev.vent} km/h</span></li>
         <li>${ico("goutte")}<span>${prev.pluie.toLocaleString("fr-FR")} mm</span></li>`
      : `<li>${ico("montagne")}<span>${point.ele.toLocaleString("fr-FR")} m</span></li>`;
    return `
      <section class="periode periode-${periode}">
        <h3><span class="vedette">${estJour ? "jour" : "nuit"}</span> <span class="prononce">km ${formatKm(km)}</span></h3>
        <div class="periode-meteo">
          ${ico(icone, "ico ico-periode")}
          <span class="periode-temp">${prev ? deg(prev.temp) : "–"}<small>${prev ? (estJour ? "max" : "min") : ""}</small></span>
        </div>
        <p class="periode-texte">${texte}</p>
        <ul class="periode-infos">${infos}</ul>
        <a class="lien" href="${lienCarte(point)}" target="_blank" rel="noopener">Sur la carte ${ico("carte")}</a>
      </section>`;
  }

  function htmlJour(etape, jour, nuit) {
    const dispo = Boolean(jour.prev);
    const { icone, texte } = dispo
      ? HEXA.decrireCode(jour.prev.code, "jour")
      : { icone: "attente", texte: "Pas encore prévu" };
    const alertes = HEXA.alertes(jour.prev, nuit.prev)
      .map((a) => `<span class="puce puce-${a.niveau}">${ico(a.icone)}${a.texte}</span>`)
      .join("");
    return `
      <details class="jour${dispo ? "" : " jour-attente"}"${etape.numero === 1 ? " open" : ""}>
        <summary>
          <span class="jour-pastille">${ico(icone, "ico ico-jour")}</span>
          <span class="jour-milieu">
            <strong class="jour-date">${dateLongue(etape.date)}</strong>
            <span class="jour-km">km ${formatKm(etape.kmDepart)} → ${formatKm(etape.kmArrivee)}</span>
            <span class="jour-texte">${texte}</span>
            ${alertes ? `<span class="jour-puces">${alertes}</span>` : ""}
          </span>
          <span class="jour-temps">
            <span class="t-max"><span class="vh">Max jour </span>${dispo ? deg(jour.prev.temp) : "–"}</span>
            <span class="t-min">${ico("lune")}<span class="vh">Min nuit </span>${nuit.prev ? deg(nuit.prev.temp) : "–"}</span>
          </span>
          ${ico("chevron", "ico jour-chevron")}
        </summary>
        <div class="jour-detail">
          ${htmlPeriode("jour", etape.kmDepart, jour.point, jour.prev)}
          ${htmlPeriode("nuit", etape.kmArrivee, nuit.point, nuit.prev)}
        </div>
        ${etape.fin ? `<p class="arrivee">${ico("marque")}Arrivée à Hendaye au km ${formatKm(etape.kmArrivee)}</p>` : ""}
      </details>`;
  }

  function htmlChargement(n) {
    return Array.from({ length: n }, () => '<div class="jour jour-fantome" aria-hidden="true"><span></span><span></span><span></span></div>').join("");
  }

  async function afficher(saisie) {
    const etapes = calculerEtapes({ ...saisie, nbJours: NB_JOURS, kmTotal: HEXA.KM_TOTAL });
    liste.setAttribute("aria-busy", "true");
    liste.innerHTML = htmlChargement(Math.min(3, etapes.length));
    bouton.disabled = true;
    bouton.textContent = "Chargement…";

    // Deux demandes par jour : "jour" au km de départ, "nuit" au km d'arrivée.
    const demandes = etapes.flatMap((e) => [
      { point: HEXA.pointAuKm(e.kmDepart), date: e.date, periode: "jour" },
      { point: HEXA.pointAuKm(e.kmArrivee), date: e.date, periode: "nuit" },
    ]);

    const dernier = etapes[etapes.length - 1];
    titre.textContent = etapes.length > 1 ? `Tes ${etapes.length} prochains jours` : "Ta dernière étape";
    resume.textContent = `km ${formatKm(saisie.kmActuel)} → ${formatKm(dernier.kmArrivee)}, à ${formatKm(saisie.kmParJour)} km par jour`;
    majBarre(saisie);

    try {
      const previsions = await HEXA.getPrevisions(demandes);
      liste.innerHTML = etapes
        .map((e, i) =>
          htmlJour(
            e,
            { point: demandes[2 * i].point, prev: previsions[2 * i] },
            { point: demandes[2 * i + 1].point, prev: previsions[2 * i + 1] }
          )
        )
        .join("");
    } catch (err) {
      liste.innerHTML = `
        <div class="etat-erreur">
          ${ico("nuage", "ico ico-etat")}
          <p><strong>La météo n'a pas pu être chargée.</strong> Vérifie ta connexion, puis réessaie.</p>
          <button type="button" class="bouton bouton-secondaire" id="reessayer">Réessayer</button>
        </div>`;
      $("reessayer").addEventListener("click", () => afficher(saisie));
    } finally {
      liste.removeAttribute("aria-busy");
      bouton.disabled = false;
      bouton.textContent = "Voir ma météo";
    }
  }

  // ---------- Barre basse : rappel de la position, retour au formulaire ----------
  function majBarre(saisie) {
    $("barre-position").textContent = `Km ${formatKm(saisie.kmActuel)}, dès le ${dateCourte(saisie.dateDepart).toLowerCase()}`;
    $("barre-rythme").textContent = `${formatKm(saisie.kmParJour)} km par jour`;
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      const visible = !e.isIntersecting && liste.children.length > 0;
      barre.hidden = false;
      barre.classList.toggle("barre-visible", visible);
      barre.inert = !visible;
    }).observe(form);
  }
  $("barre-modifier").addEventListener("click", () => {
    form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    champKm.focus({ preventScroll: true });
  });

  // ---------- Formulaire ----------
  function lireSaisie() {
    const kmActuel = parseFloat(champKm.value.replace(",", "."));
    const kmParJour = parseFloat(champRythme.value.replace(",", "."));
    if (!champDate.value) return { erreur: "Indique ta date de départ.", champ: champDate };
    if (!(kmActuel >= 0) || kmActuel >= HEXA.KM_TOTAL)
      return { erreur: `Ton kilomètre doit être entre 0 et ${formatKm(Math.floor(HEXA.KM_TOTAL))}.`, champ: champKm };
    if (!(kmParJour > 0) || kmParJour > 80)
      return { erreur: "Ton rythme doit être entre 1 et 80 km par jour.", champ: champRythme };
    return { dateDepart: lireDate(champDate.value), kmActuel, kmParJour };
  }

  function sauver() {
    HEXA.ecrireSaisieBrute({ date: champDate.value, km: champKm.value, rythme: champRythme.value });
  }
  function restaurer() {
    const s = HEXA.lireSaisieBrute();
    if (!s) return false;
    champDate.value = s.date || "";
    champKm.value = s.km || "";
    champRythme.value = s.rythme || "";
    return true;
  }
  
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    [champDate, champKm, champRythme].forEach((c) => c.removeAttribute("aria-invalid"));
    const saisie = lireSaisie();
    if (saisie.erreur) {
      erreur.textContent = saisie.erreur;
      erreur.hidden = false;
      saisie.champ.setAttribute("aria-invalid", "true");
      saisie.champ.focus();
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

})();
