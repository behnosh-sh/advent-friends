// Kontrollerar fallen i Who Did It?:  node vecka/spel/vem-gjorde-det/kontrollera.js [fil.json]
//
// Utan argument: övningsfallen och veckans fall (om det finns) ur fall.js.
// Med en JSON-fil (ett fall eller en lista): de fallen, t.ex. ett nytt riktigt fall innan det förvrängs.
//
// En värld = var varje misstänkt var ('inne'/'ute') och alla extra sant/falskt-värden. En misstänkt C kan vara
// skyldig om det finns en värld där C var inne, allt som de andra sagt (av det man vet) är sant och alla
// platser man tittat på stämmer. Den skyldiges egna ord räknas inte, hen kan ljuga eller inte.
//
// Kollar:
//   - med allt (alla frågor och platser) kan exakt en vara skyldig, och det är den som står i skyldig
//   - med bara det de säger först kan fler än en vara skyldig
//   - hur få frågor/platser som räcker (minst 2), och hur många av alla sådana kombinationer som finns
'use strict';
var fs = require('fs');
var path = require('path');
var V = require(path.join(__dirname, 'fall.js'));

function kompilera(uttryck) {
  // eslint-disable-next-line no-new-func
  return new Function('v', 'x', 'C', 'return (' + uttryck + ');');
}

// Alla världar en gång, med varje påstående uträknat för varje tänkbar skyldig.
function forbered(fall) {
  var ids = fall.misstankta.map(function (m) { return m.id; });
  var extra = fall.extra || [];
  var frageIds = Object.keys(fall.fragor);
  // Påståenden: först de fria (det de säger), sedan handlingarna (frågor och platser).
  var fria = [], handlingar = [];
  fall.misstankta.forEach(function (m) {
    fria.push({ vem: m.id, f: kompilera(m.logik.sager) });
    frageIds.forEach(function (q) { handlingar.push({ namn: m.namn + ': ' + q, vem: m.id, f: kompilera(m.logik[q]) }); });
  });
  fall.platser.forEach(function (p) { handlingar.push({ namn: p.namn, vem: null, f: kompilera(p.logik) }); });
  var rader = [];   // per (värld, skyldig): bitmask över handlingar som stämmer, och om de fria stämmer
  var n = Math.pow(2, ids.length + extra.length);
  for (var k = 0; k < n; k++) {
    var v = {}, x = {};
    ids.forEach(function (id, i) { v[id] = (k >> i) & 1 ? 'inne' : 'ute'; });
    extra.forEach(function (e, i) { x[e] = !!((k >> (ids.length + i)) & 1); });
    ids.forEach(function (C, ci) {
      if (v[C] !== 'inne') return;
      var friaOk = fria.every(function (p) { return p.vem === C || !!p.f(v, x, C); });
      if (!friaOk) return;
      var mask = 0;
      handlingar.forEach(function (h, hi) { if (h.vem === C || h.f(v, x, C)) mask |= 1 << hi; });
      rader.push({ ci: ci, mask: mask });
    });
  }
  return { ids: ids, handlingar: handlingar, rader: rader };
}

// Vilka kan vara skyldiga när man har gjort handlingarna i 'kand' (bitmask)?
function mojliga(f, kand) {
  var m = {};
  f.rader.forEach(function (r) { if ((r.mask & kand) === kand) m[r.ci] = true; });
  return Object.keys(m).map(function (ci) { return f.ids[ci]; });
}

function kontrollera(fall) {
  var fel = [], info = [];
  var f = forbered(fall);
  var alla = (1 << f.handlingar.length) - 1;
  var medAllt = mojliga(f, alla);
  if (medAllt.length !== 1) fel.push('med allt kan [' + medAllt.join(', ') + '] vara skyldiga, ska vara exakt en');
  else if (medAllt[0] !== fall.skyldig) fel.push('lösningen är ' + medAllt[0] + ', men skyldig säger ' + fall.skyldig);
  var utan = mojliga(f, 0);
  if (utan.length < 2) fel.push('går att lösa utan frågor (det de säger först ger [' + utan.join(', ') + '])');
  // Minsta antal handlingar som räcker.
  var minst = Infinity, antal = 0, exempel = null;
  for (var kand = 0; kand <= alla; kand++) {
    var bitar = 0; for (var b = kand; b; b &= b - 1) bitar++;
    if (bitar > minst) continue;
    if (mojliga(f, kand).length !== 1) continue;
    if (bitar < minst) { minst = bitar; antal = 0; exempel = kand; }
    antal++;
  }
  if (minst < 2) fel.push('går att lösa med bara ' + minst + ' fråga/plats');
  info.push('minst ' + minst + ' frågor/platser behövs (' + antal + ' sätt), av ' + f.handlingar.length);
  return { fel: fel, info: info, exempel: exempel, f: f };
}

var fallen;
var visa = process.argv.indexOf('--visa') !== -1;
var filer = process.argv.slice(2).filter(function (a) { return a !== '--visa'; });
if (filer[0]) {
  var data = JSON.parse(fs.readFileSync(filer[0], 'utf8'));
  fallen = Array.isArray(data) ? data : [data];
} else {
  fallen = V.OVNING.slice();
  var veckans = V.veckans();
  if (veckans) fallen.push(veckans);
}

var allaOk = true;
fallen.forEach(function (fall) {
  var r = kontrollera(fall);
  // Skriver inte ut svaret om allt är rätt (Behnosh kan köra skriptet). --visa skriver ut ett kortaste sätt.
  console.log((r.fel.length ? 'FEL ' : 'OK  ') + fall.id + '  ' + r.info.join('; '));
  r.fel.forEach(function (t) { console.log('     ' + t); allaOk = false; });
  if (visa && r.exempel != null) {
    console.log('     kortast: ' + r.f.handlingar.filter(function (_, i) { return r.exempel & (1 << i); }).map(function (h) { return h.namn; }).join(' + '));
  }
});
process.exit(allaOk ? 0 : 1);
