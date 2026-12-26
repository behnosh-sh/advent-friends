// Skriver figurerna i sju-bitar.js: övningsfigurerna i klartext (från ovning.json) och veckans tre förvrängda.
// Kör från repots rot: node vecka/spel/sju-bitar/figurer.js [veckans.json]
//   ovning.json och veckans.json: [[namn, nivå 0–2, [[k, f, [a, b], [a, b]] × 7]], ...] (x = a + b·√2/2, se packa i sju-bitar.js).
//   Utan veckans.json ändras bara övningsfigurerna. Veckans fil ska ligga utanför repot (Behnosh tävlar själv),
//   och skriptet skriver aldrig ut veckans figurer.
// Figurerna togs fram med slumpa-figurer.js (spegelsymmetriska, bitarna kant mot kant), valdes för hand och fick namn.
var fs = require('fs'), path = require('path');
var Hemlig = require('../../../js/hemlig.js');
var S = require('./sju-bitar.js');
var FIL = path.join(__dirname, 'sju-bitar.js');

function las(fil) {
  var lista = JSON.parse(fs.readFileSync(fil, 'utf8'));
  lista.forEach(function (p, n) {
    var fig = S.packaUpp(p), fel = S.kontrollera(fig);
    if (fel.length) throw new Error('figur ' + (n + 1) + ': ' + fel.join(', '));
    if (!S.arKlar(fig, fig.bitar)) throw new Error('figur ' + (n + 1) + ': lösningen täcker inte siluetten');
    var st = S.storlek(fig);
    if (st[0] > 7 || st[1] > 7) throw new Error('figur ' + (n + 1) + ' är för stor');
  });
  return lista;
}

var text = fs.readFileSync(FIL, 'utf8');
var ovning = las(path.join(__dirname, 'ovning.json'));
[0, 1, 2].forEach(function (n) {
  if (ovning.filter(function (p) { return p[1] === n; }).length < 2) throw new Error('för få övningsfigurer på nivå ' + n);
});
var rader = ovning.map(function (p) { return '    ' + JSON.stringify(p) + ','; }).join('\n');
text = text.replace(/(\/\/ OVNING-START\n)[\s\S]*?(\s*\/\/ OVNING-SLUT)/, function (_, a, b) { return a + rader + b; });

if (process.argv[2]) {
  var veckans = las(path.resolve(process.argv[2]));
  if (veckans.length !== 3 || veckans.some(function (p, i) { return p[1] !== i; })) throw new Error('veckans ska vara tre figurer, nivå 0, 1, 2');
  var ovNyckel = ovning.map(function (p) { return JSON.stringify(p[2]); });
  if (veckans.some(function (p) { return ovNyckel.indexOf(JSON.stringify(p[2])) !== -1; })) throw new Error('en av veckans figurer är en övningsfigur');
  var gomt = Hemlig.gom(veckans);
  text = text.replace(/(\/\/ VECKANS-START\n\s*)'[^']*'/, function (_, a) { return a + "'" + gomt + "'"; });
}
fs.writeFileSync(FIL, text);
console.log('Skrev ' + ovning.length + ' övningsfigurer' + (process.argv[2] ? ' och veckans tre (förvrängda)' : '') + ' i sju-bitar.js.');
