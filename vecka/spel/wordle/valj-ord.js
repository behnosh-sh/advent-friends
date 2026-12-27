// Väljer veckans ord och skriver in det förvrängt i wordle.js (mellan VECKANS-START och VECKANS-SLUT).
//   node vecka/spel/wordle/valj-ord.js ordlista.txt
// ordlista.txt (UTANFÖR repot): ett ord per rad. Ordet väljs med en hemlig slump och skrivs inte ut,
// eftersom Behnosh tävlar själv. Alla ord måste finnas i ordlistan (spel/wordle/ord.js) och får inte ha
// varit med i december (varken övningsord eller tävlingsord).
var fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm');
var Hemlig = require(path.join(__dirname, '..', '..', '..', 'js', 'hemlig.js'));
var W = require('./wordle.js');
var december = require('./december.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange ordlista.txt.'); process.exit(1); }
var ord = fs.readFileSync(path.resolve(fil), 'utf8').split(/\s+/).filter(Boolean).map(function (o) { return o.toLowerCase(); });
var d = december();
var fel = ord.filter(function (o) {
  return !/^[a-z]{5}$/.test(o) || !d.godkanda[o] || W.OVNING.indexOf(o) >= 0 || d.tavling.indexOf(o) >= 0;
});
if (fel.length) { console.error(fel.length + ' ord är felaktiga, saknas i ordlistan eller var med i december.'); process.exit(1); }

var valt = ord[crypto.randomInt(ord.length)];
var js = path.join(__dirname, 'wordle.js'), kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(valt) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Veckans ord står förvrängt i wordle.js (valt bland ' + ord.length + ').');
