// Väljer veckans tre banor och övningsbanorna och skriver in dem i ladorna.js
// (mellan VECKANS-START/SLUT och OVNING-START/SLUT).
// Kör: node vecka/spel/ladorna/valj-banor.js [frö]   (standard: ladorna-2027-10-09, tar några minuter)
// Samma frö ger samma banor. Så går det till:
//   1. Slumpa ett rum (en rektangel med några väggbitar inuti, allt golv sammanhängande) och kryssen.
//   2. Ställ lådorna på kryssen och gå baklänges: figuren går och drar lådor. Bredden först över alla lägen
//      ger för varje läge färsta drag fram till målet.
//   3. Ta det läge som ger flest knuffar och lådbyten inom nivåns antal drag. Bästa rummet av många vinner.
// Varje vald bana kontrolleras sedan en gång till med los() (bredden först framåt från startläget).
// Banorna är egna, inga kopior ur kända samlingar.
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
var fil = path.join(__dirname, 'ladorna.js');
var kod = fs.readFileSync(fil, 'utf8');
vm.runInContext(kod, g);
var L = g.Ladorna;

var fro = process.argv[2] || 'ladorna-2027-10-09';
var slump = g.skapaSlump(fro);

// Nivåerna: rummets inre storlek (bredd × höjd), lådor, golvrutor och färsta drag.
var NIVAER = [
  { b: [5, 6], h: [5, 6], lador: 2, golv: [15, 22], bitar: [4, 7], drag: [18, 30] },
  { b: [6, 7], h: [6, 7], lador: 3, golv: [20, 28], bitar: [5, 9], drag: [34, 52] },
  { b: [6, 7], h: [7, 8], lador: 4, golv: [24, 32], bitar: [6, 10], drag: [55, 85] }
];
var OVNING_PER_NIVA = 6;
var FORSOK = [600, 1500, 4000];   // rum per bana

function heltal(min, max) { return min + Math.floor(slump() * (max - min + 1)); }

// Ett slumpat rum: rader med '#' och ' ', eller null.
function slumpaRum(niva) {
  var b = heltal(niva.b[0], niva.b[1]), h = heltal(niva.h[0], niva.h[1]);
  var B = b + 2, H = h + 2, g = [];
  for (var r = 0; r < H; r++) { g.push([]); for (var c = 0; c < B; c++) g[r].push(r === 0 || c === 0 || r === H - 1 || c === B - 1 ? '#' : ' '); }
  // Väggbitar: enstaka block, korta rader och hörnbitar.
  var bitar = heltal(niva.bitar[0], niva.bitar[1]);
  for (var k = 0; k < bitar; k++) {
    var r0 = heltal(1, h), c0 = heltal(1, b), typ = slump();
    var celler = typ < 0.4 ? [[0, 0]] : typ < 0.7 ? [[0, 0], [0, 1]] : typ < 0.9 ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0]];
    celler.forEach(function (x) { var r = r0 + x[0], c = c0 + x[1]; if (r >= 1 && r <= h && c >= 1 && c <= b) g[r][c] = '#'; });
  }
  // Behåll bara den största sammanhängande golvytan.
  var sett = {}, storst = [];
  for (var r = 1; r <= h; r++) for (var c = 1; c <= b; c++) {
    if (g[r][c] !== ' ' || sett[r + ',' + c]) continue;
    var yta = [[r, c]], k2 = 0;
    sett[r + ',' + c] = 1;
    while (k2 < yta.length) {
      var p = yta[k2++];
      L.RIKT.forEach(function (d) {
        var rr = p[0] + d[0], cc = p[1] + d[1];
        if (g[rr][cc] === ' ' && !sett[rr + ',' + cc]) { sett[rr + ',' + cc] = 1; yta.push([rr, cc]); }
      });
    }
    if (yta.length > storst.length) storst = yta;
  }
  var behall = {};
  storst.forEach(function (p) { behall[p[0] + ',' + p[1]] = 1; });
  for (var r = 1; r <= h; r++) for (var c = 1; c <= b; c++) if (g[r][c] === ' ' && !behall[r + ',' + c]) g[r][c] = '#';
  if (storst.length < niva.golv[0] || storst.length > niva.golv[1]) return null;
  return g;
}

