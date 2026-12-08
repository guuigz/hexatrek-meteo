# Hexatrek Météo

Site mobile qui donne la météo jour par jour le long de l'Hexatrek (Wissembourg → Hendaye),
selon la date de départ, le kilomètre actuel et le rythme en km/jour.

- **Jour** : prévision de 8 h à 18 h au km de départ de la journée.
- **Nuit** : prévision de 20 h à 7 h au km d'arrivée (bivouac).

Trois pages : `index.html` (météo jour par jour), `carte.html` (la trace dessinée en SVG avec tes prochains bivouacs) et `comment.html` (comment ça marche).

Site statique (HTML, CSS, JavaScript), sans dépendance. Météo : [Open-Meteo](https://open-meteo.com/) (CC BY 4.0).

## Régénérer la trace

```bash
ruby outils/convertir-gpx.rb chemin/vers/HexaTrek_Thru-Hike.gpx
```

Produit `js/trace.js` : un point par km, avec l'altitude (API Elevation d'Open-Meteo).
