// Väljer veckans tre omgångar för Vågen och skriver in dem förvrängda i vagen.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör från repots rot: node vecka/spel/vagen/valj-omgangar.js
// Ett hemligt slumpfrö används varje gång, och inget av innehållet skrivs ut (Behnosh tävlar själv).
// Omgång 1: 7–9 kulor, en tyngre (bästa 2). Omgång 2: 13–20 kulor, en tyngre (bästa 3).
// Omgång 3: 10–12 kulor, en tyngre eller lättare (bästa 3).
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require(path.join(process.cwd(), 'js/hemlig.js'));
var FIL = path.join(process.cwd(), 'vecka/spel/vagen/vagen.js');
function slumpa(fran, till) { return fran + crypto.randomInt(till - fran + 1); }
var omg = [
  { n: slumpa(7, 9), tl: false, fro: crypto.randomBytes(8).toString('hex') },
  { n: slumpa(13, 20), tl: false, fro: crypto.randomBytes(8).toString('hex') },
  { n: slumpa(10, 12), tl: true, fro: crypto.randomBytes(8).toString('hex') }
];
var text = fs.readFileSync(FIL, 'utf8');
var ny = text.replace(/(\/\/ VECKANS-START\n)[\s\S]*?(\n\s*\/\/ VECKANS-SLUT)/, function (_, a, b) { return a + "    '" + Hemlig.gom(omg) + "'" + b; });
if (ny === text) { console.error('Hittade inte VECKANS-START/SLUT'); process.exit(1); }
fs.writeFileSync(FIL, ny);
console.log('Veckans omgångar är valda och inskrivna förvrängda i vagen.js.');
