// Väljer veckans tre brädor i Lanterns och skriver dem förvrängda i lampor.js (mellan VECKANS-START och VECKANS-SLUT).
// Kör från repots rot: node vecka/spel/lampor/valj-brador.js [frö]
// Utan frö slumpas ett hemligt frö som inte skrivs ut. Brädorna skrivs aldrig ut i klartext (Behnosh tävlar själv).
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require('../../../js/hemlig.js');
var FIL = path.join(__dirname, 'lampor.js');
var text = fs.readFileSync(FIL, 'utf8');
// Laddar logiken med en tom veckolista, så att skriptet fungerar även innan några brädor valts.
global.Hemlig = { las: function () { return []; } };
var g = {};
new Function('module', 'require', 'globalThis', text.replace(/var Hemlig = [^\n]*\n/, 'var Hemlig = globalThis.Hemlig;\n'))(undefined, require, Object.assign(g, { Hemlig: global.Hemlig }));
var L = g.Lampor;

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
var brador = L.NIVAER.map(function (_, niva) { return L.generera(niva, r); });
var gomt = Hemlig.gom(brador);
var ny = text.replace(/(\/\/ VECKANS-START\n\s*)'[^']*'/, function (_, fore) { return fore + "'" + gomt + "'"; });
if (ny === text) throw new Error('hittade inte VECKANS-START i lampor.js');
fs.writeFileSync(FIL, ny);
console.log('Veckans brädor valda och förvrängda i lampor.js. Färsta tryck: ' +
  brador.map(function (b) { return L.bast(b); }).join(', ') + '.');
