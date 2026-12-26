// Who Sells What?: frågorna och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// Åtta frågor med fyra länder att välja mellan. Två sorter:
//   land: landets sex största exportvaror (exportkarta), vilket land är det?
//   vara: vilket land exporterar mest av en vara?
// Data: OEC (BACI, HS4, 2024). Frågorna byggs med bygg-fragor.py och väljs med valj-veckans.js.
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var OVNING = nod ? require('./fragor.js') : g.WHO_SELLS_WHAT_OVNING;
  var ANTAL = 8;

  // Veckans åtta frågor, valda i hemlighet med valj-veckans.js (samma för alla). Förvrängda, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    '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'
    // VECKANS-SLUT
  );

  // En övningsrunda: fyra av varje sort, blandade, åtta olika rätta länder, och inte samma frågor som förra
  // rundan om det går.
  function ovningsrunda(slump, forra) {
    slump = slump || Math.random;
    var sedda = {};
    (forra || []).forEach(function (i) { sedda[i] = true; });
    function blanda(lista) {
      for (var i = lista.length - 1; i > 0; i--) { var j = Math.floor(slump() * (i + 1)), t = lista[i]; lista[i] = lista[j]; lista[j] = t; }
      return lista;
    }
    var nya = blanda(OVNING.map(function (f, i) { return i; }).filter(function (i) { return !sedda[i]; }));
    var gamla = blanda(OVNING.map(function (f, i) { return i; }).filter(function (i) { return sedda[i]; }));
    var runda = [], lander = {}, antal = { land: 0, vara: 0 };
    nya.concat(gamla).forEach(function (i) {
      var f = OVNING[i], svar = f.alternativ[f.ratt];
      if (runda.length >= ANTAL || antal[f.typ] >= ANTAL / 2 || lander[svar]) return;
      runda.push(i); lander[svar] = true; antal[f.typ]++;
    });
    return blanda(runda);
  }

  // Läget för en runda: vilka svar man gett (index i alternativen, null = inte än).
  function nytt(fragor) { return { svar: fragor.map(function () { return null; }) }; }
  function svara(fragor, lage, i, val) {
    if (lage.svar[i] != null || val < 0 || val > 3) return null;
    lage.svar[i] = val;
    return val === fragor[i].ratt;
  }
  function antalRatt(fragor, lage) {
    return lage.svar.reduce(function (n, v, i) { return n + (v === fragor[i].ratt ? 1 : 0); }, 0);
  }
  function nasta(lage) { var i = lage.svar.indexOf(null); return i < 0 ? null : i; }

  // Exportkartan: rutor (squarified treemap) för bitarna i en ruta b × h. Ger [{x, y, b, h, i}] i samma ordning.
  function karta(varden, b, h) {
    var summa = varden.reduce(function (a, v) { return a + v; }, 0), ut = [];
    var kvar = varden.map(function (v, i) { return { v: v * b * h / summa, i: i }; });
    var x = 0, y = 0, w = b, hh = h;
    function samsta(rad, sida) {
      var s = 0, max = 0, min = Infinity;
      rad.forEach(function (r) { s += r.v; max = Math.max(max, r.v); min = Math.min(min, r.v); });
      return Math.max(sida * sida * max / (s * s), s * s / (sida * sida * min));
    }
    while (kvar.length) {
      var sida = Math.min(w, hh), rad = [kvar[0]], n = 1;
      while (n < kvar.length && samsta(rad.concat([kvar[n]]), sida) <= samsta(rad, sida)) { rad.push(kvar[n]); n++; }
      kvar = kvar.slice(n);
      var s = rad.reduce(function (a, r) { return a + r.v; }, 0);
      if (w >= hh) {
        var bredd = s / hh, yy = y;
        rad.forEach(function (r) { var hr = r.v / bredd; ut[r.i] = { x: x, y: yy, b: bredd, h: hr, i: r.i }; yy += hr; });
        x += bredd; w -= bredd;
      } else {
        var hojd = s / w, xx = x;
        rad.forEach(function (r) { var br = r.v / hojd; ut[r.i] = { x: xx, y: y, b: br, h: hojd, i: r.i }; xx += br; });
        y += hojd; hh -= hojd;
      }
    }
    return ut;
  }

  var W = {
    ANTAL: ANTAL,
    OVNING: OVNING,
    veckans: function () { return VECKANS; },
    ovningsrunda: ovningsrunda,
    nytt: nytt,
    svara: svara,
    antalRatt: antalRatt,
    nasta: nasta,
    karta: karta,
    // Jämförbart värde: flest rätt, sedan lägst tid (tiondelar). Lägre är bättre.
    varde: function (ratt, ms) { return (ANTAL - ratt) * 100000 + Math.min(Math.floor(ms / 100), 99999); }
  };
  if (nod) module.exports = W;
  else rot.WhoSellsWhat = W;
})(typeof window !== 'undefined' ? window : globalThis);
