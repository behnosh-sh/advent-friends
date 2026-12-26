// Väljer veckans citat och skriver in det i kryptogram.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/kryptogram/valj-citat.js kandidater.json
// kandidater.json (utanför repot): [{ "text": "...", "vem": "..." }, ...]
// Citat med 55–100 bokstäver som inte är övningscitat godkänns, och ett väljs med en hemlig slump.
// Det skrivs förvrängt (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var K = require('./kryptogram.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange en fil med kandidater.'); process.exit(1); }
var ovning = K.OVNING.map(function (c) { return K.normalisera(c.text); });
var lista = JSON.parse(fs.readFileSync(fil, 'utf8')).filter(function (c) {
  var n = K.antalBokstaver(c.text);
  return c.text && c.vem && n >= 55 && n <= 100 && ovning.indexOf(K.normalisera(c.text)) === -1 &&
    K.bokstaver(c.text).length >= 15;
});
if (!lista.length) { console.error('Inget citat godkändes.'); process.exit(1); }
var valt = lista[crypto.randomInt(lista.length)];

var js = path.join(__dirname, 'kryptogram.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom({ text: valt.text, vem: valt.vem }) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Valde ett av ' + lista.length + ' godkända citat. Det står förvrängt i kryptogram.js.');
