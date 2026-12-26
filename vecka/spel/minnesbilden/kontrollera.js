// Kontroll av Snapshot: node vecka/spel/minnesbilden/kontrollera.js [antal frön per kvartal]
// Bygger många omgångar och kollar att varje fråga har fyra olika svar, att exakt ett stämmer med bilden,
// och att alla bildfiler finns. Veckans omgång kollas också, men skrivs aldrig ut.
var fs = require('fs'), path = require('path');
var M = require('./minnesbilden.js');
var Hemlig = require('../../../js/hemlig.js');
var skapaSlump = function (fro) {   // samma som Advent.skapaSlump för tal
  var a = fro >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

var fel = [];
function kolla(villkor, text) { if (!villkor) fel.push(text); }

M.allaKoder().forEach(function (k) { kolla(fs.existsSync(path.join(__dirname, 'emoji', k + '.svg')), 'saknar emoji/' + k + '.svg'); });

function provaOmgang(fro, kvartal, namn) {
  var o = M.omgang(fro, kvartal, skapaSlump), P = o.scen.platser;
  kolla(P.length === M.RADER * M.PLATSER, namn + ': fel antal platser');
  var koder = P.map(function (x) { return x.kod; });
  kolla(new Set(koder).size === koder.length, namn + ': samma sak två gånger');
  var namnen = P.map(function (x) { return x.namn; });
  kolla(new Set(namnen).size === namnen.length, namn + ': samma namn två gånger');
  kolla(o.fragor.length === M.FRAGOR, namn + ': fel antal frågor');
  o.fragor.forEach(function (f, i) {
    var q = namn + ' fråga ' + (i + 1) + ' (' + f.text + ')';
    var texter = f.alt.map(function (a) { return a.text; });
    kolla(f.alt.length === 4 && new Set(texter).size === 4, q + ': svaren är inte fyra olika');
    kolla(f.ratt >= 0 && f.ratt < 4, q + ': inget rätt svar');
    var r = f.alt[f.ratt];
    var mHur = /^How many (.+) were there\?$/.exec(f.text);
    if (mHur) {
      var x = P[f.om];
      kolla(x.plural === mHur[1] && r.text === String(x.antal), q + ': antalet stämmer inte');
    } else if (/^What time/.test(f.text)) {
      kolla(r.text === o.scen.klocka, q + ': klockan stämmer inte');
    } else if (/^What color/.test(f.text)) {
      kolla(r.text.toLowerCase() === P[f.om].farg, q + ': färgen stämmer inte');
    } else if (/NOT in the picture/.test(f.text)) {
      f.alt.forEach(function (a, j) { kolla(koder.indexOf(a.bild) >= 0 === (j !== f.ratt), q + ': fel om vad som fanns med'); });
    } else if (/shelf, far/.test(f.text)) {
      var m = /on the (\w+) shelf, far (\w+)/.exec(f.text);
      var rad = M.RADNAMN.indexOf(m[1]), plats = m[2] === 'right' ? M.PLATSER - 1 : 0;
      kolla(r.bild === P[rad * M.PLATSER + plats].kod, q + ': platsen stämmer inte');
      f.alt.forEach(function (a) { kolla(koder.indexOf(a.bild) >= 0, q + ': ett svar fanns inte i bilden'); });
    } else if (/just to the right of/.test(f.text)) {
      var i0 = koder.indexOf(f.bild);
      kolla(i0 % M.PLATSER < M.PLATSER - 1 && r.bild === koder[i0 + 1], q + ': grannen stämmer inte');
    } else if (/in all\?$/.test(f.text)) {
      var g = /animals/.test(f.text) ? 'djur' : 'frukt';
      var n = P.reduce(function (s, x) { return s + (x.grupp === g ? x.antal : 0); }, 0);
      kolla(n > 0 && r.text === String(n), q + ': summan stämmer inte');
    } else kolla(false, q + ': okänd fråga');
  });
  return o;
}

var N = +process.argv[2] || 2000, sum = 0;
for (var q = 1; q <= 4; q++) for (var i = 0; i < N; i++) {
  var o = provaOmgang(q * 1000003 + i * 7919, q, 'kvartal ' + q + ' frö ' + i);
  sum += o.scen.platser.reduce(function (s, x) { return s + x.antal; }, 0);
}
var V = Hemlig.las(M.VECKANS);
provaOmgang(V.fro, V.kvartal, 'veckans omgång');
console.log(4 * N + ' omgångar + veckans, i snitt ' + (sum / (4 * N)).toFixed(1) + ' saker på hyllan.');
console.log(fel.length ? fel.slice(0, 20).join('\n') + '\n' + fel.length + ' fel' : 'Inga fel.');
process.exit(fel.length ? 1 : 0);
