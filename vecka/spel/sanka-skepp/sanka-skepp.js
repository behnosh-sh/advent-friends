// Sänka skepp (Sink the Fleet): havet, skeppen och skotten, utan något som ritar.
// Laddas av index.html och av testerna (node). Rutorna numreras 0–99: rad * 10 + kolumn, rad A–J uppifrån.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var N = 10;
  var FLOTTAN = [5, 4, 3, 3, 2];
  var NAMN = ['Flagship', 'Cruiser', 'Ferry', 'Tugboat', 'Dinghy'];

  // Veckans hav: samma frö för alla den veckan. Visas inte på skärmdumpar (Behnosh tävlar själv).
  var VECKANS_FRO = Hemlig.las('NCzqSgQVt4yc+A9KTdeZ+RBpDOR/XiMbZStYzQ==');

  function grannar(i, snett) {
    var r = Math.floor(i / N), c = i % N, ut = [];
    for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      if (!snett && dr && dc) continue;
      var rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < N && cc >= 0 && cc < N) ut.push(rr * N + cc);
    }
    return ut;
  }

  // Rutorna ett skepp täcker. s = { r, c, l, ner } (ner = lodrätt).
  function rutor(s) {
    var ut = [];
    for (var k = 0; k < s.l; k++) ut.push(s.ner ? (s.r + k) * N + s.c : s.r * N + s.c + k);
    return ut;
  }

  // Lägger ut flottan med slump(). Skeppen rör inte varandra, inte ens snett.
  function placera(slump) {
    for (var forsok = 0; forsok < 1000; forsok++) {
      var upptagen = new Array(N * N).fill(false), skepp = [], ok = true;
      for (var k = 0; k < FLOTTAN.length && ok; k++) {
        var l = FLOTTAN[k], lagd = false;
        for (var t = 0; t < 200 && !lagd; t++) {
          var ner = slump() < 0.5;
          var s = { r: Math.floor(slump() * (ner ? N - l + 1 : N)), c: Math.floor(slump() * (ner ? N : N - l + 1)), l: l, ner: ner };
          var rr = rutor(s);
          if (rr.some(function (i) { return upptagen[i]; })) continue;
          rr.forEach(function (i) { upptagen[i] = true; grannar(i, true).forEach(function (g) { upptagen[g] = true; }); });
          skepp.push(s);
          lagd = true;
        }
        ok = lagd;
      }
      if (ok) return skepp;
    }
    throw new Error('kunde inte placera flottan');
  }

  // Läget efter en följd skott. Returnerar per ruta: 0 okänd, 1 miss, 2 träff, 3 sänkt, 4 säkert vatten (runt sänkt).
  // och vilka skepp som är sänkta.
  function lage(skepp, skott) {
    var ruta = new Array(N * N).fill(0), agare = new Array(N * N).fill(-1);
    skepp.forEach(function (s, k) { rutor(s).forEach(function (i) { agare[i] = k; }); });
    var traffar = skepp.map(function () { return 0; }), sankt = skepp.map(function () { return false; });
    var skjutna = {};
    skott.forEach(function (i) {
      if (skjutna[i]) return;
      skjutna[i] = true;
      if (agare[i] < 0) { ruta[i] = 1; return; }
      ruta[i] = 2;
      var k = agare[i];
      if (++traffar[k] === skepp[k].l) sankt[k] = true;
    });
    skepp.forEach(function (s, k) {
      if (!sankt[k]) return;
      rutor(s).forEach(function (i) {
        ruta[i] = 3;
        grannar(i, true).forEach(function (g) { if (ruta[g] === 0) ruta[g] = 4; });
      });
    });
    var antal = Object.keys(skjutna).length;
    var traff = skott.filter(function (i, j) { return agare[i] >= 0 && skott.indexOf(i) === j; }).length;
    return { ruta: ruta, sankt: sankt, skott: antal, traffar: traff, klar: sankt.every(Boolean) };
  }

  // Vad ett skott på ruta i ger: null om det inte går (redan skjutet eller säkert vatten), annars 'miss', 'traff' eller 'sankt'.
  function utfall(skepp, skott, i) {
    var fore = lage(skepp, skott);
    if (fore.ruta[i] !== 0) return null;
    var efter = lage(skepp, skott.concat([i]));
    if (efter.ruta[i] === 1) return 'miss';
    if (efter.ruta[i] === 3) return 'sankt';
    return 'traff';
  }

  // Vilket skepp som täcker ruta i, eller -1.
  function skeppPa(skepp, i) {
    for (var k = 0; k < skepp.length; k++) if (rutor(skepp[k]).indexOf(i) >= 0) return k;
    return -1;
  }

  function namn(i) { return 'ABCDEFGHIJ'[Math.floor(i / N)] + (i % N + 1); }

  rot.SankaSkepp = {
    N: N, FLOTTAN: FLOTTAN, NAMN: NAMN, VECKANS_FRO: VECKANS_FRO,
    placera: placera, rutor: rutor, lage: lage, utfall: utfall, skeppPa: skeppPa, grannar: grannar, namn: namn
  };
  if (typeof module !== 'undefined') module.exports = rot.SankaSkepp;
})(typeof window !== 'undefined' ? window : globalThis);
