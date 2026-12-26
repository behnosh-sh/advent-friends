// Väljer veckans tre banor i Color Sort och skriver dem förvrängda i fargsorteringen.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör från repots rot: node vecka/spel/fargsorteringen/valj-banor.js [frö]
// Utan frö slumpas ett hemligt frö som inte skrivs ut. Banorna skrivs aldrig ut i klartext (Behnosh tävlar själv).
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require('../../../js/hemlig.js');
var FIL = path.join(__dirname, 'fargsorteringen.js');
var text = fs.readFileSync(FIL, 'utf8');
var F = require(FIL);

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
// Per nivå: fem kandidater, och den som kräver flest hällningar väljs.
var banor = F.NIVAER.map(function (_, niva) {
  var basta = null;
  for (var k = 0; k < 5; k++) {
    var b = F.generera(niva, r);
    if (!basta || b.bast > basta.bast) basta = b;
  }
  return basta;
});
var gomt = Hemlig.gom(banor);
var ny = text.replace(/(\/\/ VECKANS-START\n\s*)'[^']*'/, function (_, fore) { return fore + "'" + gomt + "'"; });
if (ny === text) throw new Error('hittade inte VECKANS-START i fargsorteringen.js');
fs.writeFileSync(FIL, ny);
console.log('Veckans tre banor är valda och förvrängda i fargsorteringen.js.');
