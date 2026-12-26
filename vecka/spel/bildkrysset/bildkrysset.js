// Bildkrysset (Picture Cross): logiken och veckans bilder. Används av index.html och av kontrollera.js (node).
// En bild är en lista med rader, '#' = fylld ruta och '.' = tom.
(function (rot) {
  // Siffrorna för en rad eller kolumn: längden på varje följd av fyllda rutor. Tom rad ger [].
  function siffror(rad) {
    var ut = [], n = 0;
    for (var i = 0; i < rad.length; i++) {
      if (rad[i]) n++;
      else if (n) { ut.push(n); n = 0; }
    }
    if (n) ut.push(n);
    return ut;
  }

  // Bilden som tal: rutor[r][k] = 1 eller 0.
  function franText(rader) {
    return rader.map(function (r) { return r.split('').map(function (c) { return c === '#' ? 1 : 0; }); });
  }
  function kolumn(rutor, k) { return rutor.map(function (r) { return r[k]; }); }

  // Siffrorna i kanten för en hel bild.
  function kanter(rutor) {
    var b = rutor[0].length;
    var kol = [];
    for (var k = 0; k < b; k++) kol.push(siffror(kolumn(rutor, k)));
    return { rader: rutor.map(siffror), kolumner: kol };
  }

  // Löser en rad: rad[i] = -1 okänd, 0 tom, 1 fylld. Returnerar en ny rad där allt som måste gälla
  // i varje placering som stämmer med siffrorna är ifyllt, eller null om ingen placering stämmer.
  function losRad(sif, rad) {
    var n = rad.length, k = sif.length;
    var kanFylld = new Array(n).fill(false), kanTom = new Array(n).fill(false);
    var minne = {};
    function gar(p, b) {
      var nyckel = p * 64 + b;
      if (nyckel in minne) return minne[nyckel];
      var ok = false, i;
      if (b === k) {
        ok = true;
        for (i = p; i < n; i++) if (rad[i] === 1) { ok = false; break; }
        if (ok) for (i = p; i < n; i++) kanTom[i] = true;
      } else if (p < n) {
        if (rad[p] !== 1 && gar(p + 1, b)) { kanTom[p] = true; ok = true; }
        var L = sif[b];
        if (p + L <= n) {
          var passar = true;
          for (i = p; i < p + L; i++) if (rad[i] === 0) { passar = false; break; }
          if (passar && p + L < n && rad[p + L] === 1) passar = false;
          if (passar && gar(Math.min(n, p + L + 1), b + 1)) {
            for (i = p; i < p + L; i++) kanFylld[i] = true;
            if (p + L < n) kanTom[p + L] = true;
            ok = true;
          }
        }
      }
      minne[nyckel] = ok;
      return ok;
    }
    if (!gar(0, 0)) return null;
    return rad.map(function (v, i) { return kanFylld[i] && kanTom[i] ? v : kanFylld[i] ? 1 : 0; });
  }

  // Löser en bild med bara radlogik (en rad eller kolumn i taget). Går det hela vägen har bilden exakt
  // en lösning och kan lösas utan att gissa. Returnerar { lost, varv, rutor }.
  function los(kant) {
    var h = kant.rader.length, b = kant.kolumner.length;
    var g = [];
    for (var r = 0; r < h; r++) g.push(new Array(b).fill(-1));
    var varv = 0, andrat = true;
    while (andrat) {
      andrat = false;
      varv++;
      for (r = 0; r < h; r++) {
        var ny = losRad(kant.rader[r], g[r]);
        if (!ny) return { lost: false, motsagelse: true, varv: varv, rutor: g };
        for (var k = 0; k < b; k++) if (ny[k] !== g[r][k]) { g[r][k] = ny[k]; andrat = true; }
      }
      for (k = 0; k < b; k++) {
        var nyK = losRad(kant.kolumner[k], kolumn(g, k));
        if (!nyK) return { lost: false, motsagelse: true, varv: varv, rutor: g };
        for (r = 0; r < h; r++) if (nyK[r] !== g[r][k]) { g[r][k] = nyK[r]; andrat = true; }
      }
    }
    var lost = g.every(function (rad) { return rad.every(function (v) { return v !== -1; }); });
    return { lost: lost, varv: varv, rutor: g };
  }

  // Stämmer spelarens rutor med alla siffror? (Det räcker, även om de skulle skilja sig från originalet.)
  function stammer(kant, fyllda) {
    for (var r = 0; r < kant.rader.length; r++) if (siffror(fyllda[r]).join() !== kant.rader[r].join()) return false;
    for (var k = 0; k < kant.kolumner.length; k++) if (siffror(kolumn(fyllda, k)).join() !== kant.kolumner[k].join()) return false;
    return true;
  }

  rot.Bildkrysset = {
    siffror: siffror, franText: franText, kanter: kanter, losRad: losRad, los: los, stammer: stammer
  };
  if (typeof module !== 'undefined') module.exports = rot.Bildkrysset;
})(typeof window !== 'undefined' ? window : globalThis);
