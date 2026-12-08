---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface : page unique (index.html)

Mode : Operate. Public : randonneurs de l'Hexatrek, sur le sentier (soleil, tente) et en préparation.
Tâche : saisir date, km, rythme ; lire en un coup d'œil la météo de chaque jour à l'endroit où on sera.
Contraintes : site statique, aucune dépendance, données Open-Meteo réelles, 10 jours max.
Moment mémorable : la paire jour / nuit de chaque étape, lisible d'un regard.

## Direction contract

THESIS: Un carnet de marche ensoleillé qui lit la météo comme un dictionnaire : chaque jour est une entrée (la date en vedette, le kilométrage en prononciation, le temps en définition), et la nuit au bivouac se lit juste à côté. Refuse le dégradé de ciel bleu et le gros chiffre unique des applis météo de lieu fixe.

OWN-WORLD: Bandeau jaune soleil (#fbea5a) en tête, papier blanc dessous, encre presque noire (#161616). Traits d'encre de 2 px sur les cartes, les champs et les étiquettes, rayons modestes (0,35 à 0,7 rem). Bleu (#1c55c4) pour la nuit et pour le pointillé qui signale ce qui se touche ; rouge (#d12a22) réservé au danger. Titres en Caprasimo (serif display ronde et grasse), texte en Lexend, deux polices auto-hébergées. Icônes météo SVG maison, trait arrondi régulier. Thème sombre d'encre pour la tente, le jaune y devient l'accent.

STORY: Le marcheur comprend où il sera chaque jour, quel temps il fera en marchant et au bivouac, et quel jour demande prudence (neige, orage, gel). Il ajuste sa position ou son rythme d'un geste.

FIRST VIEWPORT: Mobile 390 px. Bandeau jaune : mot-symbole « hexatrek météo. » au point rouge, phrase d'usage en Caprasimo avec un pointillé bleu, puis la fiche de saisie blanche cerclée d'encre (départ, km, km/jour) et le bouton encre « Voir ma météo ». Un trait d'encre ferme le bandeau. Dessous, les entrées jour : pastille d'icône, date en Caprasimo, « km 1 320 → 1 342 » en prononciation, état en clair, max en Caprasimo et min de nuit en bleu ; étiquettes cerclées pour les jours à risque. Barre basse encre, atteignable au pouce, qui rappelle la position et ramène au formulaire.

FORM: seed:8f5fa038d5dde7a5 (monde remplacé par l'utilisateur) : « Utilise la DA de ce site plutot: https://impeccable.style/gallery/view/a34a229c58c3067c/ » (démo « Children's reading », Otterly) : jaune soleil, encre, papier, Caprasimo + Lexend, traits de 2 px, pointillé bleu sous ce qui se touche, entrées de dictionnaire. Adaptation Operate : pas d'illustration, pas de grandes sections marketing ; la page reste un outil. Geste signature : l'entrée jour se déplie comme la glose d'Otterly, en deux panneaux, « jour » sur jaune pâle et « nuit » sur bleu, avec un dévoilement par clip-path.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
