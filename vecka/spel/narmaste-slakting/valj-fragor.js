// Skriver övningsfrågorna (fragor.js) och väljer veckans 10 frågor (förvrängda i slakting.js).
//   node vecka/spel/narmaste-slakting/valj-fragor.js bank.js
// bank.js (UTANFÖR repot) exporterar { D: { nyckel: [namn, emoji, släktlinje] }, F: [[djur, rätt, fel, fel, förklaring, grupp, baraOvning]] }.
// grupp: m = däggdjur, b = fåglar och kräldjur, f = fiskar och groddjur, i = ryggradslösa.
// Veckans omgång: 4 m + 2 b + 1 f + 3 i, valda med en hemlig slump bland frågorna som inte är bara övning.
// De skrivs förvrängda (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv. Resten blir övning.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var S = require('./slakting.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange bank.js.'); process.exit(1); }
var B = require(path.resolve(fil));
var alla = B.F.map(function (f) {
  [0, 1, 2, 3].forEach(function (i) { if (!B.D[f[i]]) { console.error('Okänt djur: ' + f[i]); process.exit(1); } });
  return { q: { d: B.D[f[0]], a: [B.D[f[1]], B.D[f[2]], B.D[f[3]]], f: f[4] }, grupp: f[5], baraOvning: !!f[6] };
});
var ogiltiga = alla.filter(function (x) { return !S.giltig(x.q); });
if (ogiltiga.length) { console.error(ogiltiga.length + ' frågor har inte exakt ett rätt svar.'); process.exit(1); }

var KVOT = { m: 4, b: 2, f: 1, i: 3 }, valda = [];
Object.keys(KVOT).forEach(function (gr) {
  var kand = alla.filter(function (x) { return x.grupp === gr && !x.baraOvning; });
  for (var k = 0; k < KVOT[gr]; k++) valda.push(kand.splice(crypto.randomInt(kand.length), 1)[0]);
});
for (var i = valda.length - 1; i > 0; i--) { var j = crypto.randomInt(i + 1); var t = valda[i]; valda[i] = valda[j]; valda[j] = t; }
var ovning = alla.filter(function (x) { return valda.indexOf(x) < 0; }).map(function (x) { return x.q; });

var ut = '// Övningsfrågor till Närmaste släkting (Closest Relative), skrivna av valj-fragor.js. Veckans frågor står inte här.\n' +
  '// { d: [namn, emoji, släktlinje], a: [rätt svar, fel, fel], f: förklaring }\n' +
  '(function (lista) {\n  if (typeof module !== \'undefined\' && module.exports) module.exports = lista;\n  else window.SLAKTING_OVNING = lista;\n})([\n' +
  ovning.map(function (q) { return '  ' + JSON.stringify(q); }).join(',\n') + '\n]);\n';
fs.writeFileSync(path.join(__dirname, 'fragor.js'), ut);

var js = path.join(__dirname, 'slakting.js'), kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valda.map(function (x) { return x.q; })) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log(ovning.length + ' övningsfrågor i fragor.js. Veckans 10 står förvrängda i slakting.js.');
