// 2048 utan tidsgräns (The Weekly Kerfuffle, lör 18 sep 2027): spelets logik, utan sida.
// Samma regler och samma slump som familjens spelsamling (adventskalender, spelsamling/spel/2048).
// window.Spel2048 i sidan, require('./2048.js') i node (testerna).
//
// Läget (sparas i telefonen efter varje drag):
//   { fro, drag, brade: [16 × null | { id, v }], poang, nastaId, flytt, firade: [tal] }
// drag = antal slumptal som dragits ur fröet. Slumpen återskapas genom att dra lika många tal igen,
// så alla som gör samma drag får samma nya brickor på samma platser.
(function (rot) {
  var STORLEK = 4;

  // Veckans frö, förvrängt (js/hemlig.js). Slumpades med valj-fro.js och skrivs aldrig ut.
  var VECKANS_GOMT =
    // VECKANS-START
    'NCnuRwQVt8/GqEsPV4HL+hQlRednCX4I';
    // VECKANS-SLUT

  // Slumpgenerator med frö (cyrb53-hash + mulberry32, samma som spelsamlingen).
  function hashStrang(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 ^ h1) >>> 0;
  }
  function skapaSlump(fro) {
    var a = hashStrang(String(fro));
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Ett parti: läget plus slumpen som hör till. Spel.lage är det som sparas.
  function Parti(lage) {
    this.lage = lage;
    this.slump = skapaSlump(lage.fro);
    for (var i = 0; i < lage.drag; i++) this.slump();
  }
  Parti.prototype.dra = function () { this.lage.drag++; return this.slump(); };
  Parti.prototype.tomma = function () {
    var ut = [], b = this.lage.brade;
    for (var i = 0; i < b.length; i++) if (!b[i]) ut.push(i);
    return ut;
  };
  // Ny bricka: 2 (90 %) eller 4 (10 %) på en tom ruta. Båda valen kommer ur fröet.
  Parti.prototype.nyBricka = function () {
    var tomma = this.tomma();
    if (!tomma.length) return null;
    var v = this.dra() < 0.9 ? 2 : 4;
    var plats = tomma[Math.floor(this.dra() * tomma.length)];
    this.lage.brade[plats] = { id: this.lage.nastaId++, v: v, ny: true };
    return plats;
  };
  Parti.prototype.storsta = function () {
    return this.lage.brade.reduce(function (m, b) { return b && b.v > m ? b.v : m; }, 0);
  };

  function linjer(riktning) {
    var ut = [];
    for (var a = 0; a < STORLEK; a++) {
      var linje = [];
      for (var b = 0; b < STORLEK; b++) {
        var x, y;
        if (riktning === 'vanster') { x = b; y = a; }
        else if (riktning === 'hoger') { x = STORLEK - 1 - b; y = a; }
        else if (riktning === 'upp') { x = a; y = b; }
        else { x = a; y = STORLEK - 1 - b; }
        linje.push(y * STORLEK + x);
      }
      ut.push(linje);
    }
    return ut;
  }

  // Flyttar alla brickor och lägger en ny. Returnerar talen som bildades vid sammanslagning,
  // eller null om draget inte ändrade något (då händer ingenting, inte heller någon ny bricka).
  Parti.prototype.flytta = function (riktning) {
    var s = this.lage, flyttat = false, nyaTal = [];
    s.brade.forEach(function (b) { if (b) { delete b.ny; delete b.fran; } });
    linjer(riktning).forEach(function (linje) {
      var brickor = linje.map(function (i) { return s.brade[i]; }).filter(Boolean);
      var nya = [];
      for (var k = 0; k < brickor.length; k++) {
        var a = brickor[k], b = brickor[k + 1];
        if (b && a.v === b.v) {
          nya.push({ id: s.nastaId++, v: a.v * 2, fran: [a.id, b.id] });
          s.poang += a.v * 2;
          nyaTal.push(a.v * 2);
          k++;
        } else {
          nya.push(a);
        }
      }
      linje.forEach(function (i, j) {
        var ny = nya[j] || null;
        if (ny !== s.brade[i]) flyttat = true;
        s.brade[i] = ny;
      });
    });
    if (!flyttat) return null;
    s.flytt++;
    this.nyBricka();
    return nyaTal;
  };

  Parti.prototype.kanFlytta = function () {
    var b = this.lage.brade;
    if (this.tomma().length) return true;
    for (var y = 0; y < STORLEK; y++) {
      for (var x = 0; x < STORLEK; x++) {
        var v = b[y * STORLEK + x].v;
        if (x + 1 < STORLEK && b[y * STORLEK + x + 1].v === v) return true;
        if (y + 1 < STORLEK && b[(y + 1) * STORLEK + x].v === v) return true;
      }
    }
    return false;
  };

  function nyttLage(fro) {
    var lage = { fro: fro, drag: 0, brade: [], poang: 0, nastaId: 1, flytt: 0, firade: [] };
    for (var i = 0; i < STORLEK * STORLEK; i++) lage.brade.push(null);
    var p = new Parti(lage);
    p.nyBricka();
    p.nyBricka();
    return lage;
  }
  function giltigt(lage) {
    return !!(lage && typeof lage.fro === 'string' && Array.isArray(lage.brade) && lage.brade.length === STORLEK * STORLEK &&
      typeof lage.drag === 'number' && typeof lage.poang === 'number');
  }

  // Högst poäng vinner, vid lika högsta brickan: poäng · 100 + brickans exponent (2048 → 11). Högre är bättre.
  function exponent(v) { var n = 0; while (v > 1) { v /= 2; n++; } return n; }
  function varde(poang, storsta) { return poang * 100 + exponent(storsta); }
  // Medaljer efter högsta brickan (gissade, Behnosh 2026-12-27).
  var GULD = 2048, SILVER = 1024, BRONS = 512;
  function medalj(storsta) { return storsta >= GULD ? 'guld' : storsta >= SILVER ? 'silver' : storsta >= BRONS ? 'brons' : ''; }

  function veckans() {
    if (!VECKANS_GOMT) return null;
    var H = rot.Hemlig || (typeof require !== 'undefined' ? require('../../../js/hemlig.js') : null);
    return H.las(VECKANS_GOMT);
  }
  // Övningsfrö: ny slump, aldrig veckans.
  function ovningsFro(slumptal) {
    var fro = 'ovning-' + Math.floor(slumptal * 1e12).toString(36) + '-' + Date.now().toString(36);
    return fro === veckans() ? fro + '-x' : fro;
  }

  var Spel2048 = {
    STORLEK: STORLEK, GULD: GULD, SILVER: SILVER, BRONS: BRONS,
    Parti: Parti, nyttLage: nyttLage, giltigt: giltigt, skapaSlump: skapaSlump,
    varde: varde, medalj: medalj, exponent: exponent, veckans: veckans, ovningsFro: ovningsFro
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Spel2048;
  else rot.Spel2048 = Spel2048;
})(typeof window !== 'undefined' ? window : globalThis);
