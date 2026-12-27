// Väljer veckans fem frågor och skriver in dem förvrängda i gissning.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/gissningsdagen/valj-fragor.js bank.json
// bank.json (UTANFÖR repot): [{ f: [fråga, svar, enhet, fakta], sommar: true|false }, …]
// Veckans omgång: 2 sommarfrågor + 3 andra, valda med en hemlig slump och blandade. Skrivs inte ut,
// eftersom Behnosh tävlar själv. Frågorna får inte finnas bland övningsfrågorna.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require(path.join(__dirname, '..', '..', '..', 'js', 'hemlig.js'));
var G = require('./gissning.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange bank.json.'); process.exit(1); }
var bank = JSON.parse(fs.readFileSync(path.resolve(fil), 'utf8'));
var fel = bank.filter(function (x) {
  var f = x.f;
  return !(f.length === 4 && typeof f[0] === 'string' && f[1] > 0 && f[2] && f[3]) ||
    G.OVNING.some(function (o) { return o[0] === f[0]; });
});
if (fel.length) { console.error(fel.length + ' frågor är felaktiga eller finns redan i övningen.'); process.exit(1); }

function valj(lista, n) {
  lista = lista.slice();
  var ut = [];
  while (ut.length < n) ut.push(lista.splice(crypto.randomInt(lista.length), 1)[0]);
  return ut;
}
var valda = valj(bank.filter(function (x) { return x.sommar; }), 2)
  .concat(valj(bank.filter(function (x) { return !x.sommar; }), 3))
  .map(function (x) { return x.f; });
valda = valj(valda, valda.length);

var js = path.join(__dirname, 'gissning.js'), kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valda) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Veckans ' + valda.length + ' frågor står förvrängda i gissning.js (valda bland ' + bank.length + ').');
