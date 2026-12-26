// The Plumber (Rörmokaren): logiken utan sidan, så att den kan testas i node.
// Rutnätet är n×n. Varje ruta har en rörbit med öppningar som en mask: N=1, Ö=2, S=4, V=8.
// Kranen sitter på vänster kant vid rad `kran`, avloppet på höger kant vid rad `avlopp`.
// Banan är klar när vattnet från kranen går genom hela rör (öppningarna möts) ut i avloppet.
(function (g) {
  var N = 1, O = 2, S = 4, V = 8;
  var RIKT = [N, O, S, V];               // index 0–3 = upp, höger, ner, vänster
  var DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1];
  var MOT = [2, 3, 0, 1];
  // Grundformen för varje typ (vriden 0 steg). Tom = ingen bit.
  var TYPER = { tom: 0, rak: N | S, bage: N | O, t: N | O | S, kors: N | O | S | V };
  var STORLEK = [5, 6, 7];                // tre banor som växer
  var LASTA = [0, 2, 2];                  // låsta bitar per bana (godkänt: ett par på 6×6 och 7×7)
  var LANGD = { 5: [9, 14], 6: [12, 20], 7: [15, 26] };   // vägens längd i rutor, min–max

  // Vrider en mask ett kvarts varv medurs, k gånger.
  function vrid(m, k) {
    k = ((k % 4) + 4) % 4;
    for (var i = 0; i < k; i++) m = ((m << 1) | (m >> 3)) & 15;
    return m;
  }
  function mask(ruta) { return vrid(TYPER[ruta.typ], ruta.rot); }

  // Rutorna som vattnet når från kranen. Ger { fylld: [bool per ruta], klar: bool }.
  function flode(bana) {
    var n = bana.n, fylld = new Array(n * n).fill(false), ko = [];
    var forsta = bana.kran * n;
    if (mask(bana.rutor[forsta]) & V) { fylld[forsta] = true; ko.push(forsta); }
    while (ko.length) {
      var i = ko.shift(), r = Math.floor(i / n), c = i % n, m = mask(bana.rutor[i]);
      for (var d = 0; d < 4; d++) {
        if (!(m & RIKT[d])) continue;
        var rr = r + DR[d], cc = c + DC[d];
        if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
        var j = rr * n + cc;
        if (fylld[j] || !(mask(bana.rutor[j]) & RIKT[MOT[d]])) continue;
        fylld[j] = true; ko.push(j);
      }
    }
    var sista = bana.avlopp * n + n - 1;
    return { fylld: fylld, klar: fylld[sista] && !!(mask(bana.rutor[sista]) & O) };
  }
  function arKlar(bana) { return flode(bana).klar; }

  // Formen (typ och vridning) som har just öppningarna i masken m, för två öppningar.
  function formFor(m) {
    for (var typ in TYPER) for (var k = 0; k < 4; k++) if (vrid(TYPER[typ], k) === m && (typ === 'rak' || typ === 'bage')) return { typ: typ, rot: k };
    return null;
  }
  // Vridningar av en typ som innehåller alla öppningar i m.
  function rotationerMed(typ, m) {
    var ut = [];
    for (var k = 0; k < 4; k++) if ((vrid(TYPER[typ], k) & m) === m) ut.push(k);
    return ut;
  }

  // En slingrande väg utan korsningar från (kran, 0) till (avlopp, n−1) med längd inom [min, max].
  // Djupet först med slumpad ordning och en gräns för antal försök, sedan nytt försök.
  function hittaVag(n, slump) {
    var lng = LANGD[n];
    for (var forsok = 0; forsok < 400; forsok++) {
      var kran = Math.floor(slump() * n), avlopp = Math.floor(slump() * n);
      var besokt = new Array(n * n).fill(false), vag = [], budget = 4000;
      var hittad = (function gå(r, c) {
        if (--budget < 0) return false;
        var i = r * n + c;
        besokt[i] = true; vag.push(i);
        if (r === avlopp && c === n - 1) {
          if (vag.length >= lng[0]) return true;
        } else if (vag.length < lng[1]) {
          var ordn = [0, 1, 2, 3];
          for (var k = 3; k > 0; k--) { var j = Math.floor(slump() * (k + 1)), t = ordn[k]; ordn[k] = ordn[j]; ordn[j] = t; }
          for (var x = 0; x < 4; x++) {
            var d = ordn[x], rr = r + DR[d], cc = c + DC[d];
            if (rr < 0 || rr >= n || cc < 0 || cc >= n || besokt[rr * n + cc]) continue;
            // Avloppsrutan får bara nås sist (inte passeras).
            if (gå(rr, cc)) return true;
          }
        }
        besokt[i] = false; vag.pop();
        return false;
      })(kran, 0);
      if (hittad) return { kran: kran, avlopp: avlopp, vag: vag };
    }
    return null;
  }

  // Bygger en bana av storlek n. Vägen ger rätt bitar, resten fylls med lockbitar.
  // Allt vrids slumpvis. losning[i] = en vridning som klarar banan (null för rutor utanför vägen).
  function byggBana(n, antalLasta, slump) {
    var v = hittaVag(n, slump);
    var rutor = [], losning = new Array(n * n).fill(null), pa = {};
    v.vag.forEach(function (i, k) { pa[i] = k; });
    function riktning(a, b) {
      var dr = Math.floor(b / n) - Math.floor(a / n), dc = (b % n) - (a % n);
      return dr === -1 ? 0 : dc === 1 ? 1 : dr === 1 ? 2 : 3;
    }
    for (var i = 0; i < n * n; i++) {
      if (pa[i] === undefined) {
        var x = slump(), typ = x < 0.10 ? 'tom' : x < 0.40 ? 'rak' : x < 0.76 ? 'bage' : x < 0.95 ? 't' : 'kors';
        rutor.push({ typ: typ, rot: 0, last: false });
        continue;
      }
      var k = pa[i];
      var in_ = k === 0 ? 3 : riktning(i, v.vag[k - 1]);
      var ut = k === v.vag.length - 1 ? 1 : riktning(i, v.vag[k + 1]);
      var m = RIKT[in_] | RIKT[ut], f = formFor(m);
      // Ibland ett T-rör i stället, med ett extra (läckande) ben. Det räcker att vattnet når fram.
      var typ2 = slump() < 0.2 ? 't' : f.typ;
      var rots = rotationerMed(typ2, m);
      rutor.push({ typ: typ2, rot: 0, last: false });
      losning[i] = rots[Math.floor(slump() * rots.length)];
    }
    // Låsta bitar: på vägen, inte först eller sist, med avstånd mellan sig.
    var lasta = [];
    if (antalLasta) {
      var kand = v.vag.slice(2, -2).filter(function (i) { return rutor[i].typ !== 'kors'; });
      var steg = Math.floor(kand.length / (antalLasta + 1));
      for (var a = 1; a <= antalLasta; a++) lasta.push(kand[a * steg - 1 + Math.floor(slump() * 2)]);
    }
    for (var j = 0; j < n * n; j++) {
      if (lasta.indexOf(j) !== -1) { rutor[j].rot = losning[j]; rutor[j].last = true; }
      else rutor[j].rot = Math.floor(slump() * 4);
    }
    var bana = { n: n, kran: v.kran, avlopp: v.avlopp, rutor: rutor, vag: v.vag, losning: losning };
    // Får inte vara klar från början: vrid den första vägbiten som inte är låst tills banan inte går.
    var vaktare = 0;
    while (arKlar(bana) && vaktare++ < 50) {
      var fri = v.vag.filter(function (i) { return !rutor[i].last && rutor[i].typ !== 'kors'; });
      rutor[fri[vaktare % fri.length]].rot += 1;
    }
    return bana;
  }

  function banor(slump) { return STORLEK.map(function (n, k) { return byggBana(n, LASTA[k], slump); }); }

  // Ställer vägens bitar i lösningen (för "Show the solution" och tester).
  function losning(bana) {
    var kopia = JSON.parse(JSON.stringify(bana));
    kopia.rutor.forEach(function (r, i) { if (kopia.losning[i] !== null) r.rot = kopia.losning[i]; });
    return kopia;
  }
  // Färsta tryck från bitarnas startläge till lösningen (bara vägens bitar).
  function trycktillLosning(bana, i) {
    var r = bana.rutor[i], mal = bana.losning[i];
    if (mal === null || r.last) return 0;
    // Samma mask kan finnas i flera vridningar (rakt rör har två). Ta den närmaste medurs.
    var bast = 4;
    for (var k = 0; k < 4; k++) if (vrid(TYPER[r.typ], r.rot + k) === vrid(TYPER[r.typ], mal)) { bast = k; break; }
    return bast;
  }

  g.Rormokaren = {
    N: N, O: O, S: S, V: V, TYPER: TYPER, STORLEK: STORLEK, LASTA: LASTA, LANGD: LANGD,
    vrid: vrid, mask: mask, flode: flode, arKlar: arKlar, byggBana: byggBana, banor: banor,
    losning: losning, trycktillLosning: trycktillLosning
  };
})(typeof window !== 'undefined' ? window : globalThis);
