// Väljer veckans tre banor och skriver in dem i broarna.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör: node vecka/spel/broarna/valj-banor.js [frö]   (standard: broarna-2027-10-02, tar ca en halv minut)
// Samma frö ger samma banor. Varje bana kontrolleras av lösaren (löses med logik, rätt svårighet enligt
// OMGANG i broarna.js) och av antalLosningar (exakt en lösning).
// Veckans banor skrivs förvrängda (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), vm = require('vm');
var rot = path.join(__dirname, '..', '..', '..');
var g = { console: console };
vm.createContext(g);
g.globalThis = g;
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
g.Hemlig = Hemlig;
var gem = fs.readFileSync(path.join(rot, 'js', 'gemensam.js'), 'utf8');
vm.runInContext(gem.slice(gem.indexOf('function hashStrang'), gem.indexOf('function dagensSlump')) + ';globalThis.skapaSlump = skapaSlump;', g);
var fil = path.join(__dirname, 'broarna.js');
var kod = fs.readFileSync(fil, 'utf8');
vm.runInContext(kod, g);
var B = g.Broarna;

var fro = process.argv[2] || 'broarna-2027-10-02';
var KANDIDATER = 80;   // så många godkända banor per nivå att välja bland

// Poäng: fler tankesteg på svåraste nivån, fler steg på nivå 2 och fler öar är bättre.
function poang(b) {
  return Math.min(b.steg[b.niva], 4) * 10 + Math.min(b.steg[2], 8) * 2 + b.oar.length;
}

var valda = B.OMGANG.map(function (krav, nr) {
  var slump = g.skapaSlump(fro + '-' + (nr + 1)), lista = [];
  while (lista.length < KANDIDATER) {
    var b = B.skapaBana(krav, slump, 5000);
    if (b && b.niva >= krav.min && b.niva <= krav.max && b.steg[b.niva] >= krav.minSteg) lista.push(b);
  }
  lista.sort(function (a, b) { return poang(b) - poang(a); });
  return lista[0];
});

var banor = valda.map(function (b, nr) {
  var text = B.tillText(b), kontroll = B.franText(text);
  if (kontroll.niva !== b.niva || B.antalLosningar(kontroll, 2) !== 1) throw new Error('Bana ' + (nr + 1) + ' klarade inte kontrollen');
  console.log('Bana ' + (nr + 1) + ': ' + b.n + '×' + b.n + ', ' + b.oar.length + ' öar, svåraste nivå ' + b.niva + ', steg per nivå ' + b.steg.slice(1).join('/'));
  return text;
});

var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(banor) + "'\n" + b;
});
fs.writeFileSync(fil, ny);
console.log('Skrivet i ' + path.relative(rot, fil));
