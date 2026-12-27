// Väljer veckans Memory-bana: ett hemligt frö som skrivs förvrängt i memory.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör från repots rot: node vecka/spel/memory/valj-bana.js
// Fröet slumpas och skrivs aldrig ut, och inte heller var korten ligger (Behnosh tävlar själv).
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require('../../../js/hemlig.js');
var FIL = path.join(__dirname, 'memory.js');
var text = fs.readFileSync(FIL, 'utf8');
var fro = 'vecka-' + crypto.randomBytes(8).toString('hex');
var ny = text.replace(/(\/\/ VECKANS-START\n\s*)'[^']*'/, function (_, fore) { return fore + "'" + Hemlig.gom(fro) + "'"; });
if (ny === text) throw new Error('hittade inte VECKANS-START i memory.js');
fs.writeFileSync(FIL, ny);
delete require.cache[require.resolve('./memory.js')];
var M = require('./memory.js');
if (M.VECKANS !== fro || M.lagg(fro).length !== M.ANTAL) throw new Error('veckans bana gick inte att läsa tillbaka');
console.log('Veckans bana vald och förvrängd i memory.js.');