// Väggar som inte rör något golv (inte ens snett) blir "utanför" och ritas inte. Tomma kantrader tas bort.
function snygga(rader) {
  var g = rader.map(function (r) { return r.split(''); }), H = g.length, B = g[0].length;
  function golv(r, c) { return r >= 0 && c >= 0 && r < H && c < B && g[r][c] !== '#' && g[r][c] !== '_'; }
  var ut = g.map(function (rad, r) {
    return rad.map(function (t, c) {
      if (t !== '#') return t;
      for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) if (golv(r + dr, c + dc)) return '#';
      return '_';
    });
  });
  var rader2 = ut.map(function (r) { return r.join(''); });
  while (/^_*$/.test(rader2[0])) rader2.shift();
  while (/^_*$/.test(rader2[rader2.length - 1])) rader2.pop();
  while (rader2.every(function (r) { return r[0] === '_'; })) rader2 = rader2.map(function (r) { return r.slice(1); });
  while (rader2.every(function (r) { return r[r.length - 1] === '_'; })) rader2 = rader2.map(function (r) { return r.slice(0, -1); });
  return rader2;
}

function nyckel(sp, lador) { return String.fromCharCode.apply(null, [sp].concat(lador)); }

// Baklänges bredden först från alla mållägen. Ger Map nyckel → färsta drag fram till målet.
function baklanges(bana, max) {
  var avst = new Map(), lista = [];
  var kryss = bana.kryss.slice().sort(function (x, y) { return x - y; });
  for (var p = 0; p < bana.golv.length; p++) {
    if (kryss.indexOf(p) !== -1) continue;
    var k = nyckel(p, kryss);
    avst.set(k, 0); lista.push(k);
  }
  var i = 0;
  while (i < lista.length) {
    if (lista.length > max) return null;
    var nu = lista[i++], dn = avst.get(nu), sp = nu.charCodeAt(0), lador = [];
    for (var j = 1; j < nu.length; j++) lador.push(nu.charCodeAt(j));
    for (var d = 0; d < 4; d++) {
      var q = bana.granne[sp][d];
      if (q === -1 || lador.indexOf(q) !== -1) continue;
      // Gå bakåt utan att dra.
      var k1 = nyckel(q, lador);
      if (!avst.has(k1)) { avst.set(k1, dn + 1); lista.push(k1); }
      // Dra lådan som står på andra sidan (motsatt riktning) med sig.
      var bak = bana.granne[sp][(d + 2) % 4], li = bak === -1 ? -1 : lador.indexOf(bak);
      if (li !== -1) {
        var ny = lador.slice(); ny[li] = sp; ny.sort(function (x, y) { return x - y; });
        var k2 = nyckel(q, ny);
        if (!avst.has(k2)) { avst.set(k2, dn + 1); lista.push(k2); }
      }
    }
  }
  return avst;
}

function tillText(bana, sp, lador) {
  var g = bana.rader.map(function (r) { return r.split('').map(function (t) { return t === '#' ? '#' : t === '_' ? '_' : ' '; }); });
  bana.kryss.forEach(function (k) { var ruta = bana.golv[k]; g[Math.floor(ruta / bana.b)][ruta % bana.b] = '.'; });
  lador.forEach(function (l) { var ruta = bana.golv[l], r = Math.floor(ruta / bana.b), c = ruta % bana.b; g[r][c] = g[r][c] === '.' ? '*' : '$'; });
  var ruta = bana.golv[sp], r = Math.floor(ruta / bana.b), c = ruta % bana.b;
  g[r][c] = g[r][c] === '.' ? '+' : '@';
  return g.map(function (r) { return r.join(''); });
}

