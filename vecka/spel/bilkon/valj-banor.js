// Väljer veckans fem banor och övningsbanorna och skriver in dem i bilkon.js
// (mellan VECKANS-START/SLUT och OVNING-START/SLUT).
// Kör: node vecka/spel/bilkon/valj-banor.js [frö]   (standard: bilkon-2027-05-22, tar några minuter)
// Samma frö ger samma banor. Så går det till:
//   1. Hitta en svår uppsättning fordon med bergsklättring (klattra nedan).
//   2. Gå igenom alla lägen som fordonen kan nå, och räkna för varje läge färsta drag till målet.
//   3. Ta ett läge per nivå med det antal drag som nivån ska ha.
// Varje vald bana kontrolleras sedan en gång till med los() (bredden först från startläget).
var fs = require('fs'), path = require('path'), vm = require('vm');
var rot = path.join(__dirname, '..', '..', '..');
var g = { console: console };
vm.createContext(g);
g.globalThis = g;
var Hemlig = require(path.join(rot, 'js', 'hemlig.js'));
g.Hemlig = Hemlig;
// Veckans banor skrivs förvrängda (js/hemlig.js) och skrivs inte ut, eftersom Behnosh tävlar själv.
function gomt(text) { return "    '" + Hemlig.gom(new Function('return [' + text + '];')()) + "'"; }
var gem = fs.readFileSync(path.join(rot, 'js', 'gemensam.js'), 'utf8');
vm.runInContext(gem.slice(gem.indexOf('function hashStrang'), gem.indexOf('function nySlump')) + ';globalThis.skapaSlump = skapaSlump;', g);
var fil = path.join(__dirname, 'bilkon.js');
var kod = fs.readFileSync(fil, 'utf8');
vm.runInContext(kod, g);
var B = g.Bilkon, N = B.N;

var fro = process.argv[2] || 'bilkon-2027-05-22';
var slump = g.skapaSlump(fro);

// Nivåerna: färsta drag för veckans bana och vilka antal som duger för övningsbanorna.
var NIVAER = [
  { vecka: 4, ovning: [3, 4, 5] },
  { vecka: 8, ovning: [7, 8, 9] },
  { vecka: 12, ovning: [11, 12, 13] },
  { vecka: 17, ovning: [16, 17, 18] },
  { vecka: 22, ovning: [21, 22, 23] }
];
var OVNING_PER_NIVA = 6;
var KANDIDATER = 6;       // så många kandidater per nivå att välja den bästa veckobanan bland
var BOKSTAVER = 'BCDEFGHIJKLMNOPQ';

function ledigt(fordon, lage, f) {
  var gr = B.rutnat(fordon, lage);
  for (var k = 0; k < f.lang; k++) {
    var r = f.vag ? f.fast : f.pos + k, c = f.vag ? f.pos + k : f.fast;
    if (gr[r * N + c] !== -1) return false;
  }
  return true;
}
// En liten bokstav som ingen annan i uppsättningen har (snygga() döper om dem till slut).
function ledigBokstav(fordon) {
  for (var k = 0; k < 26; k++) {
    var t = String.fromCharCode(97 + k);
    if (!fordon.some(function (f) { return f.id === t; })) return t;
  }
}
// Lägger till n slumpade fordon där det är ledigt. Inga andra vågräta fordon i röda bilens rad.
function laggTill(fordon, lage, n) {
  for (var forsok = 0; n > 0 && forsok < 200; forsok++) {
    var lang = slump() < 0.72 ? 2 : 3, vag = slump() < 0.5;
    var f = { id: ledigBokstav(fordon), lang: lang, vag: vag, fast: Math.floor(slump() * N), pos: Math.floor(slump() * (N - lang + 1)) };
    if ((vag && f.fast === B.UT_RAD) || !ledigt(fordon, lage, f)) continue;
    fordon.push(f);
    lage.push(f.pos);
    n--;
  }
}
// Svåraste läget i området som fordonen kan nå.
function svarast(fordon, lage) {
  var om = B.omrade(fordon, lage), max = -1, mi = 0;
  om.avstand.forEach(function (a, i) { if (a > max) { max = a; mi = i; } });
  return { max: max, lage: om.lagen[mi], om: om };
}
// Bergsklättring: börja med röda bilen vid utgången och tio slumpade fordon. Ta bort eller lägg till
// ett fordon i taget (runt det svåraste läget hittills) och behåll ändringen om banan inte blev lättare.
// Slutar efter 40 ändringar i rad utan förbättring. Ger området för den svåraste uppsättningen.
function klattra() {
  var fordon = [{ id: 'A', lang: 2, vag: true, fast: B.UT_RAD, pos: B.UT_KOL }], lage = [B.UT_KOL];
  laggTill(fordon, lage, 10);
  var nu = svarast(fordon, lage), utan = 0;
  while (utan < 40) {
    var f2 = fordon.map(function (f) { return Object.assign({}, f); }), l2 = nu.lage.slice(), op = slump();
    if (op < 0.4 && f2.length > 2) { var k = 1 + Math.floor(slump() * (f2.length - 1)); f2.splice(k, 1); l2.splice(k, 1); }
    if (op >= 0.3) laggTill(f2, l2, 1);
    f2.forEach(function (f, i) { f.pos = l2[i]; });
    var ny = svarast(f2, l2);
    if (ny.max >= nu.max) { utan = ny.max > nu.max ? 0 : utan + 1; fordon = f2; nu = ny; } else utan++;
  }
  return { fordon: fordon, om: nu.om, max: nu.max };
}

