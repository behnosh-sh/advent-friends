// Sky Hop (Hoppet): logiken utan ritning, så att den kan testas i node (window.Hoppet / module.exports).
// En figur studsar av sig själv uppåt mellan plattformar. Man styr bara åt vänster och höger, och den som går ut
// på ena sidan kommer in på den andra. Faller figuren ut nertill är försöket slut. Högst höjd vinner.
// Allt räknas i fasta steg (1/120 s) i en värld som är 360 enheter bred, y uppåt, så att det blir likadant överallt.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  var B = 360, H = 480;     // världens bredd och synliga höjd
  var STEG = 1 / 120;
  var G = 1500;             // tyngdkraft (enheter/s²)
  var STUDS = 820;          // fart uppåt efter en vanlig studs: ca 224 enheter högt
  var FJADER = 1350;        // fart uppåt från en fjäder: ca 600 enheter högt
  var MAXV = 270;           // högsta fart i sidled
  var ACC = 2200;           // så fort farten i sidled ändras
  var R = 13;               // figurens radie (fötterna vid y)
  var KAM = 0.42;           // kameran håller figuren så här högt upp på skärmen när den är på väg uppåt
  var METER = 10;           // 10 enheter = 1 meter
  var SVAR = 15000;         // vid den höjden (1 500 m) är luckorna som störst; plattformarna krymper till 2 250 m
  var FORSOK = 3;
  // Medaljer i meter (efter datorspel, se README).
  var GULD = 1200, SILVER = 700, BRONS = 350;

  // Veckans bana: samma frö för alla den veckan. Står förvrängt (Behnosh tävlar själv).
  var VECKANS_FRO = Hemlig.las('NDfkVB8R7tLH+B5cBdLKqB5xSudhXnkYIQ==');

  function svarighet(h) { return Math.max(0, Math.min(1.5, h / SVAR)); }

  // Ny omgång. slump ger banan (samma frö = samma bana).
  function nyOmgang(slump) {
    var o = {
      slump: slump,
      steg: 0,
      x: B / 2, y: 0, vx: 0, vy: 0,
      riktning: 0,         // -1 vänster, 0, 1 höger
      plattformar: [{ y: 0, x: B / 2, b: B, typ: 'mark', id: 0 }],
      genY: 0, genX: B / 2, nr: 1,
      kam: 0,              // världens y längst ner på skärmen
      basta: 0,            // högsta y fötterna nått
      bastaSteg: 0,        // när det nåddes
      studsar: 0,
      handelser: [],       // { typ: 'studs' | 'fjader' | 'spricka', id, steg }
      slut: false
    };
    o.vy = STUDS;
    generera(o);
    return o;
  }

  // Lägger till plattformar ovanför tills det finns gott om dem ovanför skärmen.
  // En "huvudplattform" i taget går alltid att nå från den förra. Sköra plattformar är bara extra (fällor).
  function generera(o) {
    var r = o.slump;
    while (o.genY < o.kam + H + 400) {
      var f = svarighet(o.genY);
      var lucka = Math.min(195, 48 + 112 * f + r() * 34 * (1 + Math.min(1, f)));
      var b = Math.round(78 - 30 * f);
      var y = o.genY + lucka;
      var t = r(), typ = 'vanlig';
      if (o.genY > 300 && t < 0.07) typ = 'fjader';
      else if (o.genY > 800 && t < 0.07 + 0.38 * f + 0.05) typ = 'rorlig';
      var steg = (r() * 2 - 1) * (60 + 100 * Math.min(1, f));
      var x = Math.max(b / 2, Math.min(B - b / 2, o.genX + steg));
      var p = { y: Math.round(y), x: x, b: b, typ: typ, id: o.nr++ };
      if (typ === 'rorlig') {
        p.amp = Math.min(30 + r() * (40 + 60 * f), B / 2 - b / 2 - 2);
        p.x = Math.max(b / 2 + p.amp, Math.min(B - b / 2 - p.amp, x));
        p.fart = 1.1 + 1.4 * f + r() * 0.4;
        p.fas = r() * Math.PI * 2;
      }
      // Extra plattformar mellan den förra och den här: vanliga längre ner, sköra högre upp.
      if (lucka > 60) {
        var extraY = Math.round(o.genY + 22 + r() * (lucka - 44)), extraX = b / 2 + r() * (B - b);
        if (r() < 0.25 + 0.4 * f) o.plattformar.push({ y: extraY, x: extraX, b: b, typ: 'skor', id: o.nr++ });
        else if (r() < 0.55 * (1 - f)) o.plattformar.push({ y: extraY, x: extraX, b: b, typ: 'vanlig', id: o.nr++ });
      }
      o.plattformar.push(p);
      o.genY = p.y;
      o.genX = p.x;
    }
  }

  // Plattformens mitt i sidled just nu (rörliga glider fram och tillbaka).
  function plattX(p, steg) {
    if (p.typ !== 'rorlig') return p.x;
    return p.x + p.amp * Math.sin(p.fas + p.fart * steg * STEG);
  }

  // Avstånd i sidled med hänsyn till att världen går runt.
  function dxRunt(a, b) {
    var d = a - b;
    if (d > B / 2) d -= B;
    if (d < -B / 2) d += B;
    return d;
  }

  function styr(o, riktning) { o.riktning = riktning < 0 ? -1 : riktning > 0 ? 1 : 0; }

  // Ett steg framåt.
  function steg(o) {
    if (o.slut) return;
    var mal = o.riktning * MAXV, d = mal - o.vx, max = ACC * STEG;
    o.vx += Math.max(-max, Math.min(max, d));
    o.x += o.vx * STEG;
    if (o.x < 0) o.x += B;
    if (o.x >= B) o.x -= B;
    var forra = o.y;
    o.vy -= G * STEG;
    o.y += o.vy * STEG;
    o.steg++;
    if (o.vy < 0) {
      for (var i = 0; i < o.plattformar.length; i++) {
        var p = o.plattformar[i];
        if (p.trasig || p.y > forra || p.y < o.y) continue;
        var px = plattX(p, o.steg);
        if (p.typ !== 'mark' && Math.abs(dxRunt(o.x, px)) > p.b / 2 + R * 0.6) continue;
        if (p.typ === 'skor') {
          p.trasig = o.steg;
          o.handelser.push({ typ: 'spricka', id: p.id, steg: o.steg });
          continue;
        }
        o.y = p.y;
        o.vy = p.typ === 'fjader' ? FJADER : STUDS;
        o.studsar++;
        o.handelser.push({ typ: p.typ === 'fjader' ? 'fjader' : 'studs', id: p.id, steg: o.steg });
        break;
      }
    }
    if (o.y > o.basta) { o.basta = o.y; o.bastaSteg = o.steg; }
    o.kam = Math.max(o.kam, o.y - KAM * H);
    if (o.y < o.kam - 2 * R) { o.slut = true; return; }
    // Plattformar långt under skärmen behövs inte längre.
    if (o.plattformar.length > 60) o.plattformar = o.plattformar.filter(function (p) { return p.y > o.kam - 200; });
    generera(o);
  }

  function meter(o) { return Math.floor(o.basta / METER); }

  // Högre är bättre, vid lika den som kom dit fortast. r = { meter, steg }.
  function battre(a, b) { return !b || a.meter > b.meter || (a.meter === b.meter && a.steg < b.steg); }
  // Ett tal för Mästarprovet: högre är bättre.
  function varde(r) { return r.meter * 100000 + Math.max(0, 99999 - Math.min(99999, Math.round(r.steg * STEG * 10))); }
  function medalj(m) { return m >= GULD ? 'guld' : m >= SILVER ? 'silver' : m >= BRONS ? 'brons' : ''; }

  var Hoppet = { B: B, H: H, STEG: STEG, G: G, STUDS: STUDS, FJADER: FJADER, MAXV: MAXV, R: R, KAM: KAM, METER: METER,
    FORSOK: FORSOK, GULD: GULD, SILVER: SILVER, BRONS: BRONS, VECKANS_FRO: VECKANS_FRO,
    nyOmgang: nyOmgang, steg: steg, styr: styr, plattX: plattX, dxRunt: dxRunt, meter: meter,
    battre: battre, varde: varde, medalj: medalj, svarighet: svarighet };
  if (typeof module !== 'undefined' && module.exports) module.exports = Hoppet;
  else rot.Hoppet = Hoppet;
})(typeof window !== 'undefined' ? window : globalThis);
