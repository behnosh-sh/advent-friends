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
    'TSSpRg4H7t3NqVMYEoTNrlVmR4xwfllpR1oTzQWh8ea912VRFB671Dv5XOPpp5JBSmZH69TYXUAD5OseBsTKFR2mFQmLjqqPu15dtUrAUoUHK0Gr2oomBFHalviSmrwcvAiBMSTMGY0mc/RuXl88WnJWcb5mJslRq5LOWTpt24BSqho6auukbpE45V1cxrWfYmfnvS9OWsgFzglutsZwLHQ8za8VJ6DIN+cg3c0kMTDfxeCNErrY/YZtb13AhPUudMZbs0lZK5J9TXrHnAn3TXh2XqYccmOPxJCvzKR1C5TpfS2GnXfBy14nhBNUglI6IVg55XijJwckXHBqXFCyWNynX8L9cGjzUIGBa39Z3G9ZkrgRYG3eIb1dNpZrhlYGqhTELLSsMOK0vY6CabXlyDq8nWxtR7+YxKPzd2psFVeiPvCB4V9vP9uui4O/0pEG2a0Vqx+qCuHbUIJlYLEa3hkIfZDGVqXI+I5P9+9G8oM7ND3Jlyb2CkzSog=='
    // VECKANS-SLUT
  );

  // Övningsbanor: en lista per svårighetsnivå. En övningsrunda tar en bana ur varje lista.
  var OVNING = [
    // OVNING-START
    // Nivå 1: 3–5 drag
    [
      { bast: 3, rader: ['BBBCDE', 'FGGCDE', 'F.AA.E', 'FHH.II', 'JJJKK.', 'LL.MM.'] },
      { bast: 4, rader: ['BC.DD.', 'BCEFF.', 'AAEG.H', 'II.GJH', 'KK..JL', 'MM.NNL'] },
      { bast: 3, rader: ['...BBB', 'C..DEE', 'CAAD..', 'CFFGGH', 'IJKK.H', 'IJLLMM'] },
      { bast: 4, rader: ['BB..CC', 'DEEE..', 'D.AAFG', 'HII.FG', 'HJKLMM', '.JKLNN'] },
      { bast: 4, rader: ['.BBC..', 'DDDC..', 'EFAAGH', 'EFI.GH', '.FI.GJ', 'KK.LLJ'] },
      { bast: 5, rader: ['BB.CCD', '.EEFGD', 'HAAFG.', 'HIIFJJ', 'KKK...', 'LLMM..'] }
    ],
    // Nivå 2: 7–9 drag
    [
      { bast: 7, rader: ['BCCC..', 'BDDEF.', 'BAAEFG', 'HH.IIG', 'JJJKKG', '.LLMM.'] },
      { bast: 8, rader: ['..BCDD', '.EBCFF', 'GE.AAH', 'GII.JH', '..KKJL', 'MMNN.L'] },
      { bast: 8, rader: ['B.CCC.', 'B..DEE', 'BAAD.F', 'GGHH.F', 'IJ..KK', 'IJLLMM'] },
      { bast: 8, rader: ['BCCDD.', 'B.EEE.', '.AAFGH', 'IIJFGH', 'KLJ.MM', 'KL.NN.'] },
      { bast: 8, rader: ['...BBC', '.DDD.C', 'AAE.FG', 'HIEJFG', 'HI.JF.', '.IKKLL'] },
      { bast: 8, rader: ['.BBCC.', 'DD.EFG', 'HAAEFG', 'HIIEJJ', '.KKK..', 'LLMM..'] }
    ],
    // Nivå 3: 11–13 drag
    [
      { bast: 11, rader: ['BBB..C', '.DDEFC', 'AA.EFC', 'G.HHII', 'GJJJKK', 'GLL.MM'] },
      { bast: 12, rader: ['..BCDD', '.EBCFG', '.EAAFG', 'HE.IJJ', 'H.KILL', 'MMK.NN'] },
      { bast: 12, rader: ['..BB.C', 'DE.FFC', 'DEAAGH', '.II.GH', '..JKLL', 'MMJKNN'] },
      { bast: 12, rader: ['BCC.DD', 'B..EEE', 'AAFGH.', 'IIFGH.', 'JKLL.M', 'JK.NNM'] },
      { bast: 12, rader: ['...BCC', 'DDDB.E', '.FAAGE', 'HFI.GJ', 'HFI.GJ', '.KK.LL'] },
      { bast: 12, rader: ['.BBCDD', 'EFFCG.', 'EAACG.', '..HHII', '..JJJK', 'LL.MMK'] }
    ],
    // Nivå 4: 16–18 drag
    [
      { bast: 17, rader: ['.BCDEE', 'FBCDG.', 'FBAAGH', 'IIJ..H', '..JKLL', 'MM.KNN'] },
      { bast: 18, rader: ['BBC..D', 'EEC.FD', 'AA..FG', '.H.IIG', 'JH.KLL', 'JMMKNN'] },
      { bast: 17, rader: ['...BCC', 'DDDB.E', '.FGAAE', 'HFG.I.', 'HF..IJ', 'KKLLIJ'] },
      { bast: 17, rader: ['.BBCC.', 'DD.E..', 'FAAE..', 'FGGEHH', '.IIIJK', 'LLMMJK'] },
      { bast: 18, rader: ['BC.DD.', 'BCEF.G', 'AAEF.G', 'HHE.I.', 'JKK.IL', 'JMMNNL'] },
      { bast: 16, rader: ['BBC...', '..CDDE', 'FAAG.E', 'FHHGI.', 'JJKKIL', 'MMMNNL'] }
    ],
    // Nivå 5: 21–23 drag
    [
      { bast: 21, rader: ['.BCDEE', 'FBCD..', 'FBAAGH', 'IIJKGH', '..JKLL', '.MMNN.'] },
      { bast: 22, rader: ['BCCD..', 'BEFDGG', '.EFAAH', 'II..JH', '.KK.JL', '.MMNNL'] },
      { bast: 22, rader: ['BCCDEE', 'B..DFF', 'AA.DGH', 'IIJJGH', '..KKK.', '.LL.MM'] },
      { bast: 22, rader: ['B..CCD', 'B...ED', 'F.AAEG', 'FHIJJG', '.HIKLL', 'MMIKNN'] },
      { bast: 22, rader: ['.BBC..', '..DCEE', 'F.DAAG', 'F.HHIG', 'JJKKIL', 'MMMNNL'] },
      { bast: 22, rader: ['BCCD..', 'BE.DFF', 'GEAA.H', 'GIIIJH', '..KKJL', 'MMNN.L'] }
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

  rot.Bilkon = {
    N: N, UT_RAD: UT_RAD, UT_KOL: UT_KOL, VECKANS: VECKANS, OVNING: OVNING,
    franText: franText, tillText: tillText, rutnat: rutnat, spelrum: spelrum, arUte: arUte, grannar: grannar,
    los: los, omrade: omrade, raknaDrag: raknaDrag, veckansBanor: veckansBanor, ovningsBanor: ovningsBanor
  };
})(typeof window !== 'undefined' ? window : globalThis);
