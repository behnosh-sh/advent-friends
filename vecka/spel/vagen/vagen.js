// Vågen (The Scale): logik utan något som ritar. Laddas av index.html, valj-omgangar.js och testerna (node).
// Alla kulor väger lika utom en. I en vanlig omgång vet man att den udda är tyngre. I en tl-omgång kan den vara
// tyngre eller lättare, och man ska säga vilken kula och åt vilket håll.
//
// Möjligheterna hålls som en lista kan[i] per kula: 1 = kan vara tyngre, 2 = kan vara lättare, 3 = båda, 0 = vanlig.
// En vägning är två listor med kulnummer, lika många i varje skål. Utfall: 'v' vänster tyngre, 'h' höger tyngre, '=' lika.
//
// Vågen fuskar åt rätt håll: den bestämmer inte vilken kula som är udda förrän den måste. Vid varje vägning svarar den
// det utfall som kräver flest vägningar till (minst(...)), vid lika det som lämnar flest möjligheter, och vid lika igen
// avgör veckans frö. Då kan ingen ha tur, och det går alltid att klara omgången på minst(start) vägningar.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  // Veckans tre omgångar: { n: antal kulor, tl: tyngre eller lättare, fro: frö för vågens val vid lika }.
  // Valda med valj-omgangar.js och förvrängda (Behnosh tävlar själv).
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpSk1Oo9PV6RMYWoPIp1QhUfU0TnQIOT1Zihq17Pif8RMkD1H89k/dNrCD/pwNLxU8m7OxCwAD8MQ1JvuBGxPiSS/k+cb0+jRGrQLSBIUWbwCp1MIzVE2SiKjegt0PzmfnAA6oAdV2RNIGOX4GF3xOfc4VUeoruduPRnJA8/wuvgI6W/o='
    // VECKANS-SLUT
  );

  // Övningens antal kulor per omgång. Veckans antal tas bort ur listan (ovningsOmgangar), så att övningen alltid skiljer sig.
  var OVNING = [
    { tl: false, n: [5, 6, 7, 8, 9] },          // bästa: 2 vägningar
    { tl: false, n: [11, 12, 13, 14, 15, 16, 17, 18, 19] }, // bästa: 3
    { tl: true, n: [8, 9, 10, 11, 12] }         // bästa: 3
  ];

  function start(n, tl) { var k = []; for (var i = 0; i < n; i++) k.push(tl ? 3 : 1); return k; }
  function moj(kan) { var m = 0; kan.forEach(function (k) { m += (k & 1) + (k >> 1 & 1); }); return m; }
  // Räknar kulor av varje sort: [U (båda), T (bara tyngre), L (bara lättare), G (vanliga)].
  function sorter(kan) { var s = [0, 0, 0, 0]; kan.forEach(function (k) { s[k === 3 ? 0 : k === 1 ? 1 : k === 2 ? 2 : 3]++; }); return s; }

  // Möjligheterna efter ett utfall.
  function efter(kan, v, h, utfall) {
    var sida = kan.map(function () { return 0; });
    v.forEach(function (i) { sida[i] = 1; });
    h.forEach(function (i) { sida[i] = 2; });
    return kan.map(function (k, i) {
      if (utfall === '=') return sida[i] ? 0 : k;
      var tung = utfall === 'v' ? 1 : 2;   // skålen som gick ner
      if (!sida[i]) return 0;
      return sida[i] === tung ? k & 1 : k & 2;
    });
  }

  // ===== Färsta vägningar (räknat på antal kulor av varje sort) =====
  var minne = {};
  function log3(m) { var w = 0, p = 1; while (p < m) { p *= 3; w++; } return w; }
  // Alla sätt att lägga kulor i skålarna, som antal per sort: [u1,t1,l1,g1, u2,t2,l2,g2]. Bara de som kan ge besked.
  function satt(U, T, L, G) {
    var ut = [];
    for (var u1 = 0; u1 <= U; u1++) for (var u2 = 0; u1 + u2 <= U; u2++)
      for (var t1 = 0; t1 <= T; t1++) for (var t2 = 0; t1 + t2 <= T; t2++)
        for (var l1 = 0; l1 <= L; l1++) for (var l2 = 0; l1 + l2 <= L; l2++) {
          var a = u1 + t1 + l1, b = u2 + t2 + l2, g = Math.abs(a - b);
          if (g > G || a + b === 0) continue;
          ut.push([u1, t1, l1, a < b ? g : 0, u2, t2, l2, b < a ? g : 0]);
        }
    return ut;
  }
  function utfallSorter(S, w) {
    var U = S[0], T = S[1], L = S[2], G = S[3], n = U + T + L + G;
    var lika = [U - w[0] - w[4], T - w[1] - w[5], L - w[2] - w[6]];
    var ner1 = [0, w[0] + w[1], w[4] + w[6]], ner2 = [0, w[4] + w[5], w[0] + w[2]];
    return [ner1, ner2, lika].map(function (x) { return [x[0], x[1], x[2], n - x[0] - x[1] - x[2]]; });
  }
  function m(S) { return 2 * S[0] + S[1] + S[2]; }
  // Färsta vägningar som säkert räcker för att veta kula och håll (eller bara kula när ingen kan vara lättare).
  function minstSorter(S) {
    var M = m(S);
    if (M <= 1) return 0;
    var G = Math.min(S[3], 2 * S[0] + S[1] + S[2]);
    var nyckel = S[0] + ',' + S[1] + ',' + S[2] + ',' + G;
    if (minne[nyckel] !== undefined) return minne[nyckel];
    var S2 = [S[0], S[1], S[2], G], undre = log3(M), bast = Infinity;
    minne[nyckel] = Infinity;   // skydd mot vägningar som inte ger något
    var alla = satt(S2[0], S2[1], S2[2], S2[3]);
    for (var i = 0; i < alla.length && bast > undre; i++) {
      var ut = utfallSorter(S2, alla[i]), varst = 0, framsteg = true;
      for (var j = 0; j < 3; j++) {
        if (m(ut[j]) === M) { framsteg = false; break; }
        if (m(ut[j]) > 0) varst = Math.max(varst, minstSorter(ut[j]));
        if (1 + varst >= bast) break;
      }
      if (framsteg && 1 + varst < bast) bast = 1 + varst;
    }
    minne[nyckel] = bast;
    return bast;
  }
  // Samma sak för en lista kan[] (en per kula).
  function minst(kan) { return minstSorter(sorter(kan)); }

  // ===== Vågens svar =====
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // Utfallet vågen visar. nr = vilken vägning i omgången (för fröet vid lika).
  function svar(kan, v, h, fro, nr) {
    var val = ['v', 'h', '='].map(function (u) {
      var k = efter(kan, v, h, u);
      return { u: u, kan: k, m: moj(k), w: moj(k) ? minst(k) : -1, x: hash(fro + ':' + nr + ':' + u) };
    }).filter(function (x) { return x.m > 0; });
    val.sort(function (a, b) { return b.w - a.w || b.m - a.m || a.x - b.x; });
    return val[0].u;
  }

  // Gissning: rätt bara om det är den enda möjligheten. Annars tas just den möjligheten bort.
  // hall: 1 tyngre, 2 lättare (i en vanlig omgång alltid 1).
  function gissa(kan, kula, hall) {
    var ratt = moj(kan) === 1 && (kan[kula] & hall) !== 0;
    var ny = kan.slice();
    if (!ratt) ny[kula] &= ~hall;
    return { ratt: ratt, kan: ny };
  }
  function losning(kan) {   // när bara en möjlighet finns: { kula, hall }
    for (var i = 0; i < kan.length; i++) if (kan[i]) return { kula: i, hall: kan[i] };
    return null;
  }

  // En bästa vägning för läget (för "Show the solution"): konkreta kulnummer i varje skål.
  function bastaVagning(kan) {
    var S = sorter(kan), mal = minstSorter(S), G = Math.min(S[3], m(S));
    var alla = satt(S[0], S[1], S[2], G), M = m(S);
    for (var i = 0; i < alla.length; i++) {
      var ut = utfallSorter([S[0], S[1], S[2], G], alla[i]), varst = 0, ok = true;
      for (var j = 0; j < 3; j++) {
        if (m(ut[j]) === M) { ok = false; break; }
        if (m(ut[j]) > 0) varst = Math.max(varst, minstSorter(ut[j]));
      }
      if (!ok || 1 + varst !== mal) continue;
      var w = alla[i], grupp = [[], [], [], []];
      kan.forEach(function (k, nr) { grupp[k === 3 ? 0 : k === 1 ? 1 : k === 2 ? 2 : 3].push(nr); });
      var v = [], h = [];
      for (var s = 0; s < 4; s++) {
        v = v.concat(grupp[s].slice(0, w[s]));
        h = h.concat(grupp[s].slice(w[s], w[s] + w[4 + s]));
      }
      return { v: v, h: h };
    }
    return null;
  }

  // Spelar om sparade vägningar och gissningar: [{ v, h, u } | { gissa: kula, hall } | { svar: kula, hall }]. Ger kan.
  // Ett rätt svar (svar) ändrar ingenting.
  function spela(n, tl, steg) {
    var kan = start(n, tl);
    steg.forEach(function (x) {
      if (x.svar !== undefined) return;
      kan = x.gissa !== undefined ? gissa(kan, x.gissa, x.hall).kan : efter(kan, x.v, x.h, x.u);
    });
    return kan;
  }

  function veckansOmgangar() { return VECKANS.map(function (o) { return { n: o.n, tl: o.tl, fro: o.fro }; }); }
  function ovningsOmgangar(slump) {
    return OVNING.map(function (o, i) {
      var lista = o.n.filter(function (n) { return !VECKANS[i] || n !== VECKANS[i].n; });
      return { n: lista[Math.floor(slump() * lista.length)], tl: o.tl, fro: 'ovning-' + Math.floor(slump() * 1e9) };
    });
  }

  rot.Vagen = { VECKANS: VECKANS, OVNING: OVNING, start: start, moj: moj, sorter: sorter, efter: efter, minst: minst, minstSorter: minstSorter,
    svar: svar, gissa: gissa, losning: losning, bastaVagning: bastaVagning, spela: spela,
    veckansOmgangar: veckansOmgangar, ovningsOmgangar: ovningsOmgangar };
})(typeof window !== 'undefined' ? window : globalThis);
