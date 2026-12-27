// Sudoku 9×9: motorn, utan något som ritar. Laddas av index.html och av valj-pussel.js/testerna (node).
// Samma motor som familjens spelsamling (adventskalender, spelsamling/spel/sudoku/) och decemberns lucka 18,
// här bara 9 × 9 och med en slumpfunktion som parameter, så att veckans pussel kan väljas i förväg.
// Ett pussel är { givna: [81 siffror, 0 = tom], losning: [81 siffror] }, rad för rad uppifrån.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  var N = 9, BR = 3, BK = 3, ALLA = (1 << N) - 1;
  // Antal givna per svårighet (som spelsamlingen). Medel = 30 givna, löses med bara singlar.
  var GIVNA = [36, 30, 0];
  var MEDEL = 1;

  // Veckans pussel, valt i förväg med valj-pussel.js (samma för alla).
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'bX3sTRka+93Nv08KUNWZ+xN0TediDy8aMy8F3xiz7/jGoxAnAQCpq0qNI/2fvI5TPR89k6emT1wR/5RterjUBgG0C3Dx89byqTMSqQHRANFDb1Oi1JM0RAGOw6icgotRjSWsGgWoAYM8CIUdLStASWtCaM4TVrsgsYzdQiAWqfIqvgEqF5/eEYgg80hH3s/jHh3xqkEAQoYRlVAq8NV/JXcp2OtGcPGOJ+RDzL5SRUKt2PSUBMrHgvoKPA=='
    // VECKANS-SLUT
  );

  function box(i) { return Math.floor(Math.floor(i / N) / BR) * BR + Math.floor((i % N) / BK); }
  var ENHETER = [], i, j, k;
  for (k = 0; k < N; k++) ENHETER.push([], [], []);
  for (i = 0; i < N * N; i++) {
    ENHETER[Math.floor(i / N) * 3].push(i);
    ENHETER[(i % N) * 3 + 1].push(i);
    ENHETER[box(i) * 3 + 2].push(i);
  }
  var GRANNAR = [];
  for (i = 0; i < N * N; i++) {
    GRANNAR[i] = [];
    for (j = 0; j < N * N; j++) {
      if (j !== i && (Math.floor(j / N) === Math.floor(i / N) || j % N === i % N || box(j) === box(i))) GRANNAR[i].push(j);
    }
  }
  var INNEHALL = ENHETER.map(function (u) { var m = {}; u.forEach(function (j) { m[j] = true; }); return m; });
  var SIFFROR = []; for (k = 1; k <= N; k++) SIFFROR.push(k);
  function bitar(m) { var n = 0; while (m) { m &= m - 1; n++; } return n; }
  function siffra(m) { return 31 - Math.clz32(m) + 1; }   // m har en enda bit

  function blanda(lista, r) {
    for (var a = lista.length - 1; a > 0; a--) { var b = Math.floor(r() * (a + 1)); var t = lista[a]; lista[a] = lista[b]; lista[b] = t; }
    return lista;
  }

  // Fyller ett tomt rutnät med slumpad backtracking.
  function fyll(r) {
    var g = []; for (var i = 0; i < N * N; i++) g.push(0);
    function steg(i) {
      if (i === N * N) return true;
      var s = blanda(SIFFROR.slice(), r);
      for (var k = 0; k < s.length; k++) {
        if (GRANNAR[i].every(function (j) { return g[j] !== s[k]; })) { g[i] = s[k]; if (steg(i + 1)) return true; }
      }
      g[i] = 0;
      return false;
    }
    steg(0);
    return g;
  }

  // Löser med mänsklig logik. Returnerar svåraste nivån som behövdes (1–3), eller 0 om det inte gick.
  // 1 = gömd singel, 2 = + naken singel, 3 = + par och pekande par.
  // Ett pussel som går att lösa så har exakt en lösning.
  function losLogiskt(givna, maxNiva) {
    var g = givna.slice(), kand = new Array(N * N), kvar = 0, i, e, d, k, u, j, bit;
    for (i = 0; i < N * N; i++) { kand[i] = g[i] ? 0 : ALLA; if (!g[i]) kvar++; }
    function satt(i, v) {
      g[i] = v; kand[i] = 0; kvar--;
      var gr = GRANNAR[i], b = ~(1 << (v - 1));
      for (var q = 0; q < gr.length; q++) kand[gr[q]] &= b;
    }
    for (i = 0; i < N * N; i++) if (givna[i]) {
      var gr = GRANNAR[i], b = ~(1 << (givna[i] - 1));
      for (k = 0; k < gr.length; k++) kand[gr[k]] &= b;
    }
    var niva = 1;
    while (kvar) {
      var hittat = false;
      // Gömd singel: siffran får bara plats på ett ställe i en enhet.
      for (e = 0; e < ENHETER.length && !hittat; e++) {
        u = ENHETER[e];
        var en = 0, flera = 0, sett = 0;
        for (k = 0; k < N; k++) { j = u[k]; if (g[j]) sett |= 1 << (g[j] - 1); else { flera |= en & kand[j]; en |= kand[j]; } }
        if ((en | sett) !== ALLA) return 0;   // en siffra får inte plats alls
        var ensam = en & ~flera;
        if (ensam) {
          bit = ensam & -ensam;
          for (k = 0; k < N; k++) if (kand[u[k]] & bit) { satt(u[k], siffra(bit)); break; }
          hittat = true;
        }
      }
      if (hittat) continue;
      for (i = 0; i < N * N; i++) if (!g[i] && !kand[i]) return 0;   // motsägelse
      if (maxNiva < 2) return 0;
      for (i = 0; i < N * N; i++) {
        if (!g[i] && (kand[i] & (kand[i] - 1)) === 0) { satt(i, siffra(kand[i])); hittat = true; niva = Math.max(niva, 2); break; }
      }
      if (hittat) continue;
      if (maxNiva < 3) return 0;
      var andrat = false;
      // Pekande par: siffran i en ruta ligger bara i en rad eller kolumn, eller tvärtom.
      for (e = 0; e < ENHETER.length; e++) {
        for (d = 0; d < N; d++) {
          bit = 1 << d;
          var p = ENHETER[e].filter(function (j) { return kand[j] & bit; });
          if (p.length < 2) continue;
          for (var f = 0; f < ENHETER.length; f++) {
            if (f === e || !p.every(function (j) { return INNEHALL[f][j]; })) continue;
            ENHETER[f].forEach(function (j) { if (p.indexOf(j) < 0 && kand[j] & bit) { kand[j] &= ~bit; andrat = true; } });
          }
        }
      }
      // Nakna par: två celler i en enhet med samma två kandidater.
      for (e = 0; e < ENHETER.length; e++) {
        u = ENHETER[e];
        for (var a = 0; a < N; a++) for (var c = a + 1; c < N; c++) {
          var m = kand[u[a]];
          if (m && bitar(m) === 2 && kand[u[c]] === m) {
            for (k = 0; k < N; k++) if (k !== a && k !== c && kand[u[k]] & m) { kand[u[k]] &= ~m; andrat = true; }
          }
        }
      }
      // Gömda par: två siffror som bara får plats i samma två celler.
      for (e = 0; e < ENHETER.length; e++) {
        u = ENHETER[e];
        var platser = [];
        for (d = 0; d < N; d++) { platser[d] = 0; for (k = 0; k < N; k++) if (kand[u[k]] & (1 << d)) platser[d] |= 1 << k; }
        for (var d1 = 0; d1 < N; d1++) for (var d2 = d1 + 1; d2 < N; d2++) {
          if (platser[d1] === platser[d2] && bitar(platser[d1]) === 2) {
            var hall = (1 << d1) | (1 << d2);
            for (k = 0; k < N; k++) if (platser[d1] & (1 << k) && kand[u[k]] & ~hall) { kand[u[k]] &= hall; andrat = true; }
          }
        }
      }
      if (!andrat) return 0;
      niva = 3;
    }
    return niva;
  }

  // Skapar ett pussel (som spelsamlingen). Lätt och medel löses med singlar, svår så få givna som möjligt.
  function skapaPussel(svarighet, r) {
    var bast = null;
    for (var forsok = 0; forsok < (svarighet === 2 ? 25 : 1); forsok++) {
      var losning = fyll(r);
      var g = losning.slice(), givna = N * N;
      var ordning = [];
      for (var i = 0; i < N * N; i++) ordning.push(i);
      blanda(ordning, r);
      for (var k = 0; k < ordning.length && givna > GIVNA[svarighet]; k++) {
        var c = ordning[k], v = g[c];
        g[c] = 0;
        if (losLogiskt(g, svarighet === 2 ? 3 : 1)) givna--; else g[c] = v;
      }
      var p = { givna: g, losning: losning, antal: givna, niva: losLogiskt(g, 3) };
      if (!bast || p.niva > bast.niva || (p.niva === bast.niva && p.antal < bast.antal)) bast = p;
    }
    return { givna: bast.givna, losning: bast.losning };
  }

  // Kontroll (för testerna och valj-pussel.js): rätt form, lösningen stämmer med de givna och är en riktig sudoku,
  // och pusslet går att lösa med bara singlar (då har det exakt en lösning).
  function kontrollera(p) {
    if (!p || p.givna.length !== N * N || p.losning.length !== N * N) return 'fel storlek';
    for (var i = 0; i < N * N; i++) {
      if (p.givna[i] && p.givna[i] !== p.losning[i]) return 'givna stämmer inte med lösningen';
      if (GRANNAR[i].some(function (j) { return p.losning[j] === p.losning[i]; })) return 'lösningen är ingen sudoku';
    }
    if (losLogiskt(p.givna, 1) !== 1) return 'går inte att lösa med bara singlar';
    return '';
  }

  function ovningsPussel(r) { return skapaPussel(MEDEL, r); }
  // Veckans pussel som listor (det står som två textrader med 81 siffror i VECKANS).
  function veckans() {
    function lista(t) { return t.split('').map(Number); }
    return { givna: lista(VECKANS.givna), losning: lista(VECKANS.losning) };
  }

  var Sudoku = { N: N, BR: BR, BK: BK, GRANNAR: GRANNAR, VECKANS: VECKANS, MEDEL: MEDEL, GIVNA: GIVNA,
    skapaPussel: skapaPussel, ovningsPussel: ovningsPussel, veckans: veckans, losLogiskt: losLogiskt, kontrollera: kontrollera };
  if (typeof module !== 'undefined' && module.exports) module.exports = Sudoku;
  else rot.Sudoku = Sudoku;
})(typeof window !== 'undefined' ? window : globalThis);
