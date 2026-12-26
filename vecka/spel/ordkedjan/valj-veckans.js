// Väljer veckans kedja och skriver in den i ordkedjan.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/ordkedjan/valj-veckans.js kandidater.json
// kandidater.json (utanför repot) kommer från valj-kedjor.py: [["snow", "ball", ...], ...], 8 ord var.
// En kandidat väljs med en hemlig slump. Den skrivs förvrängd (js/hemlig.js) och skrivs inte ut,
// eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var O = require('./ordkedjan.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange filen med kandidater.'); process.exit(1); }
var ovningsPar = {};
O.OVNING.forEach(function (k) { for (var i = 0; i < 7; i++) ovningsPar[k[i] + k[i + 1]] = true; });
var lista = JSON.parse(fs.readFileSync(fil, 'utf8')).filter(function (k) {
  if (!Array.isArray(k) || k.length !== 8 || new Set(k).size !== 8) return false;
  if (!k.every(function (w) { return /^[a-z]{3,8}$/.test(w); })) return false;
  for (var i = 0; i < 7; i++) if (ovningsPar[k[i] + k[i + 1]]) return false;
  return true;
});
if (!lista.length) { console.error('Ingen kandidat godkändes.'); process.exit(1); }
var vald = lista[crypto.randomInt(lista.length)];

var js = path.join(__dirname, 'ordkedjan.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(vald) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Valde en av ' + lista.length + ' godkända kedjor. Den står förvrängd i ordkedjan.js.');
