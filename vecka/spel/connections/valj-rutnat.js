// Kontrollerar nya rutnät och väljer veckans med en hemlig slump. Skriver det förvrängt i connections.js
// (mellan VECKANS-START och VECKANS-SLUT). Skriver aldrig ut något rutnät, eftersom Behnosh tävlar själv.
//   node vecka/spel/connections/valj-rutnat.js bank.json
// bank.json (UTANFÖR repot): [ [ [kategori, [fyra ord], [fällor]], … fyra grupper, gul → lila ], … ]
// Fällor = ord från andra grupper i samma rutnät som också verkar passa i gruppen.
// Ett rutnät godkänns bara om: 16 olika ord, minst en fälla, och exakt ett sätt att dela orden i fyra grupper
// när varje grupp får ta sina egna ord och sina fällor. Inget ord och ingen kategori får finnas i övningen.
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var Hemlig = require(path.join(__dirname, '..', '..', '..', 'js', 'hemlig.js'));

// Antal sätt att dela de 16 orden så att varje grupp får fyra ord som den kan ta.
function antalLosningar(rutnat) {
  var ord = [], kan = rutnat.map(function (gr) { return gr[1].concat(gr[2] || []); }), plats = [0, 0, 0, 0], n = 0;
  rutnat.forEach(function (gr) { ord = ord.concat(gr[1]); });
  (function steg(i) {
    if (i === ord.length) { n++; return; }
    for (var gr = 0; gr < 4; gr++) {
      if (plats[gr] < 4 && kan[gr].indexOf(ord[i]) !== -1) { plats[gr]++; steg(i + 1); plats[gr]--; }
    }
  })(0);
  return n;
}

function kontrollera(rutnat, ovning) {
  var fel = [];
  if (!Array.isArray(rutnat) || rutnat.length !== 4) return ['inte fyra grupper'];
  var ord = [];
  rutnat.forEach(function (gr) {
    if (typeof gr[0] !== 'string' || !Array.isArray(gr[1]) || gr[1].length !== 4) fel.push('felaktig grupp');
    else ord = ord.concat(gr[1]);
  });
  if (fel.length) return fel;
  if (new Set(ord).size !== 16) fel.push('orden är inte 16 olika');
  if (ord.some(function (o) { return o !== o.toUpperCase() || !o.trim(); })) fel.push('ord ska stå med versaler');
  rutnat.forEach(function (gr) {
    (gr[2] || []).forEach(function (f) { if (ord.indexOf(f) === -1 || gr[1].indexOf(f) !== -1) fel.push('fällan finns inte i en annan grupp'); });
  });
  if (!rutnat.some(function (gr) { return (gr[2] || []).length; })) fel.push('ingen fälla');
  if (antalLosningar(rutnat) !== 1) fel.push(antalLosningar(rutnat) + ' lösningar');
  var gamlaOrd = new Set(), gamlaKat = new Set();
  ovning.forEach(function (r) { r.forEach(function (gr) { gamlaKat.add(gr[0].toLowerCase()); gr[1].forEach(function (o) { gamlaOrd.add(o); }); }); });
  if (rutnat.some(function (gr) { return gamlaKat.has(gr[0].toLowerCase()); })) fel.push('en kategori finns i övningen');
  // En grupp får dela högst ett ord med en grupp i övningen, så att inget rutnät känns igen.
  rutnat.forEach(function (gr) {
    ovning.forEach(function (r) { r.forEach(function (o) {
      if (gr[1].filter(function (x) { return o[1].indexOf(x) !== -1; }).length > 1) fel.push('en grupp liknar en övningsgrupp');
    }); });
  });
  return fel;
}

module.exports = { kontrollera: kontrollera, antalLosningar: antalLosningar };

if (require.main === module) {
  var fil = process.argv[2];
  if (!fil) { console.error('Ange bank.json.'); process.exit(1); }
  var C = require('./connections.js');
  var bank = JSON.parse(fs.readFileSync(path.resolve(fil), 'utf8'));
  var trasiga = 0;
  bank.forEach(function (r, i) {
    var fel = kontrollera(r, C.OVNING);
    if (fel.length) { trasiga++; console.error('Rutnät ' + (i + 1) + ': ' + fel.join(', ')); }
  });
  if (trasiga) process.exit(1);
  if (process.argv[3] === '--bara-kontroll') { console.log(bank.length + ' rutnät godkända.'); process.exit(0); }
  // Sidan behöver bara kategori och ord. Fällorna sparas inte.
  var valt = bank[crypto.randomInt(bank.length)].map(function (gr) { return [gr[0], gr[1]]; });
  var js = path.join(__dirname, 'connections.js'), kod = fs.readFileSync(js, 'utf8');
  var ny = kod.replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) {
    return a + "    '" + Hemlig.gom(valt) + "'\n" + b;
  });
  if (ny === kod) { console.error('Hittade inte VECKANS-START/SLUT.'); process.exit(1); }
  fs.writeFileSync(js, ny);
  console.log('Veckans rutnät står förvrängt i connections.js (valt bland ' + bank.length + ').');
}
