// Väljer veckans gåta och skriver in den i stubinen.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/stubinen/valj-veckans.js kandidater.json
// kandidater.json (utanför repot): ["[ledtråd|svar]", ...]. Varje kandidat kontrolleras (S.kontrollera) och
// en väljs med en hemlig slump. Den skrivs förvrängd (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var S = require('./stubinen.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange filen med kandidater.'); process.exit(1); }
var lista = JSON.parse(fs.readFileSync(fil, 'utf8')).filter(function (t) { return !S.kontrollera(t).length; });
if (!lista.length) { console.error('Ingen kandidat godkändes.'); process.exit(1); }
var vald = lista[crypto.randomInt(lista.length)];

var js = path.join(__dirname, 'stubinen.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(vald) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Valde en av ' + lista.length + ' godkända gåtor. Den står förvrängd i stubinen.js.');
