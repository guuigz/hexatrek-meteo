---
version: 1
slug: "comment-html"
primary_target: "comment.html"
related_targets: []
---

# Surface : comment ça marche (comment.html)

Mode : Read. Public : randonneurs qui veulent savoir d'où vient la météo et jusqu'où s'y fier.
Tâche : comprendre étape, jour, nuit, altitude, prévision, alerte, trace et limites en une lecture.
Contraintes : contenu factuel tiré du code (fenêtres horaires, seuils d'alerte, limite J+14), tutoiement, site non officiel.

## Direction contract

THESIS: Huit entrées de dictionnaire sur bleu, comme la section « How the help works » d'Otterly.

OWN-WORLD: Bandeau jaune soleil (#fbea5a) en tête, papier blanc dessous, encre presque noire (#161616). Traits d'encre de 2 px sur les cartes, les champs et les étiquettes, rayons modestes (0,35 à 0,7 rem). Bleu (#1c55c4) pour la nuit et pour le pointillé qui signale ce qui se touche ; rouge (#d12a22) réservé au danger. Titres en Caprasimo (serif display ronde et grasse), texte en Lexend, deux polices auto-hébergées. Icônes météo SVG maison, trait arrondi régulier. Thème sombre d'encre pour la tente, le jaune y devient l'accent.

STORY: Le lecteur parcourt les huit mots, retient les deux fenêtres jour / nuit et les limites, puis repart vers sa météo ou la carte.

FIRST VIEWPORT: Mobile 390 px. Bandeau jaune avec nav et « Comment ça marche. » ; la section bleue commence avec l'entrée « étape ».

FORM: seed:8f5fa038d5dde7a5 (monde remplacé par l'utilisateur) : « Utilise la DA de ce site plutot: https://impeccable.style/gallery/view/a34a229c58c3067c/ » (démo « Children's reading », Otterly) : jaune soleil, encre, papier, Caprasimo + Lexend, traits de 2 px, pointillé bleu sous ce qui se touche, entrées de dictionnaire. Adaptation Operate : pas d'illustration, pas de grandes sections marketing ; la page reste un outil. Geste signature : l'entrée jour se déplie comme la glose d'Otterly, en deux panneaux, « jour » sur jaune pâle et « nuit » sur bleu, avec un dévoilement par clip-path. Page dérivée de la page Météo.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
