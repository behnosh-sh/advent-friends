// Skriver veckans lek i tidslinjen.js (mellan VECKANS-START och VECKANS-SLUT), blandad med en hemlig slump.
//   node vecka/spel/tidslinjen/valj-veckans.js veckans.json
// veckans.json (utanför repot): [{ t, y, b, f }, ...] (b = bilden, en emoji), 45 kort med olika år, inga kort som finns i övningen.
// Leken skrivs förvrängd (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require(path.join(__dirname, '..', '..', '..', 'js', 'hemlig.js'));
var OVNING = require('./kort.js');

var fil = process.argv[2];
if (!fil) { console.error('Ange filen med veckans kort.'); process.exit(1); }
var lek = JSON.parse(fs.readFileSync(fil, 'utf8'));
var ovning = new Set(OVNING.map(function (k) { return k.t; }));
var fel = [];
if (lek.length < 40) fel.push('för få kort');
if (new Set(lek.map(function (k) { return k.y; })).size !== lek.length) fel.push('två kort har samma år');
lek.forEach(function (k, i) {
  if (typeof k.t !== 'string' || !k.t || !Number.isInteger(k.y) || typeof k.f !== 'string' || typeof k.b !== 'string' || !k.b) fel.push('kort ' + i + ' är ofullständigt');
  if (ovning.has(k.t)) fel.push('kort ' + i + ' finns i övningen');
});
if (fel.length) { console.error(fel.join('\n')); process.exit(1); }
for (var i = lek.length - 1; i > 0; i--) { var j = crypto.randomInt(i + 1), t = lek[i]; lek[i] = lek[j]; lek[j] = t; }

var js = path.join(__dirname, 'tidslinjen.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "    '" + Hemlig.gom(lek) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Skrev ' + lek.length + ' kort förvrängda i tidslinjen.js.');
