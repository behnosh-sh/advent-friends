// Väljer veckans fem platser och skriver in dem i platser.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/var-ligger-det/valj-platser.js kandidater.json
// kandidater.json (utanför repot): [{ "namn", "land", "lat", "lon", "typ": "stad|natur|byggnad", "kontinent": "EU|AS|AF|NA|SA|OC" }, ...]
// Väljer med en hemlig slump tre städer och två kända platser (natur eller byggnad) som inte är övningsplatser,
// från minst tre kontinenter och minst 1 500 km från varandra.
// De skrivs förvrängda (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var P = require('./platser.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange en fil med kandidater.'); process.exit(1); }
var ovning = P.OVNING.map(function (p) { return P.normalisera(p.namn); });
var lista = JSON.parse(fs.readFileSync(fil, 'utf8')).filter(function (p) {
  return p.namn && p.land && P.varldsdel(p.kontinent, p.lat, p.lon) && typeof p.lat === 'number' && typeof p.lon === 'number' && p.lat < P.NORR && p.lat > P.SODER &&
    ['stad', 'natur', 'byggnad'].indexOf(p.typ) !== -1 && ovning.indexOf(P.normalisera(p.namn)) === -1;
});
var stader = lista.filter(function (p) { return p.typ === 'stad'; });
var sevart = lista.filter(function (p) { return p.typ !== 'stad'; });
if (stader.length < 3 || sevart.length < 2) { console.error('För få godkända kandidater.'); process.exit(1); }

function dra(fran) { return fran[crypto.randomInt(fran.length)]; }
function passar(valda) {
  for (var i = 0; i < valda.length; i++) for (var j = i + 1; j < valda.length; j++) {
    if (valda[i] === valda[j] || P.avstand(valda[i].lat, valda[i].lon, valda[j].lat, valda[j].lon) < 1500) return false;
  }
  return new Set(valda.map(function (p) { return p.kontinent; })).size >= 3;
}
var valda = null;
for (var forsok = 0; forsok < 100000 && !valda; forsok++) {
  var v = [dra(stader), dra(stader), dra(stader), dra(sevart), dra(sevart)];
  if (passar(v)) valda = v;
}
if (!valda) { console.error('Hittade inga fem platser som passar.'); process.exit(1); }
// Hemlig ordning.
for (var i = valda.length - 1; i > 0; i--) { var j = crypto.randomInt(i + 1), t = valda[i]; valda[i] = valda[j]; valda[j] = t; }
valda = valda.map(function (p) { return { namn: p.namn, land: p.land, lat: p.lat, lon: p.lon, typ: p.typ, del: P.varldsdel(p.kontinent, p.lat, p.lon) }; });

var js = path.join(__dirname, 'platser.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valda) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Valde fem av ' + lista.length + ' godkända platser (' + stader.length + ' städer, ' + sevart.length + ' sevärdheter). De står förvrängda i platser.js.');
