// Skriver övningsorden (ord.js) och väljer veckans 10 ord (förvrängda i realfake.js).
//   node vecka/spel/real-or-fake/valj-ord.js bank.js [ordlista ...]
// bank.js (UTANFÖR repot) exporterar en lista { w, p, d, r, f, v }: r = 1 riktigt ord, v = 1 kandidat till veckans omgång.
// Ordlistorna (valfria, en fil per lista, ett ord först på varje rad, t.ex. Collins Scrabble Words) används för att
// kontrollera att inget påhittat ord finns på riktigt (inte heller med -s, -ed, -ing).
// Veckans omgång: 3–7 riktiga (antalet slumpas) och resten påhittade, ordningen slumpas.
// Valet görs med en hemlig slump och skrivs förvrängt (js/hemlig.js), utan att skrivas ut. Resten blir övning.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var S = require('./realfake.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange bank.js.'); process.exit(1); }
var bank = require(path.resolve(fil));

// Kontroller: alla fält finns, inga dubbletter, och inget påhittat ord finns i ordlistorna.
var fel = [], sedda = {};
bank.forEach(function (o) {
  if (!o.w || !o.p || !o.d || !o.f || (o.r !== 0 && o.r !== 1)) fel.push('Ofullständigt: ' + o.w);
  if (sedda[o.w]) fel.push('Dubblett: ' + o.w);
  sedda[o.w] = 1;
  if (o.f.indexOf(o.r ? 'Real!' : 'Fake!') !== 0) fel.push('Fel början på förklaringen: ' + o.w);
});
var kanda = new Set();
process.argv.slice(3).forEach(function (f) {
  fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach(function (rad) { var w = rad.split(/\s/)[0]; if (w) kanda.add(w.toLowerCase()); });
});
if (kanda.size) bank.forEach(function (o) {
  if (o.r) return;
  var former = [o.w, o.w + 's', o.w + 'es', o.w + 'd', o.w + 'ed', o.w.replace(/e$/, '') + 'ing'];
  if (former.some(function (x) { return kanda.has(x); })) fel.push('Påhittat ord finns: ' + o.w);
});
if (fel.length) { console.error(fel.join('\n')); process.exit(1); }

function dra(lista, n) {
  var kvar = lista.slice(), ut = [];
  for (var i = 0; i < n; i++) ut.push(kvar.splice(crypto.randomInt(kvar.length), 1)[0]);
  return ut;
}
var kandidater = bank.filter(function (o) { return o.v; });
var k = S.MIN_RIKTIGA + crypto.randomInt(S.MAX_RIKTIGA - S.MIN_RIKTIGA + 1);
var valda = dra(kandidater.filter(function (o) { return o.r; }), k)
  .concat(dra(kandidater.filter(function (o) { return !o.r; }), S.ANTAL - k));
for (var i = valda.length - 1; i > 0; i--) { var j = crypto.randomInt(i + 1); var t = valda[i]; valda[i] = valda[j]; valda[j] = t; }
function ren(o) { return { w: o.w, p: o.p, d: o.d, r: o.r, f: o.f }; }
// Övningen: bara orden som inte var kandidater till veckans, så att ingen kandidat syns i klartext.
var ovning = bank.filter(function (o) { return !o.v; }).map(ren);

var ut = '// Övningsord till Real or Fake?, skrivna av valj-ord.js. Veckans ord står inte här.\n' +
  '// { w: ordet, p: ordklass, d: förklaring, r: 1 riktigt / 0 påhittat, f: texten efter svaret }\n' +
  '(function (lista) {\n  if (typeof module !== \'undefined\' && module.exports) module.exports = lista;\n  else window.REALFAKE_OVNING = lista;\n})([\n' +
  ovning.map(function (o) { return '  ' + JSON.stringify(o); }).join(',\n') + '\n]);\n';
fs.writeFileSync(path.join(__dirname, 'ord.js'), ut);

var js = path.join(__dirname, 'realfake.js'), kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valda.map(ren)) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log(ovning.length + ' övningsord i ord.js. Veckans ' + S.ANTAL + ' står förvrängda i realfake.js.');
