// The Tower: logiken utan ritning, så att den kan testas i node (window.Tornet / module.exports).
// En kloss glider fram och tillbaka ovanför tornet. Släpps den kapas det som sticker ut,
// och nästa kloss blir lika bred som det som blev kvar. Missar man helt är försöket slut.
// Allt räknas i fasta steg (1/120 s) i en värld som är 360 enheter bred, så att det blir likadant överallt.
(function () {
  var B = 360;              // världens bredd
  var KLOSS_H = 26;         // en våning
  var START_BREDD = 200;    // bottenklossen och första klossen
  var MARGINAL = 6;         // så nära kanten klossen glider
  var PERFEKT = 4;          // så nära (enheter) räknas som perfekt: inget kapas
  var VAXT = 12;            // tre perfekta i rad gör klossen så mycket bredare
  var I_RAD = 3;
  var STEG = 1 / 120;
  var FORSOK = 3;
  // Medaljer i våningar (gissade, se README).
  var GULD = 40, SILVER = 25, BRONS = 12;

  // Farten (enheter per sekund) för våning n (1 = första klossen ovanpå bottenklossen).
  function fart(n) { return Math.min(330, 150 + 5 * (n - 1)); }

  // Ny omgång. slump ger veckans startlägen: var på vägen varje kloss börjar (samma för alla).
  function nyOmgang(slump) {
    return {
      slump: slump,
      torn: [{ x: (B - START_BREDD) / 2, b: START_BREDD }],   // x = vänsterkant, b = bredd
      rad: 0,            // perfekta i rad
      perfekta: 0,
      kloss: null,       // { b, n, start, riktning, steg }
      slut: false
    };
  }

  // Nästa kloss: lika bred som den översta. Udda våningar kommer från vänster, jämna från höger.
  // Startläget flyttas en bit in på vägen efter fröet, så att takten inte går att lära sig utantill.
  function nyKloss(o) {
    var topp = o.torn[o.torn.length - 1], n = o.torn.length;
    var vag = B - 2 * MARGINAL - topp.b;
    var in_ = Math.floor(o.slump() * 0.25 * vag);
    o.kloss = { b: topp.b, n: n, start: in_, riktning: n % 2 ? 1 : -1, steg: 0 };
    return o.kloss;
  }

  // Klossens vänsterkant efter k.steg steg: studsar mellan kanterna.
  function klossX(k) {
    var vag = B - 2 * MARGINAL - k.b;
    if (vag <= 0) return MARGINAL;
    var d = (k.start + fart(k.n) * k.steg * STEG) % (2 * vag);
    var pos = d <= vag ? d : 2 * vag - d;
    return k.riktning > 0 ? MARGINAL + pos : MARGINAL + vag - pos;
  }

  // Släpp klossen där den är. Ger { traff, perfekt, vaxte, bit: kapad del { x, b } | null, kloss: lagd kloss }.
  function slapp(o) {
    var k = o.kloss, topp = o.torn[o.torn.length - 1];
    var x = klossX(k), v = Math.max(x, topp.x), h = Math.min(x + k.b, topp.x + topp.b);
    o.kloss = null;
    if (h - v <= 0) { o.slut = true; return { traff: false, bit: { x: x, b: k.b } }; }
    if (Math.abs(x - topp.x) <= PERFEKT) {
      o.rad++;
      o.perfekta++;
      var lagd = { x: topp.x, b: topp.b, perfekt: true }, vaxte = false;
      if (o.rad % I_RAD === 0 && lagd.b < START_BREDD) {
        var ny = Math.min(START_BREDD, lagd.b + VAXT);
        lagd.x = Math.max(MARGINAL, Math.min(B - MARGINAL - ny, lagd.x - (ny - lagd.b) / 2));
        lagd.b = ny;
        vaxte = true;
      }
      o.torn.push(lagd);
      return { traff: true, perfekt: true, vaxte: vaxte, bit: null, kloss: lagd };
    }
    o.rad = 0;
    var kvar = { x: v, b: h - v };
    var bit = x < topp.x ? { x: x, b: topp.x - x } : { x: h, b: x + k.b - h };
    o.torn.push(kvar);
    return { traff: true, perfekt: false, bit: bit, kloss: kvar };
  }

  function vaningar(o) { return o.torn.length - 1; }
  function toppBredd(o) { return o.torn[o.torn.length - 1].b; }

  // Fler våningar är bättre, vid lika den bredaste översta klossen (0–999).
  function varde(r) { return r.vaningar * 1000 + Math.min(999, Math.round(r.bredd / START_BREDD * 999)); }
  function medalj(n) { return n >= GULD ? 'guld' : n >= SILVER ? 'silver' : n >= BRONS ? 'brons' : ''; }

  var T = { B: B, KLOSS_H: KLOSS_H, START_BREDD: START_BREDD, MARGINAL: MARGINAL, PERFEKT: PERFEKT, VAXT: VAXT, I_RAD: I_RAD,
    STEG: STEG, FORSOK: FORSOK, GULD: GULD, SILVER: SILVER, BRONS: BRONS,
    fart: fart, nyOmgang: nyOmgang, nyKloss: nyKloss, klossX: klossX, slapp: slapp,
    vaningar: vaningar, toppBredd: toppBredd, varde: varde, medalj: medalj };
  if (typeof module !== 'undefined') module.exports = T; else window.Tornet = T;
})();
