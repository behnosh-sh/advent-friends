// Väljer veckans åtta frågor och skriver övningsfrågorna.
//   node vecka/spel/who-sells-what/valj-veckans.js kandidater.json
// kandidater.json (utanför repot) kommer från bygg-fragor.py. Fyra landfrågor och fyra varufrågor väljs med en hemlig
// slump: åtta olika rätta länder, högst en där svaret är Kina. Veckans frågor skrivs förvrängda (js/hemlig.js) i
// who-sells-what.js och skrivs inte ut, eftersom Behnosh tävlar själv. Resten blir övning (fragor.js), utom frågor
// som har ett av veckans rätta länder som svar eller samma vara, så att övningen inte avslöjar något.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var rot = path.join(__dirname, '..', '..', '..');
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));

var fil = process.argv[2];
if (!fil) { console.error('Ange filen med kandidater.'); process.exit(1); }
var alla = JSON.parse(fs.readFileSync(fil, 'utf8'));
function svar(f) { return f.typ === 'land' ? f.id : f.svar; }
function slump(n) { return crypto.randomInt(n); }
function blandad(lista) {
  lista = lista.slice();
  for (var i = lista.length - 1; i > 0; i--) { var j = slump(i + 1), t = lista[i]; lista[i] = lista[j]; lista[j] = t; }
  return lista;
}

var valda = [], lander = {}, kina = 0;
['land', 'vara', 'land', 'vara', 'land', 'vara', 'land', 'vara'].forEach(function (typ) {
  var f = blandad(alla.filter(function (f) { return f.typ === typ && valda.indexOf(f) < 0; })).find(function (f) {
    var c = svar(f);
    return !lander[c] && !(c === 'aschn' && kina);
  });
  if (!f) { console.error('Hittade inte åtta frågor som passar.'); process.exit(1); }
  lander[svar(f)] = true;
  if (svar(f) === 'aschn') kina++;
  valda.push(f);
});
valda = blandad(valda);
var varor = {};
valda.forEach(function (f) { if (f.typ === 'vara') varor[f.id] = true; });
var ovning = alla.filter(function (f) { return valda.indexOf(f) < 0 && !lander[svar(f)] && !(f.typ === 'vara' && varor[f.id]); });

function ren(f) {
  var o = { typ: f.typ };
  if (f.typ === 'land') { o.bitar = f.bitar; o.ovrigt = f.ovrigt; }
  else { o.vara = f.vara; o.emoji = f.emoji; }
  o.alternativ = f.alternativ; o.ratt = f.ratt; o.fakta = f.fakta;
  return o;
}

var js = path.join(__dirname, 'who-sells-what.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valda.map(ren)) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);

var ut = '// Who Sells What?: övningsfrågorna i klartext (skrivna av valj-veckans.js, data OEC 2024). Veckans står förvrängda i who-sells-what.js.\n' +
  '(function (rot) {\n  var FRAGOR = [\n' + ovning.map(function (f) { return '    ' + JSON.stringify(ren(f)); }).join(',\n') + '\n  ];\n' +
  "  if (typeof module !== 'undefined' && module.exports) module.exports = FRAGOR;\n  else rot.WHO_SELLS_WHAT_OVNING = FRAGOR;\n" +
  "})(typeof window !== 'undefined' ? window : globalThis);\n";
fs.writeFileSync(path.join(__dirname, 'fragor.js'), ut);
console.log('Valde 8 av ' + alla.length + ' frågor (förvrängda i who-sells-what.js). ' + ovning.length + ' övningsfrågor i fragor.js.');
