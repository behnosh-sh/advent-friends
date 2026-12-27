// Skriver övningsfrågorna (fragor.js) och väljer veckans 10 frågor (förvrängda i slakting.js).
//   node vecka/spel/narmaste-slakting/valj-fragor.js bank.js
// bank.js (UTANFÖR repot) exporterar { D: { namn: [namn, emoji, släktlinje] }, F: [{ d, a: [rätt, fel, fel], f, bara, v }], grupp(linje) }.
//   v = vanlig fråga: det självklara svaret är rätt (ofta med ett känt överraskande släktskap som fel svar).
//   bara = bara övning (exemplen i planen).
//   grupp(linje): m = däggdjur, b = fåglar och kräldjur, f = fiskar och groddjur, i = ryggradslösa.
// Veckans omgång: 4–6 vanliga frågor (antalet slumpas) och resten överraskande, så att det inte lönar sig att alltid
// välja det konstigaste svaret. Högst 5 däggdjur, minst 2 ryggradslösa och minst 2 fåglar/kräldjur/fiskar/groddjur.
// Valet görs med en hemlig slump och skrivs förvrängt (js/hemlig.js), utan att skrivas ut. Resten blir övning.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
var S = require('./slakting.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange bank.js.'); process.exit(1); }
var B = require(path.resolve(fil));
var alla = B.F.map(function (f) {
  [f.d].concat(f.a).forEach(function (n) { if (!B.D[n]) { console.error('Okänt djur: ' + n); process.exit(1); } });
  var q = { d: B.D[f.d], a: f.a.map(function (n) { return B.D[n]; }), f: f.f };
  if (f.v) q.t = 1;
  return { q: q, grupp: B.grupp(B.D[f.d][2]), bara: !!f.bara };
});
var ogiltiga = alla.filter(function (x) { return !S.giltig(x.q); });
if (ogiltiga.length) { console.error(ogiltiga.length + ' frågor har inte exakt ett rätt svar.'); process.exit(1); }

function dra(lista, n) {
  var kvar = lista.slice(), ut = [];
  for (var i = 0; i < n; i++) ut.push(kvar.splice(crypto.randomInt(kvar.length), 1)[0]);
  return ut;
}
var valbara = alla.filter(function (x) { return !x.bara; }), valda;
for (var forsok = 0; ; forsok++) {
  var k = 4 + crypto.randomInt(3);
  valda = dra(valbara.filter(function (x) { return x.q.t; }), k).concat(dra(valbara.filter(function (x) { return !x.q.t; }), 10 - k));
  var g = { m: 0, b: 0, f: 0, i: 0 };
  valda.forEach(function (x) { g[x.grupp]++; });
  if (g.m <= 5 && g.i >= 2 && g.b + g.f >= 2) break;
  if (forsok > 10000) { console.error('Hittade inget urval.'); process.exit(1); }
}
for (var i = valda.length - 1; i > 0; i--) { var j = crypto.randomInt(i + 1); var t = valda[i]; valda[i] = valda[j]; valda[j] = t; }
var ovning = alla.filter(function (x) { return valda.indexOf(x) < 0; }).map(function (x) { return x.q; });

var ut = '// Övningsfrågor till Närmaste släkting (Closest Relative), skrivna av valj-fragor.js. Veckans frågor står inte här.\n' +
  '// { d: [namn, emoji, släktlinje], a: [rätt svar, fel, fel], f: förklaring, t: 1 om det självklara svaret är rätt }\n' +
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
