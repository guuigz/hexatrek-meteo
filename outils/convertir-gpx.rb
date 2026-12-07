# Convertit la trace GPX de l'Hexatrek en un point par kilomètre, avec altitude.
#
# Usage :  ruby outils/convertir-gpx.rb chemin/vers/HexaTrek_Thru-Hike.gpx
# Produit : js/trace.js
#
# Le GPX ne contient pas d'altitude : on la demande à l'API Elevation d'Open-Meteo
# (modèle de terrain Copernicus 90 m), par lots de 100 points.
require "net/http"
require "json"
require "uri"

gpx = ARGV[0] or abort "Usage : ruby #{$0} fichier.gpx"
sortie = File.expand_path("../js/trace.js", __dir__)

# 1. Lecture des points (regex : bien plus rapide que REXML sur 9 Mo).
points = File.read(gpx).scan(/<trkpt\s+lat="([-\d.]+)"\s+lon="([-\d.]+)"/).map { |a, o| [a.to_f, o.to_f] }
abort "Aucun <trkpt> trouvé" if points.empty?
puts "#{points.size} points lus"

R = 6_371.0088
def distance(p, q)
  rad = Math::PI / 180
  dlat = (q[0] - p[0]) * rad
  dlon = (q[1] - p[1]) * rad
  h = Math.sin(dlat / 2)**2 + Math.cos(p[0] * rad) * Math.cos(q[0] * rad) * Math.sin(dlon / 2)**2
  2 * R * Math.asin(Math.sqrt(h))
end

# 2. Échantillonnage : un point à chaque kilomètre entier (interpolation linéaire).
echantillons = [points.first]
cumul = 0.0
prochain = 1.0
points.each_cons(2) do |p, q|
  d = distance(p, q)
  while d > 0 && cumul + d >= prochain
    t = (prochain - cumul) / d
    echantillons << [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    prochain += 1
  end
  cumul += d
end
echantillons << points.last # point d'arrivée (km non entier)
km_total = cumul.round(1)
puts "Distance totale : #{km_total} km, #{echantillons.size} points"

# 3. Altitudes via Open-Meteo.
altitudes = []
echantillons.each_slice(100).with_index do |lot, i|
  lat = lot.map { |p| p[0].round(5) }.join(",")
  lon = lot.map { |p| p[1].round(5) }.join(",")
  uri = URI("https://api.open-meteo.com/v1/elevation?latitude=#{lat}&longitude=#{lon}")
  essais = 0
  begin
    rep = Net::HTTP.get_response(uri)
    raise "HTTP #{rep.code}" unless rep.is_a?(Net::HTTPSuccess)
    altitudes.concat(JSON.parse(rep.body)["elevation"])
  rescue => e
    essais += 1
    raise if essais > 5
    puts "\n#{e.message}, nouvel essai dans 60 s…"
    sleep 60 # 429 = quota par minute dépassé
    retry
  end
  puts "Altitudes : lot #{i + 1}/#{(echantillons.size / 100.0).ceil}"
  sleep 12 # chaque point compte comme un appel : on reste sous ~600 appels/minute
end
puts

# 4. Écriture : [lat, lon, altitude] par km, format compact.
lignes = echantillons.each_with_index.map do |p, i|
  "[#{p[0].round(5)},#{p[1].round(5)},#{altitudes[i].round}]"
end
File.write(sortie, <<~JS)
  // Trace de l'Hexatrek : un point par kilomètre, de Wissembourg (km 0) à Hendaye.
  // Généré par outils/convertir-gpx.rb à partir du GPX officiel. Ne pas modifier à la main.
  // Format : [latitude, longitude, altitude en m] ; l'indice du tableau est le km.
  window.HEXA = window.HEXA || {};
  HEXA.KM_TOTAL = #{km_total};
  HEXA.TRACE_BRUTE = [
  #{lignes.each_slice(8).map { |l| l.join(",") }.join(",\n")}
  ];
JS
puts "Écrit : #{sortie}"
