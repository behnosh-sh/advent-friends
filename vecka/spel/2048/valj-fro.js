// Väljer veckans 2048-frö: ett hemligt frö som skrivs förvrängt i 2048.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör från repots rot: node vecka/spel/2048/valj-fro.js
// Fröet slumpas och skrivs aldrig ut, och inte heller vilka brickor det ger (Behnosh tävlar själv).
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require('../../../js/hemlig.js');
var FIL = path.join(__dirname, '2048.js');
var text = fs.readFileSync(FIL, 'utf8');
var fro = 'vecka-' + crypto.randomBytes(8).toString('hex');
var ny = text.replace(/(\/\/ VECKANS-START\n\s*)'[^']*'/, function (_, fore) { return fore + "'" + Hemlig.gom(fro) + "'"; });
if (ny === text) throw new Error('hittade inte VECKANS-START i 2048.js');
fs.writeFileSync(FIL, ny);
delete require.cache[require.resolve('./2048.js')];
var S = require('./2048.js');
if (S.veckans() !== fro) throw new Error('veckans frö gick inte att läsa tillbaka');
console.log('Veckans frö valt och förvrängt i 2048.js.');
