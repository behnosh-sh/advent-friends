// Broarna (Bridges): banor och lösare, utan något som ritar. Laddas av index.html och av testerna (node).
// En bana är N×N rutor med öar. Varje ö har ett tal 1–8. Öarna kopplas ihop med raka broar, vågrätt eller
// lodrätt, högst två mellan samma par öar. Broar får inte korsa varandra eller gå över en ö. Varje ö ska ha
// lika många broar som sitt tal, och alla öar ska hänga ihop.
// Banorna skapas från ett frö: samma frö ger alltid samma bana. En bana godkänns bara om den går att lösa
// helt med logik (då har den också exakt en lösning), och svårigheten mäts med vilka steg som behövs.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  // Nivåerna i lösaren, lättast först. Svårigheten är den svåraste nivån som behövdes.
  // 1 = räkna: talet och grannarna avgör (t.ex. en 4:a med två grannar har två broar till var och en),
  //     och en bro stänger av broarna som skulle korsa den.
  // 2 = hänga ihop: en bro som skulle stänga in en grupp öar för sig går inte, och en grupp som bara har en
  //     väg ut måste ha en bro där.
  // 3 = pröva ett steg: om ett antal broar mellan två öar leder till en motsägelse med nivå 1–2 går det inte.
  var NIVA_NAMN = ['', 'counting', 'connecting', 'trying'];

  // De tre banorna i veckans omgång, lättast först. oar = så många öar banan ska ha (ungefär),
  // min/max = tillåten svåraste nivå, minSteg = hur många steg på den nivån som krävs.
  var OMGANG = [
    { n: 7, oar: 11, min: 1, max: 1, minSteg: 1 },
    { n: 9, oar: 17, min: 2, max: 2, minSteg: 2 },
    { n: 10, oar: 22, min: 3, max: 3, minSteg: 1 }
  ];

  // Veckans tre banor, valda i förväg med valj-banor.js (samma för alla). En rad per rad i rutnätet:
  // '.' = vatten, 1–8 = en ö med det talet.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TQSpCl1atMvZs10WQtGH+AlqU/lwEDkELTETwQet/eTcvQ4mGBy3vViUNviBq5BXIwEvj729UUIP5Ix6aKTGBB+1FXLo8sactVgCqB/RHspGcU2gwIomWB6Q3aSejskQ3GfnRUy/FY8wH4MEOTRWVmxacdMJSaA3q5LOWToWv+U3pgQ2BIvPCow46V9LxtbhDgXrsVwdWJ0JgkYz4MhoM2g+wfNGbeuUN/FZ0aFJXFq02eyVEqXa4OAab07CiJpcHLBbv0dXJ5J9KxOg+wX1QRARNLwcEG+RyO/Kr9p5a5SaLi/TkTuOigQrnA5BgF5mbhJyuXS3UgdKPQAANzuiWtDRMreYGw3/Uo3uBBdZughVnLZ5BQjCR8dRKZoP+ThnpgnILrjMTOLXoo6CGOrnnTbwzTE3S6uY1NKM'
    // VECKANS-SLUT
  );

  // ---------- Banan ----------

  // Bygger banan från öarna: alla par öar som ser varandra (närmaste ö åt höger och nedåt) blir en möjlig
  // bro, och par av broar som skulle korsa varandra noteras.
  function bygg(n, oar) {
    var vid = {};
    oar.forEach(function (o, i) { vid[o.r * n + o.c] = i; });
    var kanter = [];
    oar.forEach(function (o, i) {
      var c, r;
      for (c = o.c + 1; c < n; c++) if (vid[o.r * n + c] !== undefined) { kanter.push({ a: i, b: vid[o.r * n + c], vag: false }); break; }
      for (r = o.r + 1; r < n; r++) if (vid[r * n + o.c] !== undefined) { kanter.push({ a: i, b: vid[r * n + o.c], vag: true }); break; }
    });
    // vag: true = lodrät. Rutorna som bron går över (utan öarna i ändarna).
    kanter.forEach(function (k) {
      var A = oar[k.a], B = oar[k.b];
      k.rutor = [];
      if (k.vag) for (var r = A.r + 1; r < B.r; r++) k.rutor.push(r * n + A.c);
      else for (var c = A.c + 1; c < B.c; c++) k.rutor.push(A.r * n + c);
    });
    var korsar = kanter.map(function () { return []; });
    kanter.forEach(function (k, i) {
      if (k.vag) return;
      var A = oar[k.a], B = oar[k.b];
      kanter.forEach(function (v, j) {
        if (!v.vag) return;
        var C = oar[v.a], D = oar[v.b];
        if (C.c > A.c && C.c < B.c && A.r > C.r && A.r < D.r) { korsar[i].push(j); korsar[j].push(i); }
      });
    });
    var avOar = oar.map(function () { return []; });
    kanter.forEach(function (k, i) { avOar[k.a].push(i); avOar[k.b].push(i); });
    return { n: n, oar: oar, kanter: kanter, korsar: korsar, avOar: avOar, vid: vid };
  }

  // ---------- Lösaren ----------
  // Läget är två listor per möjlig bro: lo = minst så många broar, hi = högst så många.

  function nyttLage(b) {
    return {
      lo: b.kanter.map(function () { return 0; }),
      hi: b.kanter.map(function (k) { return Math.min(2, b.oar[k.a].t, b.oar[k.b].t); })
    };
  }
  function kopia(l) { return { lo: l.lo.slice(), hi: l.hi.slice() }; }

  // Grupperna av öar som redan säkert hänger ihop (lo > 0). Ger grupp-nummer per ö.
  function grupper(b, lo) {
    var g = b.oar.map(function (_, i) { return i; });
    function hitta(x) { while (g[x] !== x) { g[x] = g[g[x]]; x = g[x]; } return x; }
    b.kanter.forEach(function (k, i) { if (lo[i] > 0) g[hitta(k.a)] = hitta(k.b); });
    return b.oar.map(function (_, i) { return hitta(i); });
  }

  // true om läget inte kan leda till en lösning.
  function motsagelse(b, l) {
    var i, j;
    for (i = 0; i < l.lo.length; i++) {
      if (l.lo[i] > l.hi[i]) return true;
      if (l.lo[i] > 0) for (j = 0; j < b.korsar[i].length; j++) if (l.lo[b.korsar[i][j]] > 0) return true;
    }
    var kvar = b.oar.map(function (o, oi) {
      var L = 0, H = 0;
      b.avOar[oi].forEach(function (e) { L += l.lo[e]; H += l.hi[e]; });
      return L > o.t || H < o.t ? -1 : o.t - L;
    });
    if (kvar.some(function (v) { return v < 0; })) return true;
    // En sluten grupp (alla öar i den är klara) som inte är alla öar.
    var g = grupper(b, l.lo), oppen = {}, storlek = {};
    g.forEach(function (x, oi) { storlek[x] = (storlek[x] || 0) + 1; if (kvar[oi] > 0) oppen[x] = true; });
    for (var x in storlek) if (!oppen[x] && storlek[x] < b.oar.length) return true;
    // Alla öar måste kunna hänga ihop med de broar som fortfarande går.
    var h = grupper(b, l.hi), forsta = h[0];
    return h.some(function (x) { return x !== forsta; });
  }

  function sattLo(l, e, v) { if (v > l.lo[e]) { l.lo[e] = v; return true; } return false; }
  function sattHi(l, e, v) { if (v < l.hi[e]) { l.hi[e] = v; return true; } return false; }

  // Nivå 1: räkna. Returnerar antal steg (öar/broar där något ändrades).
  function niva1(b, l) {
    var steg = 0;
    for (var e = 0; e < l.lo.length; e++) {
      if (l.lo[e] > 0) {
        var andrat = false;
        b.korsar[e].forEach(function (f) { if (sattHi(l, f, 0)) andrat = true; });
        if (andrat) steg++;
      }
    }
    b.oar.forEach(function (o, oi) {
      var L = 0, H = 0, egna = b.avOar[oi], andrat = false;
      egna.forEach(function (f) { L += l.lo[f]; H += l.hi[f]; });
      egna.forEach(function (f) {
        if (sattLo(l, f, o.t - (H - l.hi[f]))) andrat = true;
        if (sattHi(l, f, o.t - (L - l.lo[f]))) andrat = true;
      });
      if (andrat) steg++;
    });
    return steg;
  }

  // Nivå 2: hänga ihop.
  function niva2(b, l) {
    var steg = 0, N = b.oar.length;
    // En bro som skulle göra en grupp klar och sluten (men inte alla öar) går inte.
    for (var e = 0; e < l.lo.length; e++) {
      for (var v = l.hi[e]; v > l.lo[e]; v--) {
        var prov = kopia(l);
        prov.lo[e] = v;
        if (!slutenGrupp(b, prov, b.kanter[e].a, N)) break;
        l.hi[e] = v - 1;
        steg++;
      }
    }
    // En grupp (inte alla öar) med bara en väg ut måste ha en bro där.
    var g = grupper(b, l.lo), ut = {};
    b.kanter.forEach(function (k, i) {
      if (l.hi[i] === 0 || g[k.a] === g[k.b]) return;
      [g[k.a], g[k.b]].forEach(function (x) { (ut[x] = ut[x] || []).push(i); });
    });
    for (var x in ut) if (ut[x].length === 1 && sattLo(l, ut[x][0], 1)) steg++;
    return steg;
  }
  function slutenGrupp(b, l, start, N) {
    var g = grupper(b, l.lo), x = g[start], storlek = 0;
    for (var oi = 0; oi < N; oi++) {
      if (g[oi] !== x) continue;
      storlek++;
      var L = 0;
      b.avOar[oi].forEach(function (f) { L += l.lo[f]; });
      if (L < b.oar[oi].t) return false;
    }
    return storlek < N;
  }

  function niva12(b, l) {
    for (var varv = 0; varv < 200; varv++) {
      if (motsagelse(b, l)) return false;
      if (niva1(b, l)) continue;
      if (niva2(b, l)) continue;
      return true;
    }
    return true;
  }

  // Nivå 3: pröva lägsta och högsta antalet för varje bro och se om det leder till en motsägelse.
  function niva3(b, l) {
    for (var e = 0; e < l.lo.length; e++) {
      if (l.lo[e] === l.hi[e]) continue;
      var prov = kopia(l);
      prov.hi[e] = prov.lo[e];
      if (!niva12(b, prov)) { l.lo[e]++; return 1; }
      prov = kopia(l);
      prov.lo[e] = prov.hi[e];
      if (!niva12(b, prov)) { l.hi[e]--; return 1; }
    }
    return 0;
  }

  // Löser banan med logik. Ger { losning: [antal per bro] | null, niva: 0 om den inte gick, steg: [per nivå] }.
  function los(b) {
    var l = nyttLage(b), steg = [0, 0, 0, 0], niva = 0, s;
    for (var varv = 0; varv < 2000; varv++) {
      if (motsagelse(b, l)) return { losning: null, niva: 0, steg: steg };
      if (l.lo.every(function (v, i) { return v === l.hi[i]; })) break;
      if ((s = niva1(b, l))) { steg[1] += s; niva = Math.max(niva, 1); continue; }
      if ((s = niva2(b, l))) { steg[2] += s; niva = Math.max(niva, 2); continue; }
      if ((s = niva3(b, l))) { steg[3] += s; niva = Math.max(niva, 3); continue; }
      return { losning: null, niva: 0, steg: steg };
    }
    if (!arLost(b, l.lo)) return { losning: null, niva: 0, steg: steg };
    return { losning: l.lo, niva: niva || 1, steg: steg };
  }

  // ---------- Spelarens broar ----------

  // Antal broar per ö.
  function grad(b, varden) {
    var g = b.oar.map(function () { return 0; });
    b.kanter.forEach(function (k, i) { g[k.a] += varden[i]; g[k.b] += varden[i]; });
    return g;
  }
  // Broar som korsar en annan bro som finns. (Sidan låter inte det hända, men för säkerhets skull.)
  function korsning(b, varden, e) {
    return b.korsar[e].filter(function (f) { return varden[f] > 0; });
  }
  function arLost(b, varden) {
    var g = grad(b, varden);
    if (g.some(function (v, i) { return v !== b.oar[i].t; })) return false;
    for (var e = 0; e < varden.length; e++) if (varden[e] && korsning(b, varden, e).length) return false;
    var gr = grupper(b, varden);
    return gr.every(function (x) { return x === gr[0]; });
  }

  // ---------- Skapa banor ----------

  function slumpTal(slump, a, b) { return a + Math.floor(slump() * (b - a + 1)); }
  var RIKTN = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  // Slumpar öar och broar: börjar med en ö och låter nya öar växa ut med en bro från en befintlig.
  // Till sist läggs några extra broar mellan öar som ser varandra, så att det blir slingor.
  function slumpaOar(krav, slump) {
    var n = krav.n, typ = new Array(n * n).fill(0);   // 0 vatten, 1 ö, 2 bro
    var oar = [], broar = [];
    function lagg(r, c) { typ[r * n + c] = 1; oar.push({ r: r, c: c }); return oar.length - 1; }
    function inne(r, c) { return r >= 0 && c >= 0 && r < n && c < n; }
    function nara(r, c) {
      for (var d = 0; d < 4; d++) { var rr = r + RIKTN[d][0], cc = c + RIKTN[d][1]; if (inne(rr, cc) && typ[rr * n + cc] === 1) return true; }
      return false;
    }
    lagg(slumpTal(slump, 0, n - 1), slumpTal(slump, 0, n - 1));
    for (var forsok = 0; forsok < 4000 && oar.length < krav.oar; forsok++) {
      var fran = Math.floor(slump() * oar.length), o = oar[fran], d = RIKTN[Math.floor(slump() * 4)];
      var lang = slumpTal(slump, 2, Math.max(2, Math.min(n - 1, 5))), ok = true, celler = [];
      for (var s = 1; s < lang && ok; s++) {
        var r = o.r + d[0] * s, c = o.c + d[1] * s;
        if (!inne(r, c) || typ[r * n + c] !== 0) ok = false; else celler.push(r * n + c);
      }
      var nr = o.r + d[0] * lang, nc = o.c + d[1] * lang;
      if (!ok || !inne(nr, nc) || typ[nr * n + nc] !== 0 || nara(nr, nc)) continue;
      celler.forEach(function (x) { typ[x] = 2; });
      var ny = lagg(nr, nc);
      broar.push({ a: fran, b: ny, antal: slump() < 0.45 ? 2 : 1, rutor: celler });
    }
    // Extra broar mellan öar som ser varandra över fritt vatten.
    var b = bygg(n, oar.map(function (o) { return { r: o.r, c: o.c, t: 1 }; }));
    b.kanter.forEach(function (k) {
      var finns = broar.some(function (x) { return (x.a === k.a && x.b === k.b) || (x.a === k.b && x.b === k.a); });
      if (finns || !k.rutor.length || slump() > 0.35) return;
      if (k.rutor.some(function (x) { return typ[x] !== 0; })) return;
      k.rutor.forEach(function (x) { typ[x] = 2; });
      broar.push({ a: k.a, b: k.b, antal: slump() < 0.4 ? 2 : 1, rutor: k.rutor });
    });
    oar.forEach(function (o) { o.t = 0; });
    broar.forEach(function (x) { oar[x.a].t += x.antal; oar[x.b].t += x.antal; });
    // Sortera i läsordning så att samma bana alltid får samma nummer på öarna.
    oar.sort(function (p, q) { return p.r - q.r || p.c - q.c; });
    return oar;
  }

  // Öarna ska nå alla fyra kanterna, så att banan använder hela rutnätet.
  function fyller(n, oar) {
    var r = oar.map(function (o) { return o.r; }), c = oar.map(function (o) { return o.c; });
    return Math.min.apply(null, r) === 0 && Math.max.apply(null, r) === n - 1 && Math.min.apply(null, c) === 0 && Math.max.apply(null, c) === n - 1;
  }

  // Räknar lösningarna (upp till max) genom att gissa och räkna vidare. Bara för tester och kontroll:
  // en bana som lösaren klarar med logik ska alltid ha exakt 1.
  function antalLosningar(b, max) {
    var antal = 0;
    function prova(l) {
      for (var v = 0; v < 200; v++) { if (motsagelse(b, l)) return; if (!niva1(b, l)) break; }
      var e = -1;
      for (var i = 0; i < l.lo.length; i++) if (l.lo[i] !== l.hi[i]) { e = i; break; }
      if (e < 0) { if (arLost(b, l.lo)) antal++; return; }
      for (var x = l.lo[e]; x <= l.hi[e] && antal < max; x++) { var k = kopia(l); k.lo[e] = k.hi[e] = x; prova(k); }
    }
    prova(nyttLage(b));
    return antal;
  }

  // En bana som klarar kraven, eller den som kom närmast efter maxForsok försök.
  function skapaBana(krav, slump, maxForsok) {
    var basta = null;
    for (var forsok = 0; forsok < maxForsok; forsok++) {
      var oar = slumpaOar(krav, slump);
      if (oar.length < krav.oar - 1 || !fyller(krav.n, oar)) continue;
      var b = bygg(krav.n, oar), r = los(b);
      if (!r.niva) continue;
      b.losning = r.losning; b.niva = r.niva; b.steg = r.steg; b.forsok = forsok + 1;
      if (r.niva >= krav.min && r.niva <= krav.max && r.steg[r.niva] >= krav.minSteg) return b;
      if (!basta || Math.abs(r.niva - krav.max) < Math.abs(basta.niva - krav.max)) basta = b;
    }
    return basta;
  }

  function skapaOmgang(slump, maxForsok) {
    return OMGANG.map(function (krav) { return skapaBana(krav, slump, maxForsok); });
  }

  // Bana <-> text, t.ex. ['2.3', '...', '1.2'].
  function tillText(b) {
    var rader = [];
    for (var r = 0; r < b.n; r++) {
      var rad = '';
      for (var c = 0; c < b.n; c++) { var i = b.vid[r * b.n + c]; rad += i === undefined ? '.' : String(b.oar[i].t); }
      rader.push(rad);
    }
    return rader;
  }
  function franText(rader) {
    var n = rader.length, oar = [];
    rader.forEach(function (rad, r) { for (var c = 0; c < n; c++) if (rad[c] !== '.') oar.push({ r: r, c: c, t: +rad[c] }); });
    var b = bygg(n, oar), res = los(b);
    b.losning = res.losning; b.niva = res.niva; b.steg = res.steg;
    return b;
  }
  function veckansBanor() { return VECKANS.map(franText); }

  rot.Broarna = {
    OMGANG: OMGANG, NIVA_NAMN: NIVA_NAMN,
    bygg: bygg, los: los, antalLosningar: antalLosningar, grad: grad, korsning: korsning, arLost: arLost,
    slumpaOar: slumpaOar, skapaBana: skapaBana, skapaOmgang: skapaOmgang,
    tillText: tillText, franText: franText, veckansBanor: veckansBanor
  };
})(typeof window !== 'undefined' ? window : globalThis);
