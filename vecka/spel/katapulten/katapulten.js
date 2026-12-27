// Katapulten / Catapult: fysiken, tornen och poängen, utan ritning (window.Katapulten, eller require i node).
// Världen i meter, y uppåt, marken på y = 0. Fysiken är Planck.js (planck.min.js, MIT, en JavaScript-version av Box2D).
// Fasta steg på 1/120 s: samma torn och samma skott ger samma resultat, så ett skott som pågick när sidan
// stängdes kan köras om från början av tornet (alla skott sparas).
(function (rot) {
  var node = typeof module !== 'undefined' && module.exports;
  var pl = node ? require('./planck.min.js') : rot.planck;
  var Hemlig = node ? require('../../../js/hemlig.js') : rot.Hemlig;
  var V = pl.Vec2;

  var BREDD = 16, HOJD = 10.67;           // det som syns (meter)
  var STEG = 1 / 120;
  var NAV = { x: 1.05, y: 0.75 }, ARM = 1.3;   // katapultarmens axel och längd: stenen lämnar armens spets
  var VINKEL_MIN = 10, VINKEL_MAX = 75; // grader
  var FART_MIN = 6, FART_MAX = 16;      // m/s vid kraft 0 och 1
  var VINKEL_TID = 1.3;                 // sekunder för visaren från min till max (sedan tillbaka)
  var KRAFT_TID = 1.0;                  // sekunder för mätaren från 0 till 100 %
  var STEN_R = 0.3;
  var MAX_TID = 8;                      // ett skott är klart när allt ligger still, dock högst 8 s
  var MAX_SKOTT = 8, STRAFF = 10;       // efter 8 skott räknas tornet som 10
  var LYKTA_B = 0.44, LYKTA_H = 0.58;
  var MATERIAL = { t: { tathet: 1, friktion: 0.6 }, s: { tathet: 3, friktion: 0.7 } };   // trä och sten

  // ---------- Tornen ----------
  function slump(fro) {
    var a = fro >>> 0;
    return function () {
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function r2(x) { return Math.round(x * 100) / 100; }

  // Ett torn: våningar av pelare med en planka över. Nivå 1 lågt, nivå 2 högre med två lyktor,
  // nivå 3 på en sockel med en stenmur framför och tre lyktor.
  // def = { niva, sockel: [x, bredd, höjd] | null, mur: [x, bredd, höjd] | null, block: [[typ, mittX, mittY, bredd, höjd]], lyktor: [[x, y]] }
  function bygg(fro, niva) {
    var r = slump(fro), block = [], lyktor = [];
    var fack = niva === 1 ? (r() < 0.5 ? 1 : 2) : 2;
    var vaningar = niva === 1 ? (fack === 1 ? 3 : 2) : 3;
    var spann = 1.35 + r() * 0.3, pel = 0.3, tjock = 0.3;
    var bas = 0, sockel = null, mur = null;
    var x0 = niva === 1 ? 8.5 + r() * 2 : niva === 2 ? 9 + r() * 2 : 10 + r() * 1.2;
    // Alla torn står på en sockel av sten, så att ett platt skott träffar sockeln och inte tornets fot.
    var sh = niva === 1 ? 0.6 + r() * 0.3 : niva === 2 ? 1.0 + r() * 0.3 : 1.4 + r() * 0.4;
    sockel = [r2(x0 - 0.45), r2(fack * spann + pel + 0.9), r2(sh)];
    bas = sockel[2];
    // Nivå 3: en stenmur framför som står fast, man måste skjuta över den.
    if (niva === 3) mur = [r2(x0 - 2.6 - r() * 0.8), 0.6, r2(2.4 + r() * 0.8)];
    var y = bas;
    for (var v = 0; v < vaningar; v++) {
      var ph = 1.0 + r() * 0.3;
      // Översta våningen på nivå 2 och 3 är ett fack mitt på.
      var f = niva > 1 && v === vaningar - 1 ? 1 : fack;
      var vx = x0 + (fack - f) * spann / 2;
      var typ = niva > 1 && v === 0 ? 's' : 't';
      for (var p = 0; p <= f; p++) block.push([typ, r2(vx + p * spann), r2(y + ph / 2), pel, r2(ph)]);
      var plankY = y + ph + tjock / 2;
      block.push(['t', r2(vx + f * spann / 2), r2(plankY), r2(f * spann + pel + 0.2), tjock]);
      // En lykta inne i ett fack (inte på nedersta våningen, då ligger den redan nästan nere).
      if (v > 0 && lyktor.length < niva - 1) {
        var fi = Math.floor(r() * f);
        lyktor.push([r2(vx + (fi + 0.5) * spann), r2(y + LYKTA_H / 2)]);
      }
      y = plankY + tjock / 2;
    }
    // Överst: en lykta, ibland på en liten kloss.
    var tx = x0 + fack * spann / 2;
    if (r() < 0.5) { block.push(['t', r2(tx), r2(y + 0.2), 0.4, 0.4]); y += 0.4; }
    lyktor.push([r2(tx), r2(y + LYKTA_H / 2)]);
    return { niva: niva, sockel: sockel, mur: mur, block: block, lyktor: lyktor };
  }

  // ---------- Världen ----------
  function varld(def) {
    var w = new pl.World({ gravity: V(0, -9.8) });
    var mark = w.createBody();
    mark.createFixture(pl.Edge(V(-20, 0), V(40, 0)), { friction: 0.8 });
    if (def.sockel) {
      var so = def.sockel, sb = w.createBody({ position: V(so[0] + so[1] / 2, so[2] / 2) });
      sb.createFixture(pl.Box(so[1] / 2, so[2] / 2), { friction: 0.8 });
    }
    if (def.mur) {
      var mu = def.mur, mb = w.createBody({ position: V(mu[0] + mu[1] / 2, mu[2] / 2) });
      mb.createFixture(pl.Box(mu[1] / 2, mu[2] / 2), { friction: 0.8 });
    }
    // Sockelns ovansida (plus en halv lykta): under den är en lykta nere.
    var v = { w: w, def: def, kroppar: [], lyktor: [], sten: null, t: 0, skottTid: 0,
      grans: (def.sockel ? def.sockel[2] : 0) + LYKTA_H * 0.6 };
    def.block.forEach(function (k) {
      var mat = MATERIAL[k[0]], b = w.createDynamicBody({ position: V(k[1], k[2]) });
      b.createFixture(pl.Box(k[3] / 2, k[4] / 2), { density: mat.tathet, friction: mat.friktion, restitution: 0.05 });
      v.kroppar.push({ b: b, typ: k[0], bredd: k[3], hojd: k[4] });
    });
    def.lyktor.forEach(function (l) {
      var b = w.createDynamicBody({ position: V(l[0], l[1]) });
      b.createFixture(pl.Box(LYKTA_B / 2, LYKTA_H / 2), { density: 0.5, friction: 0.6, restitution: 0.05 });
      v.lyktor.push({ b: b, ute: false, slackt: false });
    });
    // Låt tornet sätta sig innan första skottet.
    for (var i = 0; i < 240; i++) w.step(STEG, 8, 3);
    return v;
  }

  function spets(vinkel) { var a = vinkel * Math.PI / 180; return { x: NAV.x + Math.cos(a) * ARM, y: NAV.y + Math.sin(a) * ARM }; }
  function fart(kraft) { return FART_MIN + kraft * (FART_MAX - FART_MIN); }

  // Visaren och mätaren: fram och tillbaka (triangelvåg), t i sekunder sedan de började.
  function tri(t, period) { var x = (t / period) % 2; return x <= 1 ? x : 2 - x; }
  function vinkelVid(t) { return VINKEL_MIN + tri(t, VINKEL_TID) * (VINKEL_MAX - VINKEL_MIN); }
  function kraftVid(t) { return tri(t, KRAFT_TID); }

  function skjut(v, vinkel, kraft) {
    var a = vinkel * Math.PI / 180, f = fart(kraft);
    var p = spets(vinkel);
    var s = v.w.createDynamicBody({ position: V(p.x, p.y), bullet: true });
    s.createFixture(pl.Circle(STEN_R), { density: 4, friction: 0.5, restitution: 0.2 });
    s.setLinearVelocity(V(f * Math.cos(a), f * Math.sin(a)));
    v.sten = s;
    v.skottTid = 0;
    v.spar = [];
  }

  function utanfor(p) { return p.x < -2 || p.x > BREDD + 2 || p.y < -3; }

  // Ett steg. Returnerar true när skottet är klart (allt ligger still, eller MAX_TID har gått).
  function steg(v) {
    v.w.step(STEG, 8, 3);
    v.t += STEG;
    v.skottTid += STEG;
    if (v.sten) {
      var sp = v.sten.getPosition();
      if (v.spar && v.spar.length < 2000 && Math.round(v.skottTid / STEG) % 3 === 0) v.spar.push([sp.x, sp.y]);
      if (utanfor(sp) || sp.x > BREDD + 0.5) { v.w.destroyBody(v.sten); v.sten = null; }
    }
    v.kroppar = v.kroppar.filter(function (k) {
      if (!utanfor(k.b.getPosition())) return true;
      v.w.destroyBody(k.b); return false;
    });
    // En lykta slocknar när den har ramlat ner till sockelns ovansida eller lägre (vad den än ligger på),
    // eller åker ut ur bild. Den förblir släckt.
    v.lyktor.forEach(function (l) {
      if (l.ute || l.slackt) return;
      var p = l.b.getPosition();
      if (utanfor(p)) { v.w.destroyBody(l.b); l.ute = true; return; }
      if (p.y < v.grans) l.slackt = true;
    });
    if (v.skottTid >= MAX_TID) return slutSkott(v);
    if (v.skottTid < 0.3) return false;
    for (var b = v.w.getBodyList(); b; b = b.getNext()) if (b.isDynamic() && b.isAwake()) return false;
    return slutSkott(v);
  }
  function slutSkott(v) {
    if (v.sten) { v.w.destroyBody(v.sten); v.sten = null; }
    return true;
  }

  function nere(l) { return l.ute || l.slackt; }
  function antalNere(v) { return v.lyktor.filter(nere).length; }
  function fallt(v) { return antalNere(v) === v.lyktor.length; }

  function korSkott(v, vinkel, kraft) { skjut(v, vinkel, kraft); while (!steg(v)) { /* kör klart */ } return fallt(v); }

  // Tornet efter en lista med skott [[vinkel, kraft], ...] (för omladdning och tester).
  function aterskapa(def, skott) {
    var v = varld(def);
    skott.forEach(function (s) { korSkott(v, s[0], s[1]); });
    return v;
  }

  function tornPoang(antal, klart) { return klart ? antal : STRAFF; }

  // ---------- Övning och veckans torn ----------
  function ovningsRunda(sl) {
    return [1, 2, 3].map(function (n) {
      var fro = Math.floor(sl() * 1e9);
      return { id: 'o' + n + '-' + fro, niva: n, fro: fro };
    });
  }
  // Veckans tre torn (frön och nivåer), samma för alla. Förvrängda så att de inte syns i koden (js/hemlig.js).
  // Valdes med vanner/vecka/katapulten/tester/valj-torn.js.
  var VECKANS = Hemlig.las('TSSpTQtWoN2BrFJbU9SY8kNmUfU8VW1LISUMwwvlrafcqREhBgWpoEOMIfjSqcVBZEsvmb3lTUEVrMdtKenGGxPqUjan4d7ztSFG617ACtdEaFOp0J40QgnD3/GSyYMcxGmzR0/pApBmB4EINzoaESgVfccUS6x/+9HOTSUQp/gvvQcrEZGQeQ==');
  function torn(t) { var d = bygg(t.fro, t.niva); d.id = t.id; return d; }
  function namn(niva) { return ['Low and wide', 'Tall and narrow', 'Behind the wall'][niva - 1]; }

  var K = {
    BREDD: BREDD, HOJD: HOJD, STEG: STEG, NAV: NAV, ARM: ARM, spets: spets, STEN_R: STEN_R,
    VINKEL_MIN: VINKEL_MIN, VINKEL_MAX: VINKEL_MAX, VINKEL_TID: VINKEL_TID, KRAFT_TID: KRAFT_TID,
    MAX_SKOTT: MAX_SKOTT, STRAFF: STRAFF, LYKTA_B: LYKTA_B, LYKTA_H: LYKTA_H, VECKANS: VECKANS,
    bygg: bygg, varld: varld, torn: torn, namn: namn, fart: fart, vinkelVid: vinkelVid, kraftVid: kraftVid,
    skjut: skjut, steg: steg, nere: nere, antalNere: antalNere, fallt: fallt, korSkott: korSkott,
    aterskapa: aterskapa, tornPoang: tornPoang, ovningsRunda: ovningsRunda
  };
  if (node) module.exports = K; else rot.Katapulten = K;
})(typeof window !== 'undefined' ? window : globalThis);
