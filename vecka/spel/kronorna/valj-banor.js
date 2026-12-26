// Väljer veckans tre banor och skriver in dem i kronorna.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör: node vecka/spel/kronorna/valj-banor.js [frö]   (standard: kronorna-2027-04-10)
// Samma frö ger samma banor. Varje bana kontrolleras av lösaren: en enda lösning, löses med logik,
// rätt svårighet (OMGANG i kronorna.js) och inget fält med bara en ruta.
var fs = require('fs'), path = require('path'), vm = require('vm');
var rot = path.join(__dirname, '..', '..', '..');
var g = { console: console };
vm.createContext(g);
g.globalThis = g;
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
g.Hemlig = Hemlig;
// Veckans banor skrivs förvrängda (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
function gomt(text) { return "    '" + Hemlig.gom(new Function('return [' + text + '];')()) + "'"; }
var gem = fs.readFileSync(path.join(rot, 'js', 'gemensam.js'), 'utf8');
vm.runInContext(gem.slice(gem.indexOf('function hashStrang'), gem.indexOf('function nySlump')) + ';globalThis.skapaSlump = skapaSlump;', g);
var fil = path.join(__dirname, 'kronorna.js');
var kod = fs.readFileSync(fil, 'utf8');
vm.runInContext(kod, g);
var K = g.Kronorna;

var fro = process.argv[2] || 'kronorna-2027-04-10';
var KANDIDATER = 200;   // så många godkända banor per nivå att välja bland

// Poäng för hur bra en bana är som veckans: några steg på svåraste nivån och fler tankesteg är bättre,
// ett jättestort fält är sämre (det ser tråkigt ut och blir lätt utfyllnad).
function poang(b) {
  var svar = b.steg[b.niva], mitt = b.steg[2] + b.steg[3] + b.steg[4];
  var st = new Array(b.n).fill(0);
  b.falt.forEach(function (f) { st[f]++; });
  var storsta = Math.max.apply(null, st);
  return Math.min(svar, 3) * 10 + Math.min(mitt, 10) - Math.max(0, storsta - 2 * b.n) * 3;
}

var valda = K.OMGANG.map(function (krav, nr) {
  var slump = g.skapaSlump(fro + '-' + (nr + 1)), lista = [];
  while (lista.length < KANDIDATER) {
    var b = K.skapaBana(krav, slump, 100000);
    if (b.niva >= krav.min && b.niva <= krav.max && b.steg[b.niva] >= krav.minSteg) lista.push(b);
  }
  lista.sort(function (a, b) { return poang(b) - poang(a); });
  return lista[0];
});

var rader = valda.map(function (b, nr) {
  var text = K.tillText(b.n, b.falt);
  var kontroll = K.franText(text);
  if (kontroll.niva !== b.niva) throw new Error('Bana ' + (nr + 1) + ' gick inte att läsa tillbaka');
  console.log('Bana ' + (nr + 1) + ': ' + b.n + '×' + b.n + ', svåraste nivå ' + b.niva + ', steg per nivå ' + b.steg.slice(1).join('/'));
  return '    // Bana ' + (nr + 1) + ': ' + b.n + '×' + b.n + ', nivå ' + b.niva + ', steg ' + b.steg.slice(1).join('/') + ' (frö ' + fro + ')\n' +
    '    [' + text.map(function (t) { return "'" + t + "'"; }).join(', ') + ']' + (nr < valda.length - 1 ? ',' : '');
});

var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) { return a + gomt(rader.join('\n')) + '\n' + b; });
fs.writeFileSync(fil, ny);
console.log('Skrivet i ' + path.relative(rot, fil));
