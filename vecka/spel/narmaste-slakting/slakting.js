// Närmaste släkting (Closest Relative): frågorna och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// En fråga: ett djur och tre svar. Rätt svar är det djur som har den närmaste gemensamma förfadern med frågans djur.
// Fråga: { d: [namn, emoji, släktlinje], a: [[namn, emoji, släktlinje] × 3, rätt svar först], f: förklaring }
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var OVNING = nod ? require('./fragor.js') : g.SLAKTING_OVNING;
  var ANTAL = 10;

  // Veckans 10 frågor, valda i hemlighet med valj-fragor.js (samma för alla). Förvrängda, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    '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'
    // VECKANS-SLUT
  );

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  // Svarens ordning på skärmen: index i q.a (0 = rätt). Bestäms av frågan, så alla ser samma ordning.
  function ordning(q) {
    var o = [0, 1, 2], h = hash(q.d[0] + '|' + q.a[1][0] + '|' + q.a[2][0]);
    for (var i = 2; i > 0; i--) { var j = h % (i + 1); h = Math.floor(h / 3) + 7; var t = o[i]; o[i] = o[j]; o[j] = t; }
    return o;
  }

  // Hur djupt två släktlinjer går ihop (antal gemensamma grupper uppifrån).
  function djup(a, b) {
    a = a.split('>'); b = b.split('>');
    var i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return i;
  }
  // Har frågan exakt ett rätt svar, och är det det första?
  function giltig(q) {
    if (!q || !q.d || !q.a || q.a.length !== 3 || !q.f) return false;
    var d = q.a.map(function (x) { return djup(q.d[2], x[2]); });
    return d[0] > d[1] && d[0] > d[2];
  }

  // Tio slumpade övningsfrågor (slump = funktion som ger 0–1).
  function ovningsRunda(slump) {
    var idx = OVNING.map(function (_, i) { return i; });
    for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(slump() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    return idx.slice(0, ANTAL);
  }

  function ratt(fragor, svar) {
    var n = 0;
    svar.forEach(function (v, i) { if (v === 0 && fragor[i]) n++; });
    return n;
  }

  // "the hippo", men "humans".
  function med(namn) { return namn === 'human' ? 'humans' : 'the ' + namn; }

  var S = {
    ANTAL: ANTAL,
    OVNING: OVNING,
    veckans: function () { return VECKANS; },
    ordning: ordning,
    djup: djup,
    giltig: giltig,
    ovningsRunda: ovningsRunda,
    ratt: ratt,
    med: med,
    // Fotots nyckel (bilder.js, bilder/<nyckel>.jpg).
    bildnyckel: function (namn) { return hash(namn).toString(36); },
    // Jämförbart värde: flest rätt, sedan lägst tid (tiondelar). Lägre är bättre.
    varde: function (antalRatt, ms) { return (ANTAL - antalRatt) * 100000 + Math.min(Math.floor(ms / 100), 99999); }
  };
  if (nod) module.exports = S;
  else rot.Slakting = S;
})(typeof window !== 'undefined' ? window : globalThis);
