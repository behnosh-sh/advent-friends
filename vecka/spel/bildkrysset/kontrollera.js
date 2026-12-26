// Kontrollerar alla bilder i bilder.js: rätt storlek, och att de går att lösa med bara radlogik
// (då finns exakt en lösning och man behöver aldrig gissa). Kör: node vecka/spel/bildkrysset/kontrollera.js
var K = require('./bildkrysset.js');
var B = require('./bilder.js');
var alla = [B.forklaring].concat(B.veckans, B.ovning), fel = 0, ids = {};
alla.forEach(function (b) {
  var bredd = b.rader[0].length;
  var problem = [];
  if (ids[b.id]) problem.push('samma id två gånger');
  ids[b.id] = true;
  if (!b.rader.every(function (r) { return r.length === bredd && /^[#.]+$/.test(r); })) problem.push('rader med olika längd eller fel tecken');
  var svar = K.los(K.kanter(K.franText(b.rader)));
  if (!svar.lost) problem.push('går inte att lösa utan att gissa');
  var fyllda = b.rader.join('').split('#').length - 1;
  // Veckans bilder skrivs inte ut med namn (Behnosh tävlar själv).
  var namn = B.veckans.indexOf(b) >= 0 ? 'veckans-' + (B.veckans.indexOf(b) + 1) : b.id;
  console.log((problem.length ? 'FEL ' : 'ok  ') + namn.padEnd(14) + (bredd + '×' + b.rader.length).padEnd(7) +
    (svar.varv + ' varv').padEnd(9) + Math.round(100 * fyllda / (bredd * b.rader.length)) + ' % fyllt' + (problem.length ? '  ' + problem.join(', ') : ''));
  if (problem.length) fel++;
});
if (B.veckans.length !== 2) { console.log('FEL veckans ska vara två bilder'); fel++; }
process.exit(fel ? 1 : 0);
