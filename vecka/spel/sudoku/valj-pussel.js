// Väljer veckans sudoku och skriver det förvrängt i sudoku.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör från repots rot: node vecka/spel/sudoku/valj-pussel.js [frö]
// Utan frö slumpas ett hemligt frö som inte skrivs ut. Pusslet skrivs aldrig ut i klartext (Behnosh tävlar själv).
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require('../../../js/hemlig.js');
var S = require('./sudoku.js');
var FIL = path.join(__dirname, 'sudoku.js');
var text = fs.readFileSync(FIL, 'utf8');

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
var p = S.skapaPussel(S.MEDEL, slump(fro));
var fel = S.kontrollera(p);
if (fel) throw new Error('pusslet håller inte: ' + fel);
var gomt = Hemlig.gom({ givna: p.givna.join(''), losning: p.losning.join('') });
var ny = text.replace(/(\/\/ VECKANS-START\n\s*)'[^']*'/, function (_, fore) { return fore + "'" + gomt + "'"; });
if (ny === text) throw new Error('hittade inte VECKANS-START i sudoku.js');
fs.writeFileSync(FIL, ny);
console.log('Veckans sudoku valt och förvrängt i sudoku.js: ' + p.givna.filter(Boolean).length + ' givna, löses med bara singlar.');
