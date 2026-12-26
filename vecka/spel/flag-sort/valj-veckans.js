// Väljer veckans tre omgångar och skriver in dem i flag-sort.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/flag-sort/valj-veckans.js
// Kategorierna, länderna och startordningen väljs med en hemlig slump (crypto). De skrivs förvrängda
// (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var F = require('./flag-sort.js');

function rng() { return crypto.randomInt(0, 2 ** 32) / 2 ** 32; }
var rundor = F.skapa(rng);
if (!F.giltig(rundor)) { console.error('Omgångarna godkändes inte.'); process.exit(1); }

var js = path.join(__dirname, 'flag-sort.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(rundor) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Veckans tre omgångar är valda. De står förvrängda i flag-sort.js.');
