// Ice Slide (Isbanan): banor och logik, utan något som ritar. Laddas av index.html och av valj-banor.js/testerna (node).
// En bana är { niva, rad }: niva 0–4 (se NIVAER) och rad = ett tecken per ruta, rad för rad uppifrån:
//   '.' is, '#' sten, '~' skört isflak, 'S' kälkens start (is), 'F' flaggan (is).
// Kälken glider rakt fram tills nästa ruta är en sten eller kanten. Den kan inte stanna mitt på isen.
// Ett skört isflak spricker när kälken har lämnat det och blir öppet vatten. Glider man ut i vattnet
// plaskar kälken i, och banan börjar om. Klart när kälken stannar på flaggan.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  var RIKTNINGAR = { u: [-1, 0], d: [1, 0], l: [0, -1], r: [0, 1] };
  var ORDNING = ['u', 'r', 'd', 'l'];
  // De fem banorna i en runda. drag = kortaste lösningens längd som generatorn väljer banor med.
  // sten = andel stenar, skora = antal sköra isflak, vagar = högst så många olika kortaste lösningar.
  var NIVAER = [
    { n: 6, drag: [6, 7], sten: [0.16, 0.24], skora: 0, vagar: 2, namn: '6×6' },
    { n: 7, drag: [7, 9], sten: [0.15, 0.22], skora: 0, vagar: 2, namn: '7×7' },
    { n: 8, drag: [9, 11], sten: [0.14, 0.2], skora: 0, vagar: 2, namn: '8×8' },
    { n: 9, drag: [10, 12], sten: [0.13, 0.19], skora: 4, vagar: 3, namn: '9×9, thin ice' },
    { n: 10, drag: [11, 14], sten: [0.12, 0.17], skora: 5, vagar: 3, namn: '10×10, thin ice' }
  ];

  // Veckans fem banor, valda i förväg med valj-banor.js (samma för alla).
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpSgYC+93NrVMYEoTN6R1mU/l8EkgELTETwQqg8ebQvQM0FRy3vVmWOuOMppBNLgEjjbHVXRENsYA6I/6FFQu1F2K0ooDjoyEOtxLME8pacU2/zIgnWB743amTjsQQ3WXrWkHZFY8nH5kENTZXVnBacdMJSaA3qpDCVWkI6ul34UB5BJ3fCJ1kphVc0tr8DwfnsVwdVZ0JgkY+4coZM2g+wfNaYOb8O/NV0aFJXFq0xeyPHtvYmOwGb1HChZpBHKJWs0VbJ5J9JhOg+wX4TU8RbapcVzfCxODXrcspJtKWOiPekTuOlgQmkAxNgF5mbhJ/tHS6UgtFPBoANza+WtDLYqqZGQzyUt3uVBpZunVVnbQlBQjeR9pROZoP5DRlqhTFRrjMUOLXvYOOGubnkDbw0jE7GKnR1OG4c2oqShGsJtnCxz4RWbDFioGzvvxuscUVpx2mZY6yUIJlYbMWtRlsGvfLWqfEnucr+o0l84E3VA3J8kSVCz+BgUDLHoR4YtqueJNC2huAYnfRZQRNl1w4FCF5lulSqI9gGJCOgsRCyN/cguijFiW4YVWRV/c='
    // VECKANS-SLUT
  );

  function storlek(bana) { return Math.round(Math.sqrt(bana.rad.length)); }

  // Läget: { pos, vatten: { ruta: true } } (sköra isflak som redan har spruckit).
  function borjan(bana) { return { pos: bana.rad.indexOf('S'), vatten: {} }; }

  // Glider ett drag åt hållet d från läget l. Ger null om kälken inte kommer någonstans (sten eller kant direkt),
  // annars { lage, vag: [rutor kälken passerar, sista = där den hamnar], plask, klar }.
  function glid(bana, l, d) {
    var n = storlek(bana), r = Math.floor(l.pos / n), c = l.pos % n, dr = RIKTNINGAR[d][0], dc = RIKTNINGAR[d][1];
    var vag = [], plask = false;
    for (;;) {
      var rr = r + dr, cc = c + dc;
      if (rr < 0 || rr >= n || cc < 0 || cc >= n) break;
      var i = rr * n + cc;
      if (bana.rad[i] === '#') break;
      r = rr; c = cc;
      vag.push(i);
      if (l.vatten[i]) { plask = true; break; }
    }
    if (!vag.length) return null;
    var vatten = {};
    for (var k in l.vatten) vatten[k] = true;
    // Isflaket kälken lämnar spricker: starten och alla rutor den passerat, men inte rutan den stannar på.
    [l.pos].concat(vag.slice(0, -1)).forEach(function (j) { if (bana.rad[j] === '~') vatten[j] = true; });
    var slut = vag[vag.length - 1];
    return { lage: { pos: slut, vatten: vatten }, vag: vag, plask: plask, klar: !plask && bana.rad[slut] === 'F' };
  }

  // Spelar en lista drag från början. Ett plask börjar om banan (så som sidan gör).
  function spela(bana, lista) {
    var l = borjan(bana);
    for (var k = 0; k < lista.length; k++) {
      var g = glid(bana, l, lista[k]);
      if (!g) continue;
      l = g.plask ? borjan(bana) : g.lage;
    }
    return l;
  }
  function arKlar(bana, l) { return bana.rad[l.pos] === 'F'; }

  // Läget som ett tal för sökningen: ruta + bitar för sprucket is (sköra isflak i ordning).
  function skoraLista(bana) {
    var ut = [];
    for (var i = 0; i < bana.rad.length; i++) if (bana.rad[i] === '~') ut.push(i);
    return ut;
  }
  function kod(bana, l, skora) {
    var m = 0;
    skora.forEach(function (j, b) { if (l.vatten[j]) m |= 1 << b; });
    return m * bana.rad.length + l.pos;
  }

  // Bredden först från läget l. Ger { drag: kortaste lista till flaggan, antal: antal olika kortaste (högst tak) }
  // eller null om flaggan inte går att nå härifrån. utanSprickor: isflaken spricker aldrig (för kontroll i generatorn).
  function los(bana, l, tak, utanSprickor) {
    tak = tak || 50;
    var skora = utanSprickor ? [] : skoraLista(bana);
    var b = utanSprickor ? { rad: bana.rad.replace(/~/g, '.') } : bana;
    var start = l || borjan(bana);
    if (utanSprickor) start = { pos: start.pos, vatten: {} };
    var k0 = kod(b, start, skora), djup = {}, vagar = {}, fran = {}, lagen = {};
    djup[k0] = 0; vagar[k0] = 1; lagen[k0] = start;
    var ko = [k0], hittad = -1;
    for (var q = 0; q < ko.length; q++) {
      var k = ko[q], lk = lagen[k];
      if (hittad >= 0 && djup[k] >= djup[hittad]) break;
      for (var j = 0; j < 4; j++) {
        var g = glid(b, lk, ORDNING[j]);
        if (!g || g.plask) continue;
        var nk = kod(b, g.lage, skora);
        if (djup[nk] === undefined) {
          djup[nk] = djup[k] + 1; vagar[nk] = vagar[k]; fran[nk] = [k, ORDNING[j]]; lagen[nk] = g.lage;
          ko.push(nk);
          if (g.klar && hittad < 0) hittad = nk;
        } else if (djup[nk] === djup[k] + 1) vagar[nk] = Math.min(tak, vagar[nk] + vagar[k]);
      }
    }
    if (hittad < 0) {
      if (b.rad[start.pos] === 'F') return { drag: [], antal: 1 };
      return null;
    }
    // Alla kortaste: summera över alla mållägen på samma djup (flaggan med olika sprucket is).
    var antal = 0;
    for (var x in djup) if (djup[x] === djup[hittad] && b.rad[x % b.rad.length] === 'F') antal = Math.min(tak, antal + vagar[x]);
    var lista = [], p = hittad;
    while (fran[p]) { lista.unshift(fran[p][1]); p = fran[p][0]; }
    return { drag: lista, antal: antal };
  }
  function bast(bana) { var l = los(bana); return l ? l.drag.length : null; }

  // En slumpad bana på nivån. Stenar och sköra isflak slumpas, starten också; flaggan läggs på den ruta
  // som är svårast att nå (inom nivåns gränser) och där det finns få olika kortaste vägar.
  function generera(niva, slump) {
    var N = NIVAER[niva], n = N.n, m = n * n;
    for (var forsok = 0; forsok < 20000; forsok++) {
      var andel = N.sten[0] + slump() * (N.sten[1] - N.sten[0]);
      var rad = [];
      for (var i = 0; i < m; i++) rad.push(slump() < andel ? '#' : '.');
      var is = [];
      rad.forEach(function (t, j) { if (t === '.') is.push(j); });
      if (is.length < m * 0.6) continue;
      for (var s = 0; s < N.skora; s++) {
        var f = is[Math.floor(slump() * is.length)];
        if (rad[f] === '.') rad[f] = '~';
      }
      var start;
      do start = is[Math.floor(slump() * is.length)]; while (rad[start] !== '.');
      rad[start] = 'S';
      var bana = { niva: niva, rad: rad.join('') };
      // Alla lägen som går att nå, med djup. Möjliga flaggor: vanlig is där kälken kan stanna.
      var djup = narbara(bana);
      var kandidater = [];
      for (var p in djup) {
        var d = djup[p];
        if (d >= N.drag[0] && d <= N.drag[1] && bana.rad[p] === '.') kandidater.push([+p, d]);
      }
      if (!kandidater.length) continue;
      kandidater.sort(function (a, b) { return b[1] - a[1]; });
      for (var k = 0; k < Math.min(4, kandidater.length); k++) {
        var r2 = bana.rad.split('');
        r2[kandidater[k][0]] = 'F';
        var b2 = { niva: niva, rad: r2.join('') }, l = los(b2);
        if (!l || l.drag.length < N.drag[0] || l.drag.length > N.drag[1] || l.antal > N.vagar) continue;
        if (N.skora) {
          // Det sköra isen ska spela roll: utan sprickor ska det gå fortare, och lösningen ska passera minst två flak.
          var u = los(b2, null, 1, true);
          if (u && u.drag.length >= l.drag.length) continue;
          if (sprickor(b2, l.drag) < 2) continue;
        }
        return b2;
      }
    }
    throw new Error('ingen bana hittades på nivå ' + niva);
  }
  // Kortaste antal drag till varje ruta där kälken kan stanna (för generatorn).
  function narbara(bana) {
    var skora = skoraLista(bana), l0 = borjan(bana), k0 = kod(bana, l0, skora), djup = {}, lagen = {}, ruta = {};
    djup[k0] = 0; lagen[k0] = l0;
    var ko = [k0];
    for (var q = 0; q < ko.length; q++) {
      var k = ko[q];
      if (ruta[lagen[k].pos] === undefined) ruta[lagen[k].pos] = djup[k];
      for (var j = 0; j < 4; j++) {
        var g = glid(bana, lagen[k], ORDNING[j]);
        if (!g || g.plask) continue;
        var nk = kod(bana, g.lage, skora);
        if (djup[nk] === undefined) { djup[nk] = djup[k] + 1; lagen[nk] = g.lage; ko.push(nk); }
      }
    }
    return ruta;
  }
  function sprickor(bana, lista) {
    var l = borjan(bana);
    lista.forEach(function (d) { var g = glid(bana, l, d); if (g) l = g.lage; });
    return Object.keys(l.vatten).length;
  }

  function veckansBanor() { return VECKANS.slice(); }
  // En övningsrunda: fem nya banor (aldrig någon av veckans).
  function ovningsBanor(slump) {
    var veckans = VECKANS.map(function (b) { return b.rad; });
    return NIVAER.map(function (_, niva) {
      var b;
      do b = generera(niva, slump); while (veckans.indexOf(b.rad) !== -1);
      return b;
    });
  }

  rot.Isbanan = { NIVAER: NIVAER, VECKANS: VECKANS, RIKTNINGAR: RIKTNINGAR, storlek: storlek, borjan: borjan, glid: glid,
    spela: spela, arKlar: arKlar, los: los, bast: bast, generera: generera, veckansBanor: veckansBanor, ovningsBanor: ovningsBanor };
  if (typeof module !== 'undefined' && module.exports) module.exports = rot.Isbanan;
})(typeof window !== 'undefined' ? window : globalThis);
