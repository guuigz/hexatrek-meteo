---
version: 1
slug: "carte-html"
primary_target: "carte.html"
related_targets: ["js/carte.js"]
---

# Surface : carte (carte.html)

Mode : Operate. Public : randonneurs de l'Hexatrek, en préparation et sur le sentier.
Tâche : voir où tombent ses prochains bivouacs sur la trace et le temps de chaque nuit, puis situer sa portion sur les 3 011 km.
Contraintes : SVG dessiné depuis js/trace.js, pas de fond de carte ni de dépendance ; une seule requête Open-Meteo ; saisie reprise de la page Météo (localStorage).
Moment mémorable : le zoom sur la portion, chaque bivouac étiqueté comme un mot de la scène d'Otterly.

## Direction contract

THESIS: La trace se lit d'un trait d'encre ; les bivouacs y sont des étiquettes cerclées qu'on touche pour lire leur glose.

OWN-WORLD: Bandeau jaune soleil (#fbea5a) en tête, papier blanc dessous, encre presque noire (#161616). Traits d'encre de 2 px sur les cartes, les champs et les étiquettes, rayons modestes (0,35 à 0,7 rem). Bleu (#1c55c4) pour la nuit et pour le pointillé qui signale ce qui se touche ; rouge (#d12a22) réservé au danger. Titres en Caprasimo (serif display ronde et grasse), texte en Lexend, deux polices auto-hébergées. Icônes météo SVG maison, trait arrondi régulier. Thème sombre d'encre pour la tente, le jaune y devient l'accent.

STORY: Le marcheur voit sa portion en bleu, touche un bivouac, lit le temps du jour et de la nuit, et revient au détail sur la page Météo.

FIRST VIEWPORT: Mobile 390 px. Bandeau jaune avec nav et « Le sentier, d'un trait. » ; dessous, le zoom sur les prochains bivouacs : pointillé de la trace entière, portion bleue épaisse, étiquettes J1…J10 avec icône et min de nuit, « Départ » sur jaune.

FORM: seed:8f5fa038d5dde7a5 (monde remplacé par l'utilisateur) : « Utilise la DA de ce site plutot: https://impeccable.style/gallery/view/a34a229c58c3067c/ » (démo « Children's reading », Otterly) : jaune soleil, encre, papier, Caprasimo + Lexend, traits de 2 px, pointillé bleu sous ce qui se touche, entrées de dictionnaire. Adaptation Operate : pas d'illustration, pas de grandes sections marketing ; la page reste un outil. Geste signature : l'entrée jour se déplie comme la glose d'Otterly, en deux panneaux, « jour » sur jaune pâle et « nuit » sur bleu, avec un dévoilement par clip-path. Page dérivée de la page Météo : même monde, étiquettes et traits de rappel repris de la scène illustrée d'Otterly.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
