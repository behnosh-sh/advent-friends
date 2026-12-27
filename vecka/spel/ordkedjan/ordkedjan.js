// Ordkedjan (Word Chain): kedjorna och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// En kedja är 8 ord där varje par grannord blir ett sammansatt ord. Första och sista ordet syns, de sex i mitten
// är gömda med första bokstaven synlig. Hint visar nästa bokstav i ett gömt ord.
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var OVNING = nod ? require('./kedjor.js') : g.ORDKEDJAN_OVNING;

  // Veckans kedja (8 ord), vald i hemlighet med valj-veckans.js (samma för alla). Förvrängd, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TX3hRQYYuNPV/w1fAY6L5wUzHKM3TjkGIWhVikzv/eTc+09iRVe7v1jbe6zbp5JBf0Bizr2/XQFAvsd2Fw=='
    // VECKANS-SLUT
  );

  // Läget för en kedja: hur många bokstäver som visas i varje ord (första och sista helt, de gömda 1),
  // och vilka ord som är lösta.
  function nytt(kedja) {
    return {
      visade: kedja.map(function (w, i) { return i === 0 || i === kedja.length - 1 ? w.length : 1; }),
      losta: kedja.map(function (w, i) { return i === 0 || i === kedja.length - 1; })
    };
  }

  // Rätt gissning på ord i? Gissningen är hela ordet (versaler eller gemener).
  function gissa(kedja, lage, i, text) {
    if (lage.losta[i]) return false;
    if (String(text).toLowerCase() !== kedja[i]) return false;
    lage.losta[i] = true;
    lage.visade[i] = kedja[i].length;
    return true;
  }

  // Visar nästa bokstav i ord i. Blir hela ordet synligt räknas det som löst. Ger false om inget gick att visa.
  function ledtrad(kedja, lage, i) {
    if (lage.losta[i]) return false;
    lage.visade[i]++;
    if (lage.visade[i] >= kedja[i].length) { lage.visade[i] = kedja[i].length; lage.losta[i] = true; }
    return true;
  }

  function arLost(lage) { return lage.losta.every(Boolean); }

  // Nästa olösta ord efter i (runt), eller null.
  function nastaOlosta(lage, i) {
    var n = lage.losta.length;
    for (var d = 1; d <= n; d++) { var j = ((i == null ? -1 : i) + d) % n; if (!lage.losta[j]) return j; }
    return null;
  }

  var O = {
    OVNING: OVNING,
    // Finalens omgång (The Final Countdown 25 dec 2027, Play it again), tagen ur övningen och förvrängd.
    final: function () { return Hemlig.las('TX3qVh0b7d3bvxdfAYGL5wUoErQ5HjcIbGpJzQWhuaGb/0Q1GhDu/AjTNuGN8tsGZg0hgfr9G058'); },
    veckans: function () { return VECKANS; },
    nytt: nytt,
    gissa: gissa,
    ledtrad: ledtrad,
    arLost: arLost,
    nastaOlosta: nastaOlosta,
    // Jämförbart värde: färst ledtrådar, sedan lägst tid (tiondelar). Lägre är bättre.
    varde: function (ledtradar, ms) { return ledtradar * 100000 + Math.min(Math.floor(ms / 100), 99999); }
  };
  if (nod) module.exports = O;
  else rot.Ordkedjan = O;
})(typeof window !== 'undefined' ? window : globalThis);
