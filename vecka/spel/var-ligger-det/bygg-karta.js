// Bygger karta.js (land och landsgränser som SVG-banor) från Natural Earth via paketet world-atlas 2.0.2.
// Körs en gång, utanför repot finns paketen:
//   mkdir /tmp/kart && cd /tmp/kart && npm i world-atlas@2.0.2 topojson-client@3 topojson-simplify@3
//   NODE_PATH=/tmp/kart/node_modules node vecka/spel/var-ligger-det/bygg-karta.js
// Projektionen är Millers (samma som i platser.js), beskuren till 84° N – 57° S (Antarktis är inte med).
var fs = require('fs'), path = require('path');
var topojson = require('topojson-client'), forenkla = require('topojson-simplify');
var P = require('./platser.js');
var topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-50m.json'), 'utf8'));
// Förenklas så att kartan blir lagom stor (BEHALL = andel punkter som behålls), med bevarad topologi.
var BEHALL = +(process.env.BEHALL || 0.12);
topo = forenkla.presimplify(topo, forenkla.sphericalTriangleArea);
topo = forenkla.simplify(topo, forenkla.quantile(topo, BEHALL));

var KORN = 0.05;   // avrundning i kartenheter (grader i x-led)
function tal(v) { return String(Math.round(v / KORN) * KORN === 0 ? 0 : +(Math.round(v / KORN) * KORN).toFixed(2)); }

// En ring som SVG-bana. Punkter som hamnar på samma ruta efter avrundning hoppas över.
// Ringar som korsar datumgränsen (t.ex. Rysslands östspets) vecklas ut så att de blir sammanhängande,
// och ritas en gång till förskjutna ett varv, så att båda halvorna syns. Det som hamnar utanför kartan klipps bort.
function ring(punkter, stang) {
  var lon = [], forra = null, skift = 0;
  punkter.forEach(function (p) {
    if (forra !== null && p[0] + skift - forra > 180) skift -= 360;
    else if (forra !== null && p[0] + skift - forra < -180) skift += 360;
    forra = p[0] + skift;
    lon.push([forra, p[1]]);
  });
  var bana = enRing(lon, stang, 0);
  if (lon.some(function (p) { return p[0] > 180; })) bana += enRing(lon, stang, -360);
  if (lon.some(function (p) { return p[0] < -180; })) bana += enRing(lon, stang, 360);
  return bana;
}
function enRing(punkter, stang, dx) {
  var ut = [], forra = null;
  punkter.forEach(function (p) {
    var xy = P.projicera(p[1], p[0] + dx);
    var s = tal(xy[0]) + ' ' + tal(xy[1]);
    if (s !== forra) { ut.push(s); forra = s; }
  });
  if (ut.length < (stang ? 4 : 2)) return '';
  return 'M' + ut.join('L') + (stang ? 'Z' : '');
}
// Små öar under en viss storlek tas bort för att hålla filen liten.
function area(punkter) {
  var a = 0;
  for (var i = 0, j = punkter.length - 1; i < punkter.length; j = i++) a += (punkter[j][0] + punkter[i][0]) * (punkter[j][1] - punkter[i][1]);
  return Math.abs(a / 2);
}

// Varje land för sig (inte sammanslaget), så att länder som korsar datumgränsen förblir delade där.
var land = topojson.feature(topo, topo.objects.countries).features.filter(function (f) { return f.properties.name !== 'Antarctica' && f.geometry; });
var landBana = '';
land.forEach(function (f) {
  var polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  polys.forEach(function (poly) {
    poly.forEach(function (r, i) { if (i === 0 && area(r) < 0.02) return; if (i > 0 && area(r) < 0.05) return; landBana += ring(r, true); });
  });
});
var granser = topojson.mesh(topo, topo.objects.countries, function (a, b) { return a !== b; });
var gransBana = '';
granser.coordinates.forEach(function (l) { gransBana += ring(l, false); });

var ut = '// Byggd av bygg-karta.js från Natural Earth 1:50m (public domain) via world-atlas 2.0.2, förenklad. Ändra inte för hand.\n' +
  'window.VarLiggerKarta = {\n  land: \'' + landBana + '\',\n  granser: \'' + gransBana + '\'\n};\n';
fs.writeFileSync(path.join(__dirname, 'karta.js'), ut);
console.log('karta.js: ' + Math.round(ut.length / 1024) + ' kB');
