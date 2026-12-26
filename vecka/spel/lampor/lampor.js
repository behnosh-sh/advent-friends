// Lanterns (Släck lamporna): brädor och logik, utan något som ritar. Laddas av index.html och av valj-brador.js/testerna (node).
// En bräda är { niva, rad }: niva 0–2 (se NIVAER) och rad = en siffra per lykta, rad för rad uppifrån.
//   Två lägen: 1 tänd, 0 släckt. Tre lägen: 2 stark, 1 svag, 0 släckt.
// Ett tryck sänker lyktan och dess grannar ett steg. En släckt lykta blir stark (två lägen: tänd) igen.
// Alla släckta = klar. Färsta tryck räknas exakt: A·x = läget (mod antal lägen), lös och prova hela nollrummet.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  var PLUS = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]];
  var KRYSS = [[0, 0], [-1, -1], [-1, 1], [1, -1], [1, 1]];
  // De tre brädorna i en runda. bast = det färsta antal tryck som generatorn väljer brädor med.
  var NIVAER = [
    { n: 5, monster: PLUS, lagen: 2, namn: 'Plus', bast: [7, 8], minTanda: 9 },
    { n: 6, monster: KRYSS, lagen: 2, namn: 'Diagonals', bast: [9, 10], minTanda: 13 },
    { n: 7, monster: PLUS, lagen: 3, namn: 'Three steps', bast: [10, 11], minTanda: 18 }
  ];

  // Veckans tre brädor, valda i förväg med valj-brador.js (samma för alla).
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpSgYC+93NrVMYEoTN6R1mTeZjDSsaMi4N3xmy7/nOoxAmBgKookqIJO/SqcVBY0Z7wr2pTkADuMMwaLLGBwG0C3D289XwqDIQqQDSAdVFb1Kg05Y1RgCPwrqBkNcOz3r0Vh+mQINqWMFLOSJGVHwGPpkFXawpuI7dRSQWo/oougcpFJbdFo0k9kBM2cngHBn7rkMDRoMWnVks8tR6LXch3+1Ec/WKN6Am'
    // VECKANS-SLUT
  );

  // Vilka lyktor ett tryck på i påverkar.
  var grannCache = {};
  function grannar(niva, i) {
    var N = NIVAER[niva], nyckel = niva + ':' + i;
    if (grannCache[nyckel]) return grannCache[nyckel];
    var r = Math.floor(i / N.n), c = i % N.n, ut = [];
    N.monster.forEach(function (d) {
      var rr = r + d[0], cc = c + d[1];
      if (rr >= 0 && rr < N.n && cc >= 0 && cc < N.n) ut.push(rr * N.n + cc);
    });
    return (grannCache[nyckel] = ut);
  }

  function lage(brada) { return brada.rad.split('').map(Number); }
  function tryck(niva, l, i) {
    var p = NIVAER[niva].lagen, ny = l.slice();
    grannar(niva, i).forEach(function (j) { ny[j] = (ny[j] + p - 1) % p; });
    return ny;
  }
  function spela(brada, lista) {
    var l = lage(brada);
    for (var k = 0; k < lista.length; k++) l = tryck(brada.niva, l, lista[k]);
    return l;
  }
  function arKlar(l) { return l.every(function (v) { return v === 0; }); }
  function tanda(l) { return l.filter(function (v) { return v > 0; }).length; }

  function inv(a, p) { for (var x = 1; x < p; x++) if (a * x % p === 1) return x; return 0; }

  // Färsta tryck från läget l: { tryck: [antal per lykta 0..lagen-1], antal } eller null om det inte går.
  function los(niva, l) {
    var N = NIVAER[niva], p = N.lagen, m = N.n * N.n;
    // Rad j i A: vilka tryck som påverkar lykta j (mönstren är symmetriska, så samma som grannar(j)).
    var A = [];
    for (var j = 0; j < m; j++) {
      var rad = new Array(m + 1).fill(0);
      grannar(niva, j).forEach(function (k) { rad[k] = 1; });
      rad[m] = l[j] % p;
      A.push(rad);
    }
    var pivotKol = [], r = 0;
    for (var c = 0; c < m && r < m; c++) {
      var piv = -1;
      for (var i = r; i < m; i++) if (A[i][c] % p) { piv = i; break; }
      if (piv < 0) continue;
      var t = A[r]; A[r] = A[piv]; A[piv] = t;
      var f = inv(A[r][c], p);
      for (var k = c; k <= m; k++) A[r][k] = A[r][k] * f % p;
      for (i = 0; i < m; i++) {
        if (i === r || !A[i][c]) continue;
        var g = A[i][c];
        for (k = c; k <= m; k++) A[i][k] = ((A[i][k] - g * A[r][k]) % p + p) % p;
      }
      pivotKol.push(c);
      r++;
    }
    for (i = r; i < m; i++) if (A[i][m]) return null;
    var fria = [];
    for (c = 0; c < m; c++) if (pivotKol.indexOf(c) === -1) fria.push(c);
    var bast = null, antalFria = Math.pow(p, fria.length);
    for (var kod = 0; kod < antalFria; kod++) {
      var x = new Array(m).fill(0), q = kod;
      fria.forEach(function (fc) { x[fc] = q % p; q = Math.floor(q / p); });
      for (i = 0; i < r; i++) {
        var v = A[i][m];
        fria.forEach(function (fc) { v -= A[i][fc] * x[fc]; });
        x[pivotKol[i]] = ((v % p) + p) % p;
      }
      var s = x.reduce(function (a, b) { return a + b; }, 0);
      if (!bast || s < bast.antal) bast = { tryck: x, antal: s };
    }
    return bast;
  }
  function bast(brada) { return los(brada.niva, lage(brada)).antal; }

  // En slumpad bräda på nivån: tryck på några lyktor, och behåll den om färsta tryck hamnar rätt
  // och tillräckligt många lyktor lyser.
  function generera(niva, slump) {
    var N = NIVAER[niva], m = N.n * N.n;
    for (var forsok = 0; forsok < 5000; forsok++) {
      var x = new Array(m).fill(0), mal = N.bast[0] + Math.floor(slump() * (N.bast[1] - N.bast[0] + 2)), summa = 0;
      while (summa < mal) {
        var i = Math.floor(slump() * m);
        if (x[i] === N.lagen - 1) continue;
        x[i]++; summa++;
      }
      // Läget som de trycken släcker: A·x.
      var l = new Array(m).fill(0);
      for (i = 0; i < m; i++) for (var k = 0; k < x[i]; k++) grannar(niva, i).forEach(function (j) { l[j] = (l[j] + 1) % N.lagen; });
      if (tanda(l) < N.minTanda) continue;
      var b = los(niva, l).antal;
      if (b < N.bast[0] || b > N.bast[1]) continue;
      return { niva: niva, rad: l.join('') };
    }
    throw new Error('ingen bräda hittades på nivå ' + niva);
  }

  function veckansBrador() { return VECKANS.slice(); }
  // En övningsrunda: tre nya brädor (aldrig någon av veckans).
  function ovningsBrador(slump) {
    var veckans = VECKANS.map(function (b) { return b.rad; });
    return NIVAER.map(function (_, niva) {
      var b;
      do b = generera(niva, slump); while (veckans.indexOf(b.rad) !== -1);
      return b;
    });
  }

  rot.Lampor = { NIVAER: NIVAER, VECKANS: VECKANS, grannar: grannar, lage: lage, tryck: tryck, spela: spela, arKlar: arKlar,
    tanda: tanda, los: los, bast: bast, generera: generera, veckansBrador: veckansBrador, ovningsBrador: ovningsBrador };
  if (typeof module !== 'undefined' && module.exports) module.exports = rot.Lampor;
})(typeof window !== 'undefined' ? window : globalThis);
