// Väljer veckans fem banor i Ice Slide och skriver dem förvrängda i isbanan.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör från repots rot: node vecka/spel/isbanan/valj-banor.js [frö]
// Utan frö slumpas ett hemligt frö som inte skrivs ut. Banorna skrivs aldrig ut i klartext (Behnosh tävlar själv).
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require('../../../js/hemlig.js');
var FIL = path.join(__dirname, 'isbanan.js');
var text = fs.readFileSync(FIL, 'utf8');
var I = require(FIL);

function slump(fro) {
  var a = fro >>> 0;
  return function () {
    a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var fro = process.argv[2] ? +process.argv[2] : crypto.randomBytes(4).readUInt32BE(0);
var r = slump(fro);
// Per nivå: tio kandidater, och den med längst kortaste lösning (vid lika: färst olika kortaste vägar) väljs.
var banor = I.NIVAER.map(function (_, niva) {
  var basta = null, bl = null;
  for (var k = 0; k < 10; k++) {
    var b = I.generera(niva, r), l = I.los(b);
    if (!basta || l.drag.length > bl.drag.length || (l.drag.length === bl.drag.length && l.antal < bl.antal)) { basta = b; bl = l; }
  }
  return basta;
});
var gomt = Hemlig.gom(banor);
var ny = text.replace(/(\/\/ VECKANS-START\n\s*)'[^']*'/, function (_, fore) { return fore + "'" + gomt + "'"; });
if (ny === text) throw new Error('hittade inte VECKANS-START i isbanan.js');
fs.writeFileSync(FIL, ny);
console.log('Veckans banor valda och förvrängda i isbanan.js. Kortaste lösningar: ' +
  banor.map(function (b) { return I.bast(b); }).join(', ') + ' drag.');
