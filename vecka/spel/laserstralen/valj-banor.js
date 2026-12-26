// Väljer veckans fem banor och skriver in dem i laserstralen.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör: node vecka/spel/laserstralen/valj-banor.js [frö]   (utan frö: ett hemligt slumpat frö, tar några sekunder)
// Samma frö ger samma banor. Varje bana byggs av skapaBana (OMGANG i laserstralen.js) och kontrolleras igen
// med franText: exakt en väg genom alla mål, och startläget är inte klart.
// Veckans banor skrivs förvrängda (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var g = { console: console };
vm.createContext(g);
g.globalThis = g;
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
g.Hemlig = Hemlig;
var gem = fs.readFileSync(path.join(rot, 'js', 'gemensam.js'), 'utf8');
vm.runInContext(gem.slice(gem.indexOf('function hashStrang'), gem.indexOf('function dagensSlump')) + ';globalThis.skapaSlump = skapaSlump;', g);
var fil = path.join(__dirname, 'laserstralen.js');
var kod = fs.readFileSync(fil, 'utf8');
vm.runInContext(kod, g);
var L = g.Laserstralen;

var fro = process.argv[2] || crypto.randomBytes(12).toString('hex');
var KANDIDATER = 60;   // godkända banor per nivå att välja bland

function bitar(x) { var k = 0; while (x) { k += x & 1; x >>>= 1; } return k; }
// Poäng: fler speglar på vägen, fler som står fel från början och fler studsar innan strålen når första målet är bättre.
function poang(b) {
  var fel = 0;
  b.speglar.forEach(function (_, j) { if (b.rorda & (1 << j) && b.start[j] !== b.losning[j]) fel++; });
  return bitar(b.rorda) * 3 + fel * 2;
}

var banor = L.OMGANG.map(function (krav, nr) {
  var slump = g.skapaSlump(fro + '-' + (nr + 1)), bast = null, bastP = -1;
  for (var k = 0; k < KANDIDATER; k++) {
    var t = L.skapaBana(krav, slump, 20000);
    if (!t) continue;
    var b = L.franText(t);
    if (b.antalVagar !== 1 || L.stral(b, b.start).klar || !L.stral(b, b.losning).klar) throw new Error('Bana ' + (nr + 1) + ' klarade inte kontrollen');
    var p = poang(b);
    if (p > bastP) { bastP = p; bast = t; }
  }
  if (!bast) throw new Error('Ingen bana ' + (nr + 1));
  return bast;
});

var ny = kod.replace(/(\/\/ VECKANS-START\n)[\s\S]*?(\n\s*\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(banor) + "'" + b;
});
fs.writeFileSync(fil, ny);
console.log('Fem banor valda (' + banor.map(function (t) { return (t.length - 1) + '×' + (t.length - 1); }).join(', ') + '), förvrängda i laserstralen.js.');
