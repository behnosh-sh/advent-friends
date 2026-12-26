// Laser Beam (Laserstrålen): logiken utan sidan, så att den kan testas i node.
// Rutnätet är n×n. En laser sitter på kanten och skjuter in en stråle. Speglar står snett (/ eller \) och vänds
// med ett tryck. Väggar stoppar strålen. En stråldelare (fast) släpper igenom strålen och speglar den samtidigt.
// En bana är klar när strålen går genom alla mål.
// Banan som text: [laser, rad, rad, …]. Laser = kant + nummer, t.ex. 'W3' (vänster kant, rad 3, skjuter åt höger).
// Rutor: '.' tom, '#' vägg, 'o' mål, 'a' spegel /, 'b' spegel \, 'A' stråldelare /, 'B' stråldelare \.
// Speglarnas läge: 0 = /, 1 = \.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1];      // 0 upp, 1 höger, 2 ner, 3 vänster
  var STUDS = [[1, 0, 3, 2], [3, 2, 1, 0]];          // ny riktning efter / och \ för varje riktning in
  var SIDA = { N: 2, E: 3, S: 0, W: 1 };             // lasern på kanten skjuter åt det här hållet

  // Fem banor som blir svårare (godkänd plan). anvanda = minst så många speglar som strålen måste gå via.
  var OMGANG = [
    { n: 5, mal: 2, speglar: 4, vaggar: 0, delare: 0, anvanda: 3 },
    { n: 6, mal: 3, speglar: 6, vaggar: 0, delare: 0, anvanda: 4 },
    { n: 6, mal: 3, speglar: 7, vaggar: 3, delare: 0, anvanda: 5 },
    { n: 7, mal: 4, speglar: 9, vaggar: 3, delare: 1, anvanda: 5 },
    { n: 8, mal: 5, speglar: 11, vaggar: 4, delare: 1, anvanda: 7 }
  ];

  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TQSpc11Wtt3Zs1EUTseF6QlqH/kzHjcILTFfgEuh8+rQvQ45GBC1sVSWe+OBp+NPVg1Il72/XUIPq4x6ZKrIFVPmFW7o7cbtuy1Ptx/MHsZYfQK/g4gqWBKS0aTfwYgQ0GnpVkykFY8qH5V3N0NWNmpWc98ESaA3p5DOWzZGv6Q3plQ6CoXDRZE46RNcxNqwTUbn/VwRWpEJw0Yz7MpoMWQzwf5abeuYSPEg3cFSUFi4hOzOUdbYleAEYx3CiJpBHK9XsUkXJ5J9KxOg9wf5TBFfVOocEGOPxPmLr8d1KJiWLCPT3XeOlgQrnA5BgF5mbl0+uXjEUH5EUQAMNTfyWpHGMuWUGQ39Xo3uCRdZuggUnLZ5BQjeR9pRNJoD5jgqqhSJLvfMUO7VsY6OGubn8ne/3jM7S6aEl+3/KyUqXAejKoXMwn4FVbzHi4GzvrAhscUVq27V'
    // VECKANS-SLUT
  );

  // Var strålen börjar: rutan den går in i och riktningen.
  function forstaSteg(n, laser) {
    var d = SIDA[laser.sida], k = laser.k;
    if (laser.sida === 'W') return { r: k, c: 0, d: d };
    if (laser.sida === 'E') return { r: k, c: n - 1, d: d };
    if (laser.sida === 'N') return { r: 0, c: k, d: d };
    return { r: n - 1, c: k, d: d };
  }

  // Följer strålen med speglarna i läge `lage` (ett tal per spegel).
  // Ger { mal: bitmask över banans mål som träffas, rorda: bitmask över speglar som strålen träffar,
  //       steg: [[ruta, riktning in, [riktningar ut]]] för att rita, klar: alla mål träffade }.
  function stral(b, lage, medSteg) {
    var n = b.n, sett = new Uint8Array(n * n), ko = [forstaSteg(n, b.laser)], mal = 0, rorda = 0, steg = medSteg ? [] : null;
    while (ko.length) {
      var x = ko.pop(), r = x.r, c = x.c, d = x.d;
      while (r >= 0 && r < n && c >= 0 && c < n) {
        var i = r * n + c, t = b.typ[i];
        if (t === '#') { if (steg) steg.push([i, d, null]); break; }
        if (sett[i] & (1 << d)) break;
        sett[i] |= 1 << d;
        var ut;
        if (t === 'm') { var j = b.spegelNr[i]; rorda |= 1 << j; ut = [STUDS[lage[j]][d]]; }
        else if (t === 'A' || t === 'B') ut = [d, STUDS[t === 'A' ? 0 : 1][d]];
        else { if (t === 'o') mal |= 1 << b.malNr[i]; ut = [d]; }
        if (steg) steg.push([i, d, ut]);
        for (var u = 1; u < ut.length; u++) ko.push({ r: r + DR[ut[u]], c: c + DC[ut[u]], d: ut[u] });
        d = ut[0]; r += DR[d]; c += DC[d];
      }
    }
    return { mal: mal, rorda: rorda, steg: steg, klar: mal === (1 << b.mal.length) - 1 };
  }

  // Bygger banan ur rutor (typ per ruta, 'a'/'b' för speglar) och laser.
  function bygg(n, laser, rutor) {
    var b = { n: n, laser: laser, typ: [], speglar: [], start: [], spegelNr: {}, mal: [], malNr: {} };
    rutor.forEach(function (t, i) {
      if (t === 'a' || t === 'b') { b.spegelNr[i] = b.speglar.length; b.speglar.push(i); b.start.push(t === 'a' ? 0 : 1); b.typ.push('m'); }
      else { if (t === 'o') { b.malNr[i] = b.mal.length; b.mal.push(i); } b.typ.push(t); }
    });
    return b;
  }

  // Alla lägen som klarar banan, grupperade efter vägen (speglarna strålen träffar och hur de står).
  // Ger [{ rorda, lage }] med ett läge per väg.
  function vagar(b) {
    var m = b.speglar.length, lage = new Array(m), ut = {}, lista = [];
    for (var k = 0; k < 1 << m; k++) {
      for (var j = 0; j < m; j++) lage[j] = (k >> j) & 1;
      var s = stral(b, lage);
      if (!s.klar) continue;
      var nyckel = s.rorda + ':' + (k & s.rorda);
      if (!ut[nyckel]) { ut[nyckel] = true; lista.push({ rorda: s.rorda, lage: lage.slice() }); }
    }
    return lista;
  }

  // Lösningen räknat från startläget: speglar som strålen inte behöver står kvar som de stod.
  function losningFran(b, vag) {
    return b.start.map(function (v, j) { return vag.rorda & (1 << j) ? vag.lage[j] : v; });
  }

  // ---------- Banbygget ----------
  function heltal(slump, max) { return Math.floor(slump() * max); }
  function antalBitar(x) { var k = 0; while (x) { k += x & 1; x >>>= 1; } return k; }

  // Ett försök att bygga en bana enligt krav. Ger banan eller null.
  function forsok(krav, slump) {
    var n = krav.n, N = n * n, rutor = new Array(N).fill('.');
    var sidor = ['N', 'E', 'S', 'W'], laser = { sida: sidor[heltal(slump, 4)], k: heltal(slump, n) };
    var forsta = forstaSteg(n, laser), forstaRuta = forsta.r * n + forsta.c;
    function ledig() {
      for (var t = 0; t < 50; t++) { var i = heltal(slump, N); if (rutor[i] === '.' && i !== forstaRuta) return i; }
      return -1;
    }
    for (var w = 0; w < krav.vaggar; w++) { var i = ledig(); if (i < 0) return null; rutor[i] = '#'; }
    for (var d = 0; d < krav.delare; d++) {
      // Stråldelaren inte på kanten, så att båda strålarna har plats.
      var i2 = -1;
      for (var t = 0; t < 50 && i2 < 0; t++) { var x = ledig(); if (x >= 0 && x % n > 0 && x % n < n - 1 && x >= n && x < N - n) i2 = x; }
      if (i2 < 0) return null;
      rutor[i2] = slump() < 0.5 ? 'A' : 'B';
    }
    for (var s = 0; s < krav.speglar; s++) { var i3 = ledig(); if (i3 < 0) return null; rutor[i3] = 'a'; }
    var b = bygg(n, laser, rutor), m = b.speglar.length, M = 1 << m;

    // En slumpad rätt ställning. Strålen måste gå via tillräckligt många speglar och genom stråldelaren.
    var ratt = b.start.map(function () { return heltal(slump, 2); });
    var s0 = stral(b, ratt, true);
    if (antalBitar(s0.rorda) < krav.anvanda) return null;
    var traffade = {};
    s0.steg.forEach(function (x) { if (x[2]) traffade[x[0]] = true; });
    for (var dd = 0; dd < N; dd++) if ((rutor[dd] === 'A' || rutor[dd] === 'B') && !traffade[dd]) return null;
    // Strålen ska täcka det mesta av planen, inte bara ett hörn.
    var rr = [], cc = [];
    Object.keys(traffade).forEach(function (i) { rr.push(Math.floor(i / n)); cc.push(i % n); });
    if (Math.max.apply(null, rr) - Math.min.apply(null, rr) < n - 2 || Math.max.apply(null, cc) - Math.min.apply(null, cc) < n - 2) return null;
    var kandidater = Object.keys(traffade).map(Number).filter(function (i) { return rutor[i] === '.' && i !== forstaRuta; });
    if (kandidater.length < krav.mal) return null;

    // Vilka lägen träffar varje kandidatruta. Målen väljs ett i taget: den ruta som färst andra lägen träffar.
    var traff = kandidater.map(function () { return new Uint8Array(M); }), lage = new Array(m), kvar = new Uint8Array(M).fill(1);
    var rordaFor = new Uint32Array(M);
    for (var k = 0; k < M; k++) {
      for (var j = 0; j < m; j++) lage[j] = (k >> j) & 1;
      var st = stral(b, lage, true), har = {};
      rordaFor[k] = st.rorda;
      st.steg.forEach(function (x) { if (x[2]) har[x[0]] = true; });
      kandidater.forEach(function (c, ci) { if (har[c]) traff[ci][k] = 1; });
    }
    var valda = [];
    for (var v = 0; v < krav.mal; v++) {
      var bast = -1, bastAntal = Infinity;
      kandidater.forEach(function (c, ci) {
        if (valda.indexOf(c) !== -1) return;
        // Inte bredvid ett mål som redan är valt.
        if (valda.some(function (x) { return Math.abs(x % n - c % n) + Math.abs(Math.floor(x / n) - Math.floor(c / n)) < 2; })) return;
        var a = 0;
        for (var k2 = 0; k2 < M; k2++) if (kvar[k2] && traff[ci][k2]) a++;
        a += slump() * 0.5;
        if (a < bastAntal) { bastAntal = a; bast = ci; }
      });
      if (bast < 0) return null;
      valda.push(kandidater[bast]);
      for (var k3 = 0; k3 < M; k3++) if (!traff[bast][k3]) kvar[k3] = 0;
    }
    // Exakt en väg som klarar alla mål.
    var nycklar = {};
    for (var k4 = 0; k4 < M; k4++) if (kvar[k4]) nycklar[rordaFor[k4] + ':' + (k4 & rordaFor[k4])] = true;
    if (Object.keys(nycklar).length !== 1) return null;
    valda.forEach(function (i) { rutor[i] = 'o'; });

    // Startläget: slumpat, inte klart, och minst hälften av speglarna på vägen står fel.
    var rattMask = s0.rorda, rattLage = 0;
    for (var j2 = 0; j2 < m; j2++) if (ratt[j2]) rattLage |= 1 << j2;
    var startK = -1;
    for (var t2 = 0; t2 < 40 && startK < 0; t2++) {
      var k5 = heltal(slump, M);
      if (kvar[k5]) continue;
      if (antalBitar((k5 ^ rattLage) & rattMask) * 2 < antalBitar(rattMask)) continue;
      startK = k5;
    }
    if (startK < 0) return null;
    for (var j3 = 0; j3 < m; j3++) rutor[b.speglar[j3]] = (startK >> j3) & 1 ? 'b' : 'a';
    return tillText({ n: n, laser: laser, rutor: rutor });
  }

  // Bygger en bana enligt krav (OMGANG[nr]). Ger banan som text, eller null om det inte gick på maxForsok försök.
  function skapaBana(krav, slump, maxForsok) {
    for (var f = 0; f < (maxForsok || 2000); f++) { var t = forsok(krav, slump); if (t) return t; }
    return null;
  }

  // ---------- Text ----------
  function tillText(x) {
    var rader = [x.laser.sida + x.laser.k];
    for (var r = 0; r < x.n; r++) rader.push(x.rutor.slice(r * x.n, r * x.n + x.n).join(''));
    return rader;
  }
  // Text -> bana med lösning (los: speglarnas läge som klarar banan, rorda: speglarna strålen går via).
  function franText(text) {
    var n = text.length - 1, rutor = [];
    text.slice(1).forEach(function (rad) { for (var c = 0; c < n; c++) rutor.push(rad[c]); });
    var b = bygg(n, { sida: text[0][0], k: +text[0].slice(1) }, rutor);
    var v = vagar(b);
    b.antalVagar = v.length;
    if (v.length) { b.losning = losningFran(b, v[0]); b.rorda = v[0].rorda; }
    return b;
  }
  function veckansBanor() { return VECKANS.map(franText); }

  rot.Laserstralen = {
    OMGANG: OMGANG, DR: DR, DC: DC,
    stral: stral, bygg: bygg, vagar: vagar, forstaSteg: forstaSteg,
    skapaBana: skapaBana, tillText: tillText, franText: franText,
    veckansText: function () { return VECKANS.slice(); }, veckansBanor: veckansBanor
  };
})(typeof window !== 'undefined' ? window : globalThis);