// En bana för nivån: { rader, bast, knuffar, byten, poang } eller null.
function enBana(niva) {
  var rum = slumpaRum(niva);
  if (!rum) return null;
  var rader = rum.map(function (r) { return r.join(''); });
  var golv = [];
  rader.forEach(function (rad, r) { for (var c = 0; c < rad.length; c++) if (rad[c] === ' ') golv.push([r, c]); });
  // Kryssen: slumpade golvrutor.
  var val = golv.slice().sort(function () { return slump() - 0.5; }).slice(0, niva.lador);
  var g2 = rader.map(function (r) { return r.split(''); });
  val.forEach(function (p) { g2[p[0]][p[1]] = '*'; });
  var fri = golv.filter(function (p) { return g2[p[0]][p[1]] === ' '; });
  var sp = fri[Math.floor(slump() * fri.length)];
  g2[sp[0]][sp[1]] = '@';
  var bana = L.franText(g2.map(function (r) { return r.join(''); }));
  var avst = baklanges(bana, 2500000);
  if (!avst) return null;
  // Kandidater: lägen inom nivåns drag där ingen låda står på ett kryss och figuren inte står inklämd.
  var basta = null;
  avst.forEach(function (d, k) {
    if (d < niva.drag[0] || d > niva.drag[1]) return;
    var lador = [];
    for (var j = 1; j < k.length; j++) lador.push(k.charCodeAt(j));
    if (lador.some(function (l) { return bana.kryss.indexOf(l) !== -1; })) return;
    var p = d + slump() * 4;
    if (!basta || p > basta.p) basta = { p: p, sp: k.charCodeAt(0), lador: lador, d: d };
  });
  if (!basta) return null;
  // Bedöm det läget på knuffar och lådbyten längs den kortaste lösningen.
  var text = snygga(tillText(bana, basta.sp, basta.lador));
  var b2 = L.franText(text), l = L.los(b2);
  if (!l || l.drag !== basta.d) throw new Error('Lösaren och baklängessökningen är oense');
  var byt = L.byten(b2, l.vag);
  // Poäng: lådbyten och knuffar gör banan klurig. Långa promenader utan knuff gör den bara lång.
  var poang = byt * 6 + l.knuffar * 2 + l.drag * 0.3;
  return { rader: text, bast: l.drag, knuffar: l.knuffar, byten: byt, poang: poang };
}

var valda = NIVAER.map(function (niva, n) {
  var hittade = [], sedda = {};
  for (var f = 0; f < FORSOK[n] * (OVNING_PER_NIVA + 1) / 3; f++) {
    var b = enBana(niva);
    if (!b || sedda[b.rader.join('/')]) continue;
    sedda[b.rader.join('/')] = 1;
    hittade.push(b);
  }
  hittade.sort(function (x, y) { return y.poang - x.poang; });
  console.error('Nivå ' + (n + 1) + ': ' + hittade.length + ' banor, bästa poäng ' + hittade.slice(0, OVNING_PER_NIVA + 1).map(function (b) { return Math.round(b.poang); }).join(' '));
  return hittade.slice(0, OVNING_PER_NIVA + 1);
});

function rad(b, indrag) {
  return indrag + '{ bast: ' + b.bast + ', rader: [' + b.rader.map(function (r) { return "'" + r + "'"; }).join(', ') + '] }';
}
// Veckans bana är den med flest lådbyten i varje nivå (näst bästa poäng blir övning om den är lika).
var veckans = valda.map(function (lista) { return lista[0]; });
var vText = veckans.map(function (b, n) {
  return '    // Bana ' + (n + 1) + ': ' + NIVAER[n].lador + ' lådor, ' + b.bast + ' drag, ' + b.knuffar + ' knuffar, ' + b.byten + ' lådbyten (frö ' + fro + ')\n' + rad(b, '    ');
}).join(',\n');
var oText = valda.map(function (lista, n) {
  return '    // Nivå ' + (n + 1) + ': ' + NIVAER[n].lador + ' lådor\n    [\n' + lista.slice(1).map(function (b) { return rad(b, '      '); }).join(',\n') + '\n    ]';
}).join(',\n');
kod = kod.replace(/\/\/ VECKANS-START[\s\S]*?\/\/ VECKANS-SLUT/, function () { return '// VECKANS-START\n' + gomt(vText) + '\n    // VECKANS-SLUT'; });
kod = kod.replace(/\/\/ OVNING-START[\s\S]*?\/\/ OVNING-SLUT/, function () { return '// OVNING-START\n' + oText + '\n    // OVNING-SLUT'; });
fs.writeFileSync(fil, kod);
console.error('Skrev ' + fil);
