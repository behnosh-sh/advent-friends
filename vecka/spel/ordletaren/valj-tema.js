// Väljer veckans tema och skriver in det i ordletaren.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/ordletaren/valj-tema.js kandidater.json [lördagens datum, t.ex. 2027-01-16]
// kandidater.json (utanför repot): [{ "tema": "...", "ord": ["...", ... tio ord] }, ...]
// Teman med tio ord på 3–10 bokstäver, där inget ord står inuti ett annat, som inte är övningsteman och
// där rutnätet går att bygga med veckans frö godkänns. Ett väljs med en hemlig slump. Det skrivs förvrängt
// (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require(path.join(__dirname, '..', '..', '..', 'js', 'hemlig.js'));
var O = require('./ordletaren.js');

var fil = process.argv[2], datum = process.argv[3] || '2027-01-16';
if (!fil) { console.error('Ange en fil med kandidater.'); process.exit(1); }
var ovning = O.OVNING.map(function (t) { return t.tema.toLowerCase(); });
var lista = JSON.parse(fs.readFileSync(fil, 'utf8')).map(function (t) {
  return { tema: String(t.tema || '').trim(), ord: (t.ord || []).map(O.normalisera) };
}).filter(function (t) {
  if (!t.tema || t.ord.length !== 10 || new Set(t.ord).size !== 10 || O.ordFel(t.ord).length) return false;
  if (ovning.indexOf(t.tema.toLowerCase()) !== -1) return false;
  try { O.skapa(t, 'ordletaren-' + datum); return true; } catch (e) { return false; }
});
if (!lista.length) { console.error('Inget tema godkändes.'); process.exit(1); }
var valt = lista[crypto.randomInt(lista.length)];

var js = path.join(__dirname, 'ordletaren.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valt) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Valde ett av ' + lista.length + ' godkända teman. Det står förvrängt i ordletaren.js.');
