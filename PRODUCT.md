# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Randonneurs de l'Hexatrek (traversée de la France, ~3 000 km de Wissembourg à Hendaye), francophones,
qui ne connaissent pas l'auteur du site. Ils le consultent autant sur le sentier (téléphone, plein
soleil ou soir au bivouac, réseau et batterie limités, pour décider de l'étape du lendemain) qu'en
préparation (avant le départ ou un jour de repos, pour planifier les jours à venir).

## Product Purpose
Dire au marcheur quel temps il fera **là où il sera**, jour après jour, et pas seulement là où il est.
Il saisit une date de départ, son kilomètre actuel et son rythme en km/jour ; le site projette sa
position sur la trace et donne pour chaque jour une prévision « jour » au km de départ et une
prévision « nuit » au km d'arrivée (bivouac). Réussite : en quelques secondes, le marcheur sait
s'il doit avancer, raccourcir ou s'abriter.

## Positioning
Les applis météo classiques donnent la météo d'un lieu fixe. Ici, la prévision suit la progression
sur la trace réelle de l'Hexatrek, avec l'altitude du sentier (températures corrigées), et sépare
le temps de marche du temps de bivouac.

## Operating Context
- Usage mobile d'abord, souvent d'une main, dehors (forte luminosité) ou de nuit sous tente.
- Consultations courtes et répétées ; les valeurs saisies sont retenues entre deux visites.
- Distances en kilomètres, langue française, fuseau Europe/Paris.

## Capabilities and Constraints
- Site statique (HTML, CSS, JavaScript sans framework ni étape de build), hébergé sur GitHub Pages.
- Trace : `js/trace.js`, un point par km (3 011,1 km mesurés sur le GPX officiel), altitude incluse.
- Météo : API Open-Meteo, sans clé, une requête par recherche ; fenêtre d'environ 14 jours ;
  au-delà, les jours s'affichent « pas encore disponible ».
- Par période : température (max le jour, min la nuit), code météo WMO, vent max, cumul de pluie,
  altitude, lien vers OpenStreetMap.
- Affichage : 10 jours au maximum, s'arrête à Hendaye.
- Pas de noms de sections ni de lieux dans la trace (GPX sans métadonnées).

## Brand Commitments
Nom du site : « Hexatrek Météo ». Ton : tutoiement, phrases courtes. Attribution Open-Meteo (CC BY 4.0)
obligatoire. Le site n'est pas officiel : il ne doit pas reprendre le logo ni l'identité de l'Hexatrek.

## Evidence on Hand
Aucune photo, illustration ni témoignage. Ne rien inventer (pas de faux avis, pas de chiffres de
fréquentation).

## Product Principles
1. La décision du jour d'abord : l'info utile pour demain se lit en un coup d'œil.
2. Lisible dehors comme sous la tente : contraste élevé, chiffres grands, cibles tactiles larges.
3. Honnête sur l'incertitude : dire quand une prévision n'existe pas encore, ne jamais la simuler.
4. Léger : chargement rapide sur réseau faible, aucune dépendance superflue.

## Accessibility & Inclusion
Lisibilité en plein soleil et en mode sombre la nuit ; respecter `prefers-reduced-motion` ;
les icônes météo ont toujours un texte équivalent.
