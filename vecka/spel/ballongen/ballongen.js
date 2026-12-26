// Balloon Pop: logiken utan ritning, så att den kan testas i node (window.Ballongen / module.exports).
// Tio ballonger i tre färger. Varje färg smäller vid en slumpad pumpning inom sitt intervall (lika chans för varje).
(function () {
  var FARGER = [
    { namn: 'yellow', min: 2, max: 10 },
    { namn: 'red', min: 5, max: 20 },
    { namn: 'blue', min: 10, max: 30 }
  ];
  var ORDNING = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2];   // 3 gula, 4 röda, 3 blå i blandad ordning
  var ANTAL = ORDNING.length;
  // Medaljer: andel av det bästa möjliga (summan av pumpningarna strax före varje smäll). Se README.
  var GULD = 0.6, SILVER = 0.45, BRONS = 0.3;

  // Ballongerna: [{ f: färg 0–2, small: pumpningen som får den att smälla }].
  function ballonger(slump) {
    var o = ORDNING.slice();
    for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(slump() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
    return o.map(function (f) {
      var F = FARGER[f];
      return { f: f, small: F.min + Math.floor(slump() * (F.max - F.min + 1)) };
    });
  }

  // Bästa möjliga: knyt varje ballong pumpningen innan den smäller.
  function bastaMojliga(b) { return b.reduce(function (n, x) { return n + x.small - 1; }, 0); }

  function medalj(poang, b) {
    var a = poang / bastaMojliga(b);
    return a >= GULD ? 'guld' : a >= SILVER ? 'silver' : a >= BRONS ? 'brons' : '';
  }
  function grans(andel, b) { return Math.ceil(andel * bastaMojliga(b)); }

  var B = { FARGER: FARGER, ANTAL: ANTAL, GULD: GULD, SILVER: SILVER, BRONS: BRONS,
    ballonger: ballonger, bastaMojliga: bastaMojliga, medalj: medalj, grans: grans };
  if (typeof module !== 'undefined') module.exports = B; else window.Ballongen = B;
})();
