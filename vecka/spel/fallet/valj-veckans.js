// Skapar veckans fall med ett hemligt slumpat frö och skriver in det förvrängt i fallet.js
// (mellan VECKANS-START och VECKANS-SLUT). Fallet skrivs inte ut, eftersom Behnosh tävlar själv.
//   node vecka/spel/fallet/valj-veckans.js
// Kontroller: exakt en lösning, går att lösa steg för steg utan gissning (Fallet.losSteg), minst MIN_RUNDOR rundor.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require(path.join(__dirname, '..', '..', '..', 'js', 'hemlig.js'));
var F = require('./fallet.js');

var fall = F.skapa('vecka-' + crypto.randomBytes(16).toString('hex'));
delete fall.fro;
if (F.antalLosningar(fall.ledtradar) !== 1) throw new Error('Fallet har inte exakt en lösning.');
var steg = F.losSteg(fall.ledtradar);
if (!steg.lost || steg.rundor < F.MIN_RUNDOR) throw new Error('Fallet går inte att lösa steg för steg.');

var js = path.join(__dirname, 'fallet.js');
var kod = fs.readFileSync(js, 'utf8');
var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
  return a + "      '" + Hemlig.gom(fall) + "'\n" + b;
});
if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
fs.writeFileSync(js, ny);
console.log('Veckans fall är skapat (' + fall.ledtradar.length + ' ledtrådar + nyckelledtråden). Det står förvrängt i fallet.js.');
