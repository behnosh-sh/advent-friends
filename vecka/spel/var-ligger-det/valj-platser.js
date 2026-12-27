// Väljer veckans fem sevärdheter och skriver in dem i platser.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/var-ligger-det/valj-platser.js kandidater.json
// kandidater.json (utanför repot): [{ "namn", "wiki", "land", "lat", "lon", "typ": "natur|byggnad",
//   "kontinent": "EU|AS|AF|NA|SA|OC" }, ...]   wiki = den engelska Wikipedia-sidan vars huvudbild visas.
// Väljer med en hemlig slump fem som inte är övningssevärdheter, från minst tre kontinenter och minst 1 500 km
// från varandra. De skrivs förvrängda (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var P = require('./platser.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange en fil med kandidater.'); process.exit(1); }
var ovning = P.OVNING.map(function (p) { return P.normalisera(p.namn); });
var ovningWiki = P.OVNING.map(function (p) { return p.wiki; });
var lista = JSON.parse(fs.readFileSync(fil, 'utf8')).filter(function (p) {
  return p.namn && p.wiki && p.land && typeof p.lat === 'number' && typeof p.lon === 'number' &&
    ['natur', 'byggnad'].indexOf(p.typ) !== -1 && ['EU', 'AS', 'AF', 'NA', 'SA', 'OC'].indexOf(p.kontinent) !== -1 &&
    ovning.indexOf(P.normalisera(p.namn)) === -1 && ovningWiki.indexOf(p.wiki) === -1;
});
if (lista.length < 5) { console.error('För få godkända kandidater.'); process.exit(1); }

function passar(valda) {
  for (var i = 0; i < valda.length; i++) for (var j = i + 1; j < valda.length; j++) {
    if (valda[i] === valda[j] || P.avstand(valda[i].lat, valda[i].lon, valda[j].lat, valda[j].lon) < 1500) return false;
  }
  return new Set(valda.map(function (p) { return p.kontinent; })).size >= 3;
}
var valda = null;
for (var forsok = 0; forsok < 100000 && !valda; forsok++) {
  var v = [];
  for (var k = 0; k < 5; k++) v.push(lista[crypto.randomInt(lista.length)]);
  if (passar(v)) valda = v;
}
if (!valda) { console.error('Hittade inga fem sevärdheter som passar.'); process.exit(1); }
valda = valda.map(function (p) { return { namn: p.namn, wiki: p.wiki, land: p.land, lat: p.lat, lon: p.lon, typ: p.typ }; });

var js = path.join(__dirname, 'platser.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valda) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Valde fem av ' + lista.length + ' godkända sevärdheter. De står förvrängda i platser.js.');
