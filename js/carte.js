// Page carte : la trace dessinée en SVG, ta position et tes prochains bivouacs.
(function () {
  const { formatKm, dateLongue, deg, ico } = HEXA;
  const $ = (id) => document.getElementById(id);
  const SVG = "http://www.w3.org/2000/svg";
  const brute = HEXA.TRACE_BRUTE;

  // Projection équirectangulaire corrigée à la latitude moyenne du sentier (45,5°).
  // 1 degré de latitude = 100 unités du viewBox.
  const K = Math.cos((45.5 * Math.PI) / 180);
  const projeter = (lat, lon) => [lon * K * 100, -lat * 100];
  const projeterPoint = (p) => projeter(p.lat, p.lon);

  // Points projetés de la trace entre deux km (bornes interpolées).
  function pointsEntre(kmA, kmB) {
    const pts = [projeterPoint(HEXA.pointAuKm(kmA))];
    for (let k = Math.floor(kmA) + 1; k < kmB; k++) pts.push(projeter(brute[k][0], brute[k][1]));
    pts.push(projeterPoint(HEXA.pointAuKm(kmB)));
    return pts;
  }
  const chemin = (pts) => "M" + pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L");

  function boite(pts) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of pts) {
      if (x < x0) x0 = x;
      if (y < y0) y0 = y;
      if (x > x1) x1 = x;
      if (y > y1) y1 = y;
    }
    return { x0, y0, x1, y1 };
  }
  // Agrandit la boîte d'une marge, puis jusqu'au rapport largeur/hauteur voulu.
  function cadrer(b, marge, rapport, minimum = 0) {
    let w = Math.max(b.x1 - b.x0, minimum), h = Math.max(b.y1 - b.y0, minimum);
    w *= 1 + 2 * marge;
    h *= 1 + 2 * marge;
    if (w / h < rapport) w = h * rapport;
    else h = w / rapport;
    const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    return { x: cx - w / 2, y: cy - h / 2, w, h };
  }

  const TOUS = brute.map(([lat, lon]) => projeter(lat, lon));
  const CENTRE_TRACE = (() => {
    const b = boite(TOUS);
    return [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
  })();

  // ---------- Scène : SVG + étiquettes HTML posées en % par-dessus ----------
  function creerScene(conteneur, vue, label) {
    conteneur.innerHTML = "";
    conteneur.style.aspectRatio = `${vue.w} / ${vue.h}`;
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", `${vue.x} ${vue.y} ${vue.w} ${vue.h}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label);
    conteneur.append(svg);
    const pct = ([x, y]) => [((x - vue.x) / vue.w) * 100, ((y - vue.y) / vue.h) * 100];
    const etiquettes = [];
    return {
      svg,
      trait(pts, classe) {
        const p = document.createElementNS(SVG, "path");
        p.setAttribute("d", chemin(pts));
        p.setAttribute("class", classe);
        svg.append(p);
        // Longueur à l'écran (le trait ne s'étire pas avec le viewBox) pour l'animation de tracé.
        const echelle = conteneur.clientWidth / vue.w || 1;
        p.style.setProperty("--long", `${Math.ceil(p.getTotalLength() * echelle) + 4}px`);
        return p;
      },
      // Point + trait de rappel + étiquette, à la manière des mots de la scène d'Otterly.
      etiquette(pt, decalage, html, { bouton = false, classe = "", i = 0 } = {}) {
        const [px, py] = pct(pt);
        const ligne = document.createElementNS(SVG, "line");
        ligne.setAttribute("x1", pt[0]);
        ligne.setAttribute("y1", pt[1]);
        ligne.setAttribute("class", "rappel");
        ligne.style.setProperty("--i", i);
        const rond = document.createElementNS(SVG, "circle");
        rond.setAttribute("cx", pt[0]);
        rond.setAttribute("cy", pt[1]);
        rond.setAttribute("r", vue.w / 120);
        rond.setAttribute("class", "repere");
        rond.style.setProperty("--i", i);
        svg.append(ligne, rond);
        const el = document.createElement(bouton ? "button" : "span");
        if (bouton) el.type = "button";
        el.className = `tag ${classe}`.trim();
        el.style.setProperty("--i", i);
        el.innerHTML = html;
        el.ancre = [px, py];
        el.prefere = decalage;
        el.placer = (tx, ty) => {
          el.style.left = `${tx}%`;
          el.style.top = `${ty}%`;
          ligne.setAttribute("x2", vue.x + (tx / 100) * vue.w);
          ligne.setAttribute("y2", vue.y + (ty / 100) * vue.h);
        };
        el.placer(px + decalage[0], py + decalage[1]);
        conteneur.append(el);
        etiquettes.push(el);
        return el;
      },
      // Place les étiquettes une à une : la position voulue d'abord, puis des positions
      // tournées et plus lointaines, jusqu'à ne chevaucher ni une autre étiquette ni un repère.
      ecarter() {
        const W = conteneur.clientWidth, H = conteneur.clientHeight;
        if (!W || !H) return;
        const places = [];
        const reperes = etiquettes.map((t) => t.ancre);
        for (const t of etiquettes) {
          const w = (t.offsetWidth / W) * 100 + 2, h = (t.offsetHeight / H) * 100 + 2;
          const [ax, ay] = t.ancre;
          const base = Math.atan2(t.prefere[1], t.prefere[0]);
          const dist0 = Math.hypot(t.prefere[0], t.prefere[1]);
          let meilleur = null;
          essais: for (const d of [1, 1.4, 1.8, 2.3]) {
            for (const k of [0, 1, -1, 2, -2, 3, -3, 4]) {
              const ang = base + (k * Math.PI) / 4;
              const x = ax + Math.cos(ang) * dist0 * d, y = ay + Math.sin(ang) * dist0 * d;
              const b = { x0: x - w / 2, x1: x + w / 2, y0: y - h / 2, y1: y + h / 2 };
              let cout = 0;
              if (b.x0 < 1 || b.x1 > 99 || b.y0 < 1 || b.y1 > 99) cout += 1000;
              for (const p of places) {
                const ox = Math.min(b.x1, p.x1) - Math.max(b.x0, p.x0);
                const oy = Math.min(b.y1, p.y1) - Math.max(b.y0, p.y0);
                if (ox > 0 && oy > 0) cout += 100 + ox * oy;
              }
              for (const [rx, ry] of reperes) if (rx > b.x0 && rx < b.x1 && ry > b.y0 && ry < b.y1) cout += 60;
              if (!meilleur || cout < meilleur.cout) meilleur = { cout, x, y, b };
              if (cout === 0) break essais;
            }
          }
          places.push(meilleur.b);
          t.placer(meilleur.x, meilleur.y);
        }
      },
    };
  }

  // Décalage de l'étiquette vers l'extérieur de la trace (vue d'ensemble).
  function versExterieur(pt, dist) {
    const dx = pt[0] - CENTRE_TRACE[0], dy = pt[1] - CENTRE_TRACE[1];
    const n = Math.hypot(dx, dy) || 1;
    return [(dx / n) * dist, (dy / n) * dist];
  }
  // Décalage perpendiculaire à la trace au km donné, alterné d'un jour à l'autre (zoom).
  function deCote(km, sens, vue, dist) {
    const a = projeterPoint(HEXA.pointAuKm(Math.max(0, km - 2)));
    const b = projeterPoint(HEXA.pointAuKm(Math.min(HEXA.KM_TOTAL, km + 2)));
    const nx = -(b[1] - a[1]) / vue.w, ny = (b[0] - a[0]) / vue.h; // normale, en % de la vue
    const n = Math.hypot(nx, ny) || 1;
    return [(nx / n) * dist * sens, (ny / n) * dist * sens];
  }

  // ---------- Vue d'ensemble ----------
  function dessinerEnsemble(saisie, kmFin) {
    const vue = cadrer(boite(TOUS), 0.06, 1.05);
    const scene = creerScene($("ensemble"), vue, "Trace complète de l'Hexatrek, de Wissembourg à Hendaye" +
      (saisie ? `, avec ta portion du km ${formatKm(saisie.kmActuel)} au km ${formatKm(kmFin)}` : ""));
    scene.trait(TOUS, "trace");
    if (saisie) scene.trait(pointsEntre(saisie.kmActuel, kmFin), "trace-portion");
    const debut = TOUS[0], fin = TOUS[TOUS.length - 1];
    scene.etiquette(debut, versExterieur(debut, 9), "Wissembourg", { i: 0 });
    scene.etiquette(fin, versExterieur(fin, 9), "Hendaye", { i: 1 });
    if (saisie) {
      const ici = projeterPoint(HEXA.pointAuKm(saisie.kmActuel));
      scene.etiquette(ici, versExterieur(ici, 14), `Tu es ici <small>km ${formatKm(saisie.kmActuel)}</small>`, { classe: "tag-ici", i: 2 });
    }
    scenes.ensemble = scene;
    scene.ecarter();
  }

  // ---------- Zoom sur les prochains jours ----------
  const scenes = {};
  let etat = { etapes: [], previsions: null, choisi: 0, boutons: [] };

  function htmlLigne(periode, prev) {
    if (!prev) return `<p class="glose-ligne">${ico("attente")}<span>${periode === "jour" ? "Jour" : "Nuit"} : pas encore prévu</span></p>`;
    const { icone, texte } = HEXA.decrireCode(prev.code, periode);
    return `<p class="glose-ligne glose-${periode}">${ico(icone)}<span><b>${deg(prev.temp)}</b> ${periode === "jour" ? "max" : "min"} · ${texte}</span></p>`;
  }

  function afficherGlose() {
    const e = etat.etapes[etat.choisi];
    const p = etat.previsions;
    const jour = p ? p[2 * etat.choisi] : null, nuit = p ? p[2 * etat.choisi + 1] : null;
    const alertes = p
      ? HEXA.alertes(jour, nuit).map((a) => `<span class="puce puce-${a.niveau}">${ico(a.icone)}${a.texte}</span>`).join("")
      : "";
    $("glose").innerHTML = `
      <p class="glose-tete"><strong class="jour-date">${dateLongue(e.date)}</strong> <span class="prononce">km ${formatKm(e.kmDepart)} → ${formatKm(e.kmArrivee)}</span></p>
      ${p === null ? '<p class="glose-ligne">Chargement de la météo…</p>' : htmlLigne("jour", jour) + htmlLigne("nuit", nuit)}
      ${alertes ? `<p class="jour-puces">${alertes}</p>` : ""}
      <a class="lien" href="index.html">Voir le détail ${ico("carte")}</a>`;
    etat.boutons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === etat.choisi)));
  }

  function contenuTag(i) {
    const p = etat.previsions;
    const nuit = p ? p[2 * i + 1] : null;
    if (!nuit) return `<b>J${i + 1}</b>`;
    const { icone } = HEXA.decrireCode(nuit.code, "nuit");
    return `<b>J${i + 1}</b>${ico(icone)}<span class="tag-temp">${deg(nuit.temp)}</span>`;
  }

  function dessinerZoom(saisie) {
    const etapes = etat.etapes;
    const kmFin = etapes[etapes.length - 1].kmArrivee;
    const portion = pointsEntre(saisie.kmActuel, kmFin);
    const vue = cadrer(boite(portion), 0.28, 0.9, 12);
    const scene = creerScene($("zoom"), vue,
      `Ta portion du km ${formatKm(saisie.kmActuel)} au km ${formatKm(kmFin)}, avec ${etapes.length} bivouacs`);
    scene.trait(TOUS, "trace");
    scene.trait(portion, "trace-portion");
    const ici = projeterPoint(HEXA.pointAuKm(saisie.kmActuel));
    scene.etiquette(ici, deCote(saisie.kmActuel, -1, vue, 12), "Départ", { classe: "tag-ici", i: 0 });
    etat.boutons = etapes.map((e, i) => {
      const pt = projeterPoint(HEXA.pointAuKm(e.kmArrivee));
      const b = scene.etiquette(pt, deCote(e.kmArrivee, i % 2 ? -1 : 1, vue, 13), contenuTag(i), {
        bouton: true, classe: "tag-bivouac", i: i + 1,
      });
      b.setAttribute("aria-label", `Bivouac du jour ${i + 1}, ${dateLongue(e.date)}, km ${formatKm(e.kmArrivee)}`);
      b.setAttribute("aria-controls", "glose");
      b.addEventListener("click", () => {
        etat.choisi = i;
        afficherGlose();
      });
      return b;
    });
    $("zoom").classList.toggle("chargement", etat.previsions === null);
    scenes.zoom = scene;
    scene.ecarter();
  }

  function afficherListe() {
    const p = etat.previsions;
    $("liste-bivouacs").innerHTML = etat.etapes.map((e, i) => {
      const nuit = p ? p[2 * i + 1] : null;
      const meteo = nuit ? `${deg(nuit.temp)} · ${HEXA.decrireCode(nuit.code, "nuit").texte}` : p === null ? "…" : "pas encore prévu";
      return `<li><b>J${i + 1}</b> ${dateLongue(e.date)}, bivouac au km ${formatKm(e.kmArrivee)} <span>${meteo}</span></li>`;
    }).join("");
  }

  async function demarrer() {
    const saisie = HEXA.saisieEnregistree();
    if (!saisie) {
      $("sans-saisie").hidden = false;
      dessinerEnsemble(null);
      return;
    }
    etat.etapes = HEXA.calculerEtapes({ ...saisie, nbJours: HEXA.NB_JOURS, kmTotal: HEXA.KM_TOTAL });
    const kmFin = etat.etapes[etat.etapes.length - 1].kmArrivee;
    $("bloc-zoom").hidden = false;
    $("titre-zoom").textContent = etat.etapes.length > 1 ? `Tes ${etat.etapes.length} prochains bivouacs` : "Ton dernier bivouac";
    $("resume-zoom").textContent = `km ${formatKm(saisie.kmActuel)} → ${formatKm(kmFin)}, à ${formatKm(saisie.kmParJour)} km par jour`;
    dessinerEnsemble(saisie, kmFin);

    etat.previsions = null;
    dessinerZoom(saisie);
    afficherGlose();
    afficherListe();

    const demandes = etat.etapes.flatMap((e) => [
      { point: HEXA.pointAuKm(e.kmDepart), date: e.date, periode: "jour" },
      { point: HEXA.pointAuKm(e.kmArrivee), date: e.date, periode: "nuit" },
    ]);
    try {
      etat.previsions = await HEXA.getPrevisions(demandes);
    } catch (_) {
      etat.previsions = [];
      $("erreur-carte").hidden = false;
    }
    etat.boutons.forEach((b, i) => (b.innerHTML = contenuTag(i)));
    $("zoom").classList.remove("chargement");
    scenes.zoom.ecarter();
    afficherGlose();
    afficherListe();
  }

  // Les étiquettes se replacent quand la largeur change ou que les polices arrivent.
  let attente;
  const replacer = () => Object.values(scenes).forEach((sc) => sc.ecarter());
  addEventListener("resize", () => {
    clearTimeout(attente);
    attente = setTimeout(replacer, 150);
  });
  if (document.fonts) document.fonts.ready.then(replacer);

  demarrer();
})();
