// Kontrollerar bilderna i bilder.js: filerna finns, veckans blandning är giltig (ingen bit på rätt plats, inga
// grannar som i bilden) och veckans storlekar är 4, 5, 6. Skriver inte ut vad bilderna föreställer.
// Kör: node vecka/spel/bildpusslet/kontrollera.js
var fs = require('fs'), path = require('path');
var P = require('./bildpusslet.js');
var B = require('./bilder.js');
var fel = 0;
function kolla(namn, ok, text) { console.log((ok ? 'ok  ' : 'FEL ') + namn + '  ' + text); if (!ok) fel++; }

B.veckans.forEach(function (b, i) {
  var n = b.n, start = b.start || [];
  var giltig = start.length === n * n && start.slice().sort(function (a, c) { return a - c; }).every(function (t, k) { return t === k; });
  kolla('veckans-' + (i + 1), giltig && !P.brakigt(start, n) && n === [4, 5, 6][i] && fs.existsSync(path.join(__dirname, b.fil)) && !!(b.foto && b.foto.sida && b.foto.licens),
    n + '×' + n + ', minst ' + (giltig ? P.minstaByten(start) : '?') + ' byten');
});
kolla('veckans antal', B.veckans.length === 3, B.veckans.length + ' bilder');
B.ovning.forEach(function (b) {
  kolla(b.id, fs.existsSync(path.join(__dirname, b.fil)) && !!(b.foto && b.foto.sida && b.foto.licens), 'övning');
});
kolla('övning antal', B.ovning.length >= 3, B.ovning.length + ' bilder');
// Blandningen i telefonen: alltid giltig.
for (var k = 0; k < 200; k++) {
  var n = 3 + k % 4, b = P.blanda(n, Math.random);
  if (P.brakigt(b, n)) { kolla('blanda', false, n + '×' + n); break; }
}
process.exit(fel ? 1 : 0);
