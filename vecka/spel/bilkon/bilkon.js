// Bilkön (Gridlock): banor och lösare, utan något som ritar. Laddas av index.html och av valj-banor.js/testerna (node).
// Brädet är 6×6. Bilar (2 rutor) och lastbilar (3 rutor) kör bara framåt och bakåt i sin egen riktning.
// Den röda bilen (A) ligger i rad 3 och ska ut genom öppningen i högra kanten.
// Ett drag = en bil flyttas, hur långt som helst. Flyttas samma bil igen direkt efter räknas det som samma drag.
// En bana skrivs som sex rader med sex tecken: '.' = tom ruta, A = röda bilen, B, C … = övriga fordon.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var N = 6;
  var UT_RAD = 2;          // raden med öppningen (0-räknat, alltså tredje raden)
  var UT_KOL = N - 2;      // röda bilen är ute när dess vänstra ruta står här

  // Veckans fem banor, valda i förväg med valj-banor.js (samma för alla). bast = färsta möjliga drag.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpRg4H7t3NqVMYEoTNrlVmR4xwElloQFx5zQWhmua41WdTFB671jv5OoqBp5JBRWcj6tXZXUADgekYA6apFR2mdQ6KjKuMu15dtUrAUoUHK0Gr2oomBFHalviSmrwcvGWGNybOGY0mc/JvXV88WnJWcbxmIclRq5LOPl1u2oA3qho6auunCpFb5V1cprb8Y2aEvS9OWsgFzglutsZwLHQ8za8VJ6DIN+cg3aElXDfZxeCNEta0/+xtB13AhPUudsYw20lZK/QaTHrEnwn3TXoTXcN+cmOPxJepr8cVCZTpfS2GnXfBy14nhBNUglI6IVg55XijJwckMXdtXVGyWNynMqr/cWnzUIGCa3gy025ZkrgSYW27LrxdNpZogFZlqnfELLSsMIDXve2CabXlyDq8nWxtR7+YxKPzd2psFVeiPvCB4V5oONrFi4O/1Zdu2a98qx+qCuGyOIIMYLEa3n4GfpOjVqXI+OpJ8e5A8oM7ND2r8iX0CkzSog=='
    // VECKANS-SLUT
  );

  // Övningsbanor: en lista per svårighetsnivå. En övningsrunda tar en bana ur varje lista.
  var OVNING = [
    // OVNING-START
    // Nivå 1: 3–5 drag
    [
      { bast: 3, rader: ['BCD.EE', 'BCDFFG', 'AA.H.G', 'II.HJ.', 'KLL.J.', 'KMMMJ.'] },
      { bast: 5, rader: ['BBCDDD', 'EEC.FG', 'HAAIFG', 'HJJI..', '..KKK.', 'LL..MM'] },
      { bast: 4, rader: ['B.CCC.', 'BDEE..', '.DAAFG', 'HHIJFG', 'K.IJLL', 'K.IMMM'] },
      { bast: 4, rader: ['BCC.DD', 'B..EEF', 'BAA.GF', 'HH..GI', 'JKLM.I', 'JKLMNN'] },
      { bast: 4, rader: ['BCDD..', 'BC....', 'AAEF..', 'GGEFHH', 'IIJJKL', 'MMNNKL'] }
    ],
    // Nivå 2: 7–9 drag
    [
      { bast: 7, rader: ['..B.CC', 'D.BEFF', 'DAAEGH', 'II..GH', 'JKLLG.', 'JKMMM.'] },
      { bast: 8, rader: ['BBCCC.', '...DEE', 'AAFD..', 'G.FHHI', 'GJJJKI', 'LLMMK.'] },
      { bast: 8, rader: ['BC.DDD', 'BCEEF.', 'AAGHFI', 'JJGH.I', 'K.G.LL', 'K..MMM'] },
      { bast: 8, rader: ['BCCDEE', 'BFFDGH', 'BIAAGH', 'JI..KK', 'J.L..M', '..LNNM'] },
      { bast: 8, rader: ['.BCDD.', '.BCEF.', 'GAAEF.', 'GHH.II', 'JJ.KKL', '.MMNNL'] }
    ],
    // Nivå 3: 11–13 drag
    [
      { bast: 12, rader: ['.BBCCC', 'DD.EFG', 'HAAEFG', 'H.IJJ.', '..IKKK', '..LLMM'] },
      { bast: 11, rader: ['B..CCD', 'B..EFD', 'AAGEF.', 'HIGJJK', 'HILLLK', '.IMMNN'] },
      { bast: 12, rader: ['BCDEEE', 'BCD.FF', 'AAD.GH', 'IJJ.GH', 'I..KLL', 'MMMK..'] },
      { bast: 12, rader: ['.BBCDD', 'E..CFF', 'EAA..G', 'EHIJJG', 'KHI.LM', 'KNN.LM'] },
      { bast: 12, rader: ['BB.CDD', 'EEFCGG', 'AAFC..', '.HIJJ.', 'KHILLM', 'K.NN.M'] }
    ],
    // Nivå 4: 16–18 drag
    [
      { bast: 16, rader: ['BCC.DE', 'BFFGDE', '.AAGD.', '.HH...', 'IJK.LL', 'IJKMMM'] },
      { bast: 17, rader: ['..BCDD', '..BC.E', 'FAA.GE', 'FHIIGJ', 'KHLLLJ', 'KHMMNN'] },
      { bast: 16, rader: ['BCDEEE', 'BCDFF.', 'AAD...', 'GHHIJ.', 'GKKIJL', 'MMM..L'] },
      { bast: 16, rader: ['BCCDE.', 'B.FDEG', 'AAF..G', 'HHII..', '.JKKLL', '.JMMNN'] },
      { bast: 16, rader: ['BB.CC.', 'DD.EFF', 'AAGE..', 'HIGEJJ', 'HIKLLM', 'NNK..M'] }
    ],
    // Nivå 5: 21–23 drag
    [
      { bast: 22, rader: ['BCC.DE', 'B.FFDE', 'G.AAD.', 'GHIJKK', '.HIJLL', '..MMM.'] },
      { bast: 21, rader: ['BCCDDD', 'BEE...', 'AAF...', 'GGF.HI', 'JJJKHI', '.LLKMM'] },
      { bast: 22, rader: ['.BCDEE', 'FBCD.G', 'FBAAHG', '.II.HJ', 'KLLL.J', 'KMMNN.'] },
      { bast: 22, rader: ['BCDDDE', 'BCFGGE', 'AAF...', '..FHII', 'JKKHL.', 'JMMML.'] },
      { bast: 21, rader: ['BBCCCD', 'EEF.GD', 'AAFHG.', 'IJJHKK', 'I.LLLM', '...NNM'] },
    ]
    // OVNING-SLUT
  ];

  // Läser en bana från text. Ger { fordon: [{ id, lang, vag, fast, pos }], bast }.
  // vag = true för vågrätt fordon. fast = raden (vågrätt) eller kolumnen (lodrätt). pos = kolumnen/raden längst till vänster/upptill.
  function franText(rader, bast) {
    if (rader.length !== N) throw new Error('Banan ska ha ' + N + ' rader');
    var celler = {};
    rader.forEach(function (rad, r) {
      if (rad.length !== N) throw new Error('Rad ' + (r + 1) + ' ska ha ' + N + ' tecken');
      for (var c = 0; c < N; c++) {
        var t = rad[c];
        if (t === '.') continue;
        (celler[t] = celler[t] || []).push([r, c]);
      }
    });
    var ids = Object.keys(celler).sort();
    if (ids[0] !== 'A') throw new Error('Röda bilen (A) saknas');
    var fordon = ids.map(function (id) {
      var cs = celler[id], lang = cs.length;
      if (lang < 2 || lang > 3) throw new Error(id + ' ska vara 2 eller 3 rutor');
      var vag = cs.every(function (x) { return x[0] === cs[0][0]; });
      var lod = cs.every(function (x) { return x[1] === cs[0][1]; });
      if (!vag && !lod) throw new Error(id + ' ligger inte i en rad');
      var pos = vag ? cs[0][1] : cs[0][0];
      cs.forEach(function (x, k) { if ((vag ? x[1] : x[0]) !== pos + k) throw new Error(id + ' har ett hål'); });
      return { id: id, lang: lang, vag: vag, fast: vag ? cs[0][0] : cs[0][1], pos: pos };
    });
    var a = fordon[0];
    if (!a.vag || a.lang !== 2 || a.fast !== UT_RAD) throw new Error('Röda bilen ska vara vågrät i rad ' + (UT_RAD + 1));
    return { fordon: fordon, bast: bast == null ? null : bast };
  }

  function tillText(fordon, lage) {
    var g = [];
    for (var r = 0; r < N; r++) g.push(new Array(N).fill('.'));
    fordon.forEach(function (f, i) {
      var p = lage ? lage[i] : f.pos;
      for (var k = 0; k < f.lang; k++) {
        if (f.vag) g[f.fast][p + k] = f.id; else g[p + k][f.fast] = f.id;
      }
    });
    return g.map(function (rad) { return rad.join(''); });
  }

  // Rutnät med fordonets nummer i varje upptagen ruta, -1 om tom. lage = lista med pos per fordon.
  function rutnat(fordon, lage) {
    var g = new Array(N * N).fill(-1);
    fordon.forEach(function (f, i) {
      for (var k = 0; k < f.lang; k++) {
        var r = f.vag ? f.fast : lage[i] + k, c = f.vag ? lage[i] + k : f.fast;
        g[r * N + c] = i;
      }
    });
    return g;
  }

  // Hur långt fordon i kan köra: { min, max } för pos.
  function spelrum(fordon, lage, i, g) {
    g = g || rutnat(fordon, lage);
    var f = fordon[i], p = lage[i], min = p, max = p;
    function upptagen(q) { var r = f.vag ? f.fast : q, c = f.vag ? q : f.fast; return g[r * N + c] !== -1; }
    while (min > 0 && !upptagen(min - 1)) min--;
    while (max + f.lang < N && !upptagen(max + f.lang)) max++;
    return { min: min, max: max };
  }

  function arUte(lage) { return lage[0] === UT_KOL; }

  // Alla grannlägen: varje fordon till varje ledig position. Ger [{ i, pos, lage }].
  function grannar(fordon, lage) {
    var g = rutnat(fordon, lage), ut = [];
    for (var i = 0; i < fordon.length; i++) {
      var sp = spelrum(fordon, lage, i, g);
      for (var p = sp.min; p <= sp.max; p++) {
        if (p === lage[i]) continue;
        var ny = lage.slice();
        ny[i] = p;
        ut.push({ i: i, pos: p, lage: ny });
      }
    }
    return ut;
  }

  function nyckel(lage) { return String.fromCharCode.apply(null, lage.map(function (p) { return 48 + p; })); }

  // Kortaste lösningen från lage (bredden först). Ger { drag, vag: [{ i, pos }] } eller null om den inte går att lösa.
  function los(fordon, lage, maxLagen) {
    lage = lage || fordon.map(function (f) { return f.pos; });
    if (arUte(lage)) return { drag: 0, vag: [] };
    var start = nyckel(lage), fran = {}, ko = [lage], k = 0;
    fran[start] = null;
    maxLagen = maxLagen || 500000;
    while (k < ko.length) {
      var l = ko[k++], lk = nyckel(l);
      var gr = grannar(fordon, l);
      for (var j = 0; j < gr.length; j++) {
        var nk = nyckel(gr[j].lage);
        if (nk in fran) continue;
        fran[nk] = { fore: lk, i: gr[j].i, pos: gr[j].pos };
        if (arUte(gr[j].lage)) {
          var vag = [], x = nk;
          while (fran[x]) { vag.unshift({ i: fran[x].i, pos: fran[x].pos }); x = fran[x].fore; }
          return { drag: vag.length, vag: vag };
        }
        ko.push(gr[j].lage);
        if (ko.length > maxLagen) return null;
      }
    }
    return null;
  }

  // Hela området av lägen som går att nå från lage, och för varje läge färsta drag till målet
  // (bredden först från alla mållägen samtidigt). Används av valj-banor.js. Ger { lagen: [lage], avstand: [n | -1] }.
  function omrade(fordon, lage) {
    var index = {}, lagen = [lage], k = 0, kanter = [];
    index[nyckel(lage)] = 0;
    while (k < lagen.length) {
      var gr = grannar(fordon, lagen[k]), egna = [];
      for (var j = 0; j < gr.length; j++) {
        var nk = nyckel(gr[j].lage);
        if (!(nk in index)) { index[nk] = lagen.length; lagen.push(gr[j].lage); }
        egna.push(index[nk]);
      }
      kanter.push(egna);
      k++;
    }
    var avstand = new Array(lagen.length).fill(-1), ko = [];
    lagen.forEach(function (l, i) { if (arUte(l)) { avstand[i] = 0; ko.push(i); } });
    for (var q = 0; q < ko.length; q++) {
      var a = ko[q];
      kanter[a].forEach(function (b) { if (avstand[b] === -1) { avstand[b] = avstand[a] + 1; ko.push(b); } });
    }
    return { lagen: lagen, avstand: avstand };
  }

  // Räknar drag som spelet gör: en ny bil som flyttas är ett nytt drag, samma bil igen direkt efter är samma drag.
  // forflyttningar = lista med fordonsnummer i den ordning de flyttades.
  function raknaDrag(forflyttningar) {
    var n = 0, sist = -1;
    forflyttningar.forEach(function (i) { if (i !== sist) n++; sist = i; });
    return n;
  }

  function veckansBanor() { return VECKANS.map(function (b) { return franText(b.rader, b.bast); }); }

  // En övningsrunda: en bana ur varje svårighetsnivå, vald med slump().
  function ovningsBanor(slump) {
    return OVNING.map(function (lista) {
      var b = lista[Math.floor(slump() * lista.length)];
      return franText(b.rader, b.bast);
    });
  }

  // Finalens omgång (The Final Countdown, 25 dec 2027, Play it again): en per nivå, tagen ur övningen och förvrängd.
  var FINAL = 'TSSpRg4H7t3NqFMYEoTNrlVmR4xwElloQFt4zQWhmebQ0GRSFB671T35VePnp5JBRGhH6NTbXUADg+UeBsSoFR2mdg3o7aqPu15dtUrAUoUHK0Gr2oomBFHalviSmrwcvGWGNybPGY0mc5kEXVwxWnJWHrxgIaBRq5LOWV1j24FRqho6be7DaPNa5V1co7GfYWeHvS9OWsgFzglutsZwLHQ8za8VJ6DIN+cg3c1JXFrZqOCNErrY/4Ztb13AhPUuHMcw2klZK/QbTHvLkgn3TXh2X6Z+cmOPxJCvzKQWaZTpfS2GnXfBy14nhBNbglI6IVg55XijJwdIXXZtWlayWNzLMqr+cmrzUIGGa3gz025ZkrgdBW+5LrxdNpYP5FAAz3HELLSuMoa03o6CabXlyDq8nWxtR7+Yx6Pzd2psFVeiPvCBjV5pONqui4O/1pQG3K9+qx+qCuHbPYJlYLEa3n8IGpCiVqXI+4hJkupB8oM7MV3J8if2CkzSog==';
  function finalBanor() { return Hemlig.las(FINAL).map(function (b) { return franText(b.rader, b.bast); }); }

  rot.Bilkon = {
    N: N, UT_RAD: UT_RAD, UT_KOL: UT_KOL, VECKANS: VECKANS, OVNING: OVNING,
    franText: franText, tillText: tillText, rutnat: rutnat, spelrum: spelrum, arUte: arUte, grannar: grannar,
    los: los, omrade: omrade, raknaDrag: raknaDrag, veckansBanor: veckansBanor, ovningsBanor: ovningsBanor, finalBanor: finalBanor
  };
})(typeof window !== 'undefined' ? window : globalThis);