// Poäng för hur bra en bana är: fler fordon som faktiskt behöver flyttas, och ett fullt bräde.
function poang(fordon, lage, losning) {
  var flyttade = {};
  losning.vag.forEach(function (d) { flyttade[d.i] = true; });
  return Object.keys(flyttade).length * 3 + fordon.length;
}

// Döper om fordonen så att bokstäverna följer läsordningen (A är alltid den röda).
function snygga(fordon, lage) {
  var text = B.tillText(fordon, lage), ordning = ['A'];
  text.join('').split('').forEach(function (t) { if (t !== '.' && ordning.indexOf(t) === -1) ordning.push(t); });
  var nytt = {};
  ordning.forEach(function (t, k) { nytt[t] = k === 0 ? 'A' : BOKSTAVER[k - 1]; });
  return text.map(function (rad) { return rad.replace(/[A-Za-z]/g, function (t) { return nytt[t]; }); });
}

var hittade = NIVAER.map(function () { return []; }), sett = {};
var behov = function (nr) { return hittade[nr].length < KANDIDATER + OVNING_PER_NIVA; };
var varv = 0, t0 = Date.now();
while (NIVAER.some(function (_, nr) { return behov(nr); })) {
  varv++;
  var s = klattra(), om = s.om;
  NIVAER.forEach(function (niva, nr) {
    if (!behov(nr)) return;
    // Ett läge per nivå och uppsättning fordon, så att banorna inte blir varandras grannar.
    // Veckans antal drag först om det finns, annars något av de andra som duger för övningen.
    var exakt = [], passar = [];
    om.avstand.forEach(function (a, i) {
      if (a === niva.vecka) exakt.push(i);
      if (niva.ovning.indexOf(a) !== -1) passar.push(i);
    });
    var bland = exakt.length && slump() < 0.6 ? exakt : passar;
    if (!bland.length) return;
    var vald = om.lagen[bland[Math.floor(slump() * bland.length)]];
    var rader = snygga(s.fordon, vald), k = rader.join('');
    if (sett[k]) return;
    sett[k] = true;
    var bana = B.franText(rader);
    var l = B.los(bana.fordon);
    hittade[nr].push({ rader: rader, bast: l.drag, poang: poang(bana.fordon, null, l) });
  });
  console.log('  varv ' + varv + ' (svåraste ' + s.max + ' drag, ' + Math.round((Date.now() - t0) / 1000) + ' s): ' +
    hittade.map(function (h) { return h.length; }).join(' / '));
}
console.log(varv + ' uppsättningar, ' + Math.round((Date.now() - t0) / 1000) + ' s');

var veckans = [], ovning = [];
NIVAER.forEach(function (niva, nr) {
  var lista = hittade[nr];
  var exakta = lista.filter(function (b) { return b.bast === niva.vecka; });
  exakta.sort(function (a, b) { return b.poang - a.poang; });
  if (!exakta.length) throw new Error('Ingen bana med ' + niva.vecka + ' drag');
  var v = exakta[0];
  veckans.push(v);
  ovning.push(lista.filter(function (b) { return b !== v; }).slice(0, OVNING_PER_NIVA));
});

// Kontroll: läs tillbaka och lös igen.
function kontroll(b) {
  var l = B.los(B.franText(b.rader).fordon);
  if (!l || l.drag !== b.bast) throw new Error('Kontrollen stämmer inte för ' + b.rader.join('/'));
}
veckans.forEach(kontroll);
ovning.forEach(function (lista) { lista.forEach(kontroll); });

function rad(b, ind) {
  return ind + "{ bast: " + b.bast + ", rader: [" + b.rader.map(function (t) { return "'" + t + "'"; }).join(', ') + '] }';
}
var veckoText = veckans.map(function (b, nr) {
  return '    // Bana ' + (nr + 1) + ': ' + b.bast + ' drag (frö ' + fro + ')\n' + rad(b, '    ') + (nr < veckans.length - 1 ? ',' : '');
}).join('\n');
var ovningsText = ovning.map(function (lista, nr) {
  return '    // Nivå ' + (nr + 1) + ': ' + NIVAER[nr].ovning.join('–').replace(/–\d+–/, '–') + ' drag\n    [\n' +
    lista.map(function (b) { return rad(b, '      '); }).join(',\n') + '\n    ]' + (nr < ovning.length - 1 ? ',' : '');
}).join('\n');

var ny = kod
  .replace(/( *\/\/ VECKANS-START\n)[\s\S]*?( *\/\/ VECKANS-SLUT)/, function (_, a, b) { return a + gomt(veckoText) + '\n' + b; })
  .replace(/( *\/\/ OVNING-START\n)[\s\S]*?( *\/\/ OVNING-SLUT)/, function (_, a, b) { return a + ovningsText + '\n' + b; });
fs.writeFileSync(fil, ny);
console.log('Veckans banor: ' + veckans.map(function (b) { return b.bast; }).join(', ') + ' drag');
console.log('Övningsbanor: ' + ovning.map(function (l) { return l.map(function (b) { return b.bast; }).join(','); }).join(' | '));
console.log('Skrivet i ' + path.relative(rot, fil));
