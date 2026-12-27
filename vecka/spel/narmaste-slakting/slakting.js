// Närmaste släkting (Closest Relative): frågorna och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// En fråga: ett djur och tre svar. Rätt svar är det djur som har den närmaste gemensamma förfadern med frågans djur.
// Fråga: { d: [namn, emoji, släktlinje], a: [[namn, emoji, släktlinje] × 3, rätt svar först], f: förklaring,
//          t: 1 om det självklara svaret är rätt (annars är det rätta svaret det överraskande) }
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

  // Tio slumpade övningsfrågor (slump = funktion som ger 0–1): 4–6 där det självklara svaret är rätt (q.t), resten
  // överraskande, så att det inte lönar sig att alltid välja det konstigaste svaret. Ger index i OVNING.
  function ovningsRunda(slump) {
    function blanda(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(slump() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    var vanliga = [], andra = [];
    OVNING.forEach(function (q, i) { (q.t ? vanliga : andra).push(i); });
    var k = Math.min(4 + Math.floor(slump() * 3), vanliga.length);
    return blanda(blanda(vanliga).slice(0, k).concat(blanda(andra).slice(0, ANTAL - k)));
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
