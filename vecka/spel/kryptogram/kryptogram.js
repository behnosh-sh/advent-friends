// Kryptogrammet (Cryptogram): citaten och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// Ett känt engelskt citat där varje bokstav A–Z bytts mot en annan (ingen bokstav blir sig själv).
// Mellanrum och skiljetecken står kvar. Samma frö ger alltid samma chiffer och samma givna bokstäver.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var GIVNA = 2;   // så många bokstäver är ifyllda från start

  // Övningscitat i klartext. Behnosh får se dem.
  var OVNING = [
    { text: 'That’s one small step for man, one giant leap for mankind.', vem: 'Neil Armstrong' },
    { text: 'It was the best of times, it was the worst of times.', vem: 'Charles Dickens' },
    { text: 'All happy families are alike; each unhappy family is unhappy in its own way.', vem: 'Leo Tolstoy' },
    { text: 'Life is like a box of chocolates. You never know what you’re gonna get.', vem: 'Forrest Gump' },
    { text: 'Two roads diverged in a wood, and I took the one less traveled by, and that has made all the difference.', vem: 'Robert Frost' },
    { text: 'The journey of a thousand miles begins with a single step.', vem: 'Lao Tzu' },
    { text: 'Hope is the thing with feathers that perches in the soul.', vem: 'Emily Dickinson' },
    { text: 'Imagination is more important than knowledge.', vem: 'Albert Einstein' },
    { text: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.', vem: 'Jane Austen' }
  ];

  // Veckans citat { text, vem }, valt i förväg med valj-citat.js (samma för alla). Förvrängt, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'bX3/QRcAuMXV0xBOQIDfrlU9Cb87UnwKd3dcmwnqrOiY8kNyUhL68hSYdqiP5tYCY0hox7OzHRlV6sw7PuCNWVakWCGo44akuWBI+F+FVYBUKg3li8okH0SemvmQxoZdmy/rVk6oTcRpE40IUXkZHS1UHZxLA/lw55yR'
    // VECKANS-SLUT
  );

  // Versaler, och alla apostrofer som ’. Bara A–Z krypteras.
  function normalisera(text) { return text.toUpperCase().replace(/['‘’]/g, '’'); }
  function arBokstav(t) { return t >= 'A' && t <= 'Z'; }
  function bokstaver(text) {
    var finns = {};
    normalisera(text).split('').forEach(function (t) { if (arBokstav(t)) finns[t] = true; });
    return A.split('').filter(function (t) { return finns[t]; });
  }
  function antalBokstaver(text) { return normalisera(text).split('').filter(arBokstav).length; }

  function blanda(lista, slump) {
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(slump() * (i + 1)), x = lista[i];
      lista[i] = lista[j]; lista[j] = x;
    }
    return lista;
  }

  // Chiffret: klar bokstav -> krypterad bokstav, och ingen bokstav blir sig själv.
  function skapaChiffer(slump) {
    var c;
    do c = blanda(A.split(''), slump); while (c.some(function (t, i) { return t === A[i]; }));
    var till = {};
    A.split('').forEach(function (t, i) { till[t] = c[i]; });
    return till;
  }

  // Bygger en omgång: rutor i läsordning och de givna bokstäverna.
  // rutor: [{ t: tecken som det står (versal), k: krypterad bokstav eller null, ord: ordets nummer }]
  function skapa(citat, slump) {
    var till = skapaChiffer(slump), text = normalisera(citat.text);
    var rutor = [], ord = 0;
    text.split('').forEach(function (t) {
      if (t === ' ') { ord++; return; }
      rutor.push({ t: t, k: arBokstav(t) ? till[t] : null, ord: ord });
    });
    var fran = {};
    Object.keys(till).forEach(function (t) { fran[till[t]] = t; });
    // Givna: bokstäver som står minst två gånger, slumpade med samma frö.
    var antal = {};
    rutor.forEach(function (r) { if (r.k) antal[r.k] = (antal[r.k] || 0) + 1; });
    var kandidater = Object.keys(antal).sort().filter(function (k) { return antal[k] >= 2; });
    var givna = blanda(kandidater, slump).slice(0, GIVNA).sort();
    var krypterade = Object.keys(antal).sort();
    return { rutor: rutor, fran: fran, givna: givna, krypterade: krypterade, vem: citat.vem, text: citat.text };
  }

  // Är allt rätt? gissat: { krypterad: klar }
  function arLost(omg, gissat) {
    return omg.krypterade.every(function (k) { return gissat[k] === omg.fran[k]; });
  }
  function arFylld(omg, gissat) {
    return omg.krypterade.every(function (k) { return !!gissat[k]; });
  }

  // Ledtråden: den valda rutans bokstav om den är tom eller fel, annars den första tomma eller felaktiga i läsordning.
  function ledtrad(omg, gissat, last, vald) {
    function behover(k) { return k && !last[k] && gissat[k] !== omg.fran[k]; }
    if (vald != null && omg.rutor[vald] && behover(omg.rutor[vald].k)) return omg.rutor[vald].k;
    for (var i = 0; i < omg.rutor.length; i++) if (behover(omg.rutor[i].k)) return omg.rutor[i].k;
    return null;
  }

  var K = {
    // Finalens omgång (The Final Countdown 25 dec 2027, Play it again), tagen ur övningen och förvrängd.
    final: function () { return Hemlig.las('bX3/QRcAuMXV0xBOQITFpwcwFbghWTtda3AdmEjtu62Ms0FlUxL1/AnMOu+Dp8gGYA03gdW9Xz4P6vB6atyLW1rtXi7kvg=='); },
    OVNING: OVNING, GIVNA: GIVNA,
    normalisera: normalisera, bokstaver: bokstaver, antalBokstaver: antalBokstaver,
    skapaChiffer: skapaChiffer, skapa: skapa, arLost: arLost, arFylld: arFylld, ledtrad: ledtrad,
    veckans: function () { return VECKANS; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = K;
  else rot.Kryptogram = K;
})(typeof window !== 'undefined' ? window : globalThis);
