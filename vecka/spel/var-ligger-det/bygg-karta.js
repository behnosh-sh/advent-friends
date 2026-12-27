// Bygger karta.js (land och landsgränser i längd och bredd, till jordgloben) från Natural Earth via world-atlas 2.0.2.
// Körs en gång, utanför repot finns paketen:
//   mkdir /tmp/kart && cd /tmp/kart && npm i world-atlas@2.0.2 topojson-client@3 topojson-simplify@3
//   NODE_PATH=/tmp/kart/node_modules node vecka/spel/var-ligger-det/bygg-karta.js
// Varje ring sparas som en platt lista [lon, lat, lon, lat, ...] med två decimaler. index.html gör GeoJSON av dem
// och ritar med d3-geo (vendor/), som klipper vid horisonten och följer ringarnas varvriktning från world-atlas.
var fs = require('fs'), path = require('path');
var topojson = require('topojson-client'), forenkla = require('topojson-simplify');
var topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-50m.json'), 'utf8'));
// Förenklas så att kartan blir lagom stor (BEHALL styr hur mycket som behålls), med bevarad topologi.
var BEHALL = +(process.env.BEHALL || 0.12);
topo = forenkla.presimplify(topo, forenkla.sphericalTriangleArea);
topo = forenkla.simplify(topo, forenkla.quantile(topo, BEHALL));

// En ring som platt lista. Punkter som blir likadana efter avrundning hoppas över.
function ring(punkter) {
  var lista = [], forra = null;
  punkter.forEach(function (p) {
    var s = p[0].toFixed(2) + ',' + p[1].toFixed(2);
    if (s !== forra) { lista.push(+p[0].toFixed(2), +p[1].toFixed(2)); forra = s; }
  });
  return lista;
}
// Små öar under en viss storlek (kvadratgrader) tas bort för att hålla filen liten. Påskön är precis stor nog.
function area(punkter) {
  var a = 0;
  for (var i = 0, j = punkter.length - 1; i < punkter.length; j = i++) a += (punkter[j][0] + punkter[i][0]) * (punkter[j][1] - punkter[i][1]);
  return Math.abs(a / 2);
}

var land = [];
topojson.feature(topo, topo.objects.countries).features.forEach(function (f) {
  if (!f.geometry) return;
  var polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  polys.forEach(function (poly) {
    if (area(poly[0]) < 0.01) return;
    land.push(poly.filter(function (r, i) { return i === 0 || area(r) >= 0.05; }).map(ring));
  });
});
var granser = topojson.mesh(topo, topo.objects.countries, function (a, b) { return a !== b; }).coordinates.map(ring);

var fil = '// Byggd av bygg-karta.js från Natural Earth 1:50m (public domain) via world-atlas 2.0.2, förenklad. Ändra inte för hand.\n' +
  '// land: polygoner (ringar som [lon, lat, lon, lat, ...]), granser: landsgränser som linjer.\n' +
  'window.VarLiggerKarta = {\n  land: ' + JSON.stringify(land) + ',\n  granser: ' + JSON.stringify(granser) + '\n};\n';
fs.writeFileSync(path.join(__dirname, 'karta.js'), fil);
console.log('karta.js: ' + Math.round(fil.length / 1024) + ' kB');
