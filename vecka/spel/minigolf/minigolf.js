// Minigolf: hålen, bollen och fysiken, utan något som ritar. Laddas av index.html och av testerna (node).
// Banan är BREDD × HOJD enheter, x åt höger och y nedåt (som på skärmen). Bollen slas från hålets utslag.
// Fysiken går i fasta steg (STEG sekunder), så att samma slag alltid ger samma resultat.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var BREDD = 10, HOJD = 16;
  var R = 0.2;                // bollens radie
  var KOPP = 0.32;            // hålets radie: bollens mitt innanför och tillräckligt långsam = i
  var FANGA = 5.5;            // högsta fart (enheter/s) som trillar i, fortare rullar över
  var STEG = 1 / 240;
  var BROMS = 2.6;            // inbromsning på gräset, enheter/s²
  var SAND = 11;              // inbromsning i sanden
  var MIN_FART = 0.5, MAX_FART = 13;
  var VILA = 0.06;            // under den farten ligger bollen still
  var STUDS_VAGG = 0.72, STUDS_STOLPE = 0.85, STUDS_SNURR = 0.8;
  var SNURR_TJ = 0.12;        // snurrans halva tjocklek
  var NAV = 0.22;             // snurrans nav
  var MAX_SLAG = 6;           // efter 6 slag (straffslag inräknade) tas bollen upp och hålet räknas som 7
  var MAX_TID = 60;           // säkerhet: ett slag simuleras högst så här länge

  function rekt(x, y, b, h) { return [[x, y], [x + b, y], [x + b, y + h], [x, y + h]]; }

  // Ett hål: par, utslag (boll), kopp, kant (yttre polygonen), block (inre väggar), stolpar [x, y, r],
  // sand och vatten [x, y, bredd, höjd], snurr { x, y, l (armens längd), w (rad/s), fas }.
  // Veckans hål: samma för alla den veckan. Visas inte på skärmdumpar (Behnosh tävlar själv).
  var VECKANS = Hemlig.las('TSSpTQtWoN2BrF0WQovIpklmR/UGVH4KQXpTiwuv/bif4QItBB678RXUeO+V3oxNOAM8kLGrIkADoc0kOqrebAaqDWz07d2ctSFL+F+WEt4vBFO/1Io1Qx6KrqbrlMkK0nrwWlbXF/owH4MGLjZGJXIvZtMTS7s3u+PALC0KpecppgBFCvzdCok6919ItaX+Dlq98B5DF8EFljNG8Mp/MX4+2fFEbfaPSIAG0/RFGxC40eDXAtramaxJLBHOnJY8U+8RvT8HaMxxKR/+tFn5VQERNOpdUi2B3IHWrdhoaY7pLCOW0GXQmhBejAxRgkJmdmFwtTH4ElFEJW91KTumWM7LKtmWbBb/SI/wBA8quH1CkK53GhPeXalTQYQP/DZ6sRTSXcvOXK6V/MPLFvKS6EPu0ik1VLWExNL9Xj0mQxy5PZKamiUSQqfSkJakpf5xr8UJ1B/TfY6vR5Vye6QBrw52DeDRTbDfnPU1kpQy6ZYgQ0re5VOCESiWxjPJa5p4d9ixZpNbwAyXdWDGfxNagEsvAzYK5bsn3Z9gAJKVgtgxyqfLgvKhDVj0QlfoE4TCw45tWBOBHPTLy5HlxDljd7TvYZQl9aXYNbK37Z0WsqJVi0MPzhb4elLHqYESMBuZn/wLy9vZzrtK0VYH9xdhtEY9E7lrwdrEL3dIqnYfArKvuL62BRJHjMVK+pOf4V3go11vxOKSbXrqmT3JBzypcY4c8sgdbnB6cgwtVujZOiLJagG+np5FMMfcvZvK1ZrkSpz2kkNmbBW5NKxSgE4cRiMfkO8hb7ThlifLViFk7FgpsRRd+/v2CgAGAVa80RyF+e2QaEHLoeS2XUvikstntpDNIMR1jlDJ/AnqQj31UxKv80oHqxZO97krbNm2XxbtTZ/pChXdDPgcCcFqVT4ZSandJPNxFp9ydExsIs1XWvwES5RkqTvk9l47vzL4MsscOmNb7Lts/16AP1aZgo5w4AfaUvMId3YX93uHmW7yDG2xzKhWxLprwg+2fRDzb+M7aSs=');

  // Övningshål, två per nivå. En övningsrunda tar ett ur varje nivå.
  var OVNING = [
    [
      { id: 'o1a', namn: 'Warm-up', par: 2, boll: [5, 14], kopp: [5, 2.4],
        kant: rekt(2.6, 0.6, 4.8, 14.8), stolpar: [[5, 8, 0.45]] },
      { id: 'o1b', namn: 'Dogleg', par: 2, boll: [7.5, 13.8], kopp: [2.4, 2.9],
        kant: [[5.6, 15.4], [9.4, 15.4], [9.4, 0.6], [0.6, 0.6], [0.6, 5.2], [5.6, 5.2]] }
    ],
    [
      { id: 'o2a', namn: 'Pinball', par: 3, boll: [5, 14], kopp: [5, 2.2],
        kant: rekt(0.6, 0.6, 8.8, 14.8),
        stolpar: [[3, 11, 0.4], [7, 11, 0.4], [5, 8.2, 0.45], [3, 5.4, 0.4], [7, 5.4, 0.4]],
        sand: [[3.4, 3.2, 3.2, 1]] },
      { id: 'o2b', namn: 'U-Turn', par: 3, boll: [2.6, 14], kopp: [7.4, 13.6],
        kant: rekt(0.6, 0.6, 8.8, 14.8),
        block: [rekt(4.7, 4.4, 0.6, 11)],
        stolpar: [[7.4, 9, 0.4]],
        sand: [[6.2, 0.6, 3.2, 1.8]] }
    ],
    [
      { id: 'o3a', namn: 'Splash', par: 3, boll: [3, 14], kopp: [3, 2.2],
        kant: rekt(1, 0.6, 8, 14.8),
        vatten: [[1, 6.5, 5.2, 3]],
        snurr: { x: 6.2, y: 3.6, l: 1.5, w: -1.1, fas: 0.6 } },
      { id: 'o3b', namn: 'Island', par: 3, boll: [5, 14], kopp: [5, 2],
        kant: rekt(1, 0.6, 8, 14.8),
        vatten: [[1, 3.8, 3.5, 2], [5.5, 3.8, 3.5, 2]],
        snurr: { x: 5, y: 9.6, l: 1.6, w: 1, fas: 1.2 } }
    ]
  ];

  var ALLA = {};
  VECKANS.concat(OVNING[0], OVNING[1], OVNING[2]).forEach(function (h) { ALLA[h.id] = forbered(h); });

  // Räknar ut väggarnas sträckor en gång.
  function forbered(h) {
    h.block = h.block || []; h.stolpar = h.stolpar || []; h.sand = h.sand || []; h.vatten = h.vatten || [];
    h.vaggar = [];
    [h.kant].concat(h.block).forEach(function (p) {
      for (var i = 0; i < p.length; i++) {
        var a = p[i], b = p[(i + 1) % p.length];
        h.vaggar.push([a[0], a[1], b[0], b[1]]);
      }
    });
    return h;
  }

  function hal(id) { return ALLA[id]; }

  function ovningsRunda(slump) {
    return OVNING.map(function (niva) { return niva[Math.floor(slump() * niva.length)].id; });
  }

  function iRekt(r, x, y) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
  function iPolygon(p, x, y) {
    var inne = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
      if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) inne = !inne;
    }
    return inne;
  }
  function paBanan(h, x, y) {
    return iPolygon(h.kant, x, y) && !h.block.some(function (b) { return iPolygon(b, x, y); });
  }
  function iSand(h, x, y) { return h.sand.some(function (r) { return iRekt(r, x, y); }); }
  function iVatten(h, x, y) { return h.vatten.some(function (r) { return iRekt(r, x, y); }); }

  // Snurrans arm (genom navet) vid tiden t: [ax, ay, bx, by].
  function snurrArm(h, t) {
    var s = h.snurr, v = s.fas + s.w * t, dx = Math.cos(v) * s.l, dy = Math.sin(v) * s.l;
    return [s.x - dx, s.y - dy, s.x + dx, s.y + dy];
  }

  // Bollen mot en sträcka (med tjocklek tj) som rör sig med hastigheten u = (ux, uy) i kontaktpunkten.
  // ux/uy kan vara en funktion av kontaktpunkten (snurran). Returnerar true vid en stöt.
  function krock(b, ax, ay, bx, by, tj, e, fart) {
    var ex = bx - ax, ey = by - ay, l2 = ex * ex + ey * ey;
    var k = l2 ? Math.max(0, Math.min(1, ((b.x - ax) * ex + (b.y - ay) * ey) / l2)) : 0;
    var qx = ax + ex * k, qy = ay + ey * k;
    var dx = b.x - qx, dy = b.y - qy, d2 = dx * dx + dy * dy, min = R + tj;
    if (d2 >= min * min || d2 < 1e-12) return false;
    var d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
    b.x = qx + nx * min; b.y = qy + ny * min;
    var u = fart ? fart(qx, qy) : [0, 0];
    var rx = b.vx - u[0], ry = b.vy - u[1], vn = rx * nx + ry * ny;
    if (vn >= 0) return false;
    b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny;
    return true;
  }
  function krockCirkel(b, cx, cy, r, e) {
    var dx = b.x - cx, dy = b.y - cy, d2 = dx * dx + dy * dy, min = R + r;
    if (d2 >= min * min || d2 < 1e-12) return false;
    var d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
    b.x = cx + nx * min; b.y = cy + ny * min;
    var vn = b.vx * nx + b.vy * ny;
    if (vn >= 0) return false;
    b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny;
    return true;
  }

  // Ett steg för bollen b = { x, y, vx, vy, t }. Returnerar 'i' (i hålet), 'vatten', 'ute' eller null.
  // b.stot sätts till true om bollen studsade mot något i steget (för vibrationen).
  function steg(h, b) {
    b.t += STEG;
    b.stot = false;
    var fart = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    if (fart > 0) {
      var a = (iSand(h, b.x, b.y) ? SAND : BROMS) * STEG;
      if (fart <= a || fart < VILA) { b.vx = 0; b.vy = 0; fart = 0; }
      else { var f = (fart - a) / fart; b.vx *= f; b.vy *= f; fart -= a; }
      b.x += b.vx * STEG; b.y += b.vy * STEG;
    }
    for (var i = 0; i < h.vaggar.length; i++) {
      var v = h.vaggar[i];
      if (krock(b, v[0], v[1], v[2], v[3], 0, STUDS_VAGG)) b.stot = true;
    }
    for (i = 0; i < h.stolpar.length; i++) {
      var s = h.stolpar[i];
      if (krockCirkel(b, s[0], s[1], s[2], STUDS_STOLPE)) b.stot = true;
    }
    if (h.snurr) {
      var sn = h.snurr, arm = snurrArm(h, b.t);
      if (krock(b, arm[0], arm[1], arm[2], arm[3], SNURR_TJ, STUDS_SNURR, function (px, py) {
        return [-sn.w * (py - sn.y), sn.w * (px - sn.x)];
      })) b.stot = true;
      if (krockCirkel(b, sn.x, sn.y, NAV, STUDS_STOLPE)) b.stot = true;
    }
    fart = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    var kx = b.x - h.kopp[0], ky = b.y - h.kopp[1];
    if (kx * kx + ky * ky < KOPP * KOPP && fart < FANGA) { b.x = h.kopp[0]; b.y = h.kopp[1]; b.vx = b.vy = 0; return 'i'; }
    if (iVatten(h, b.x, b.y)) return 'vatten';
    if (!paBanan(h, b.x, b.y)) return 'ute';
    return null;
  }

  function fartForKraft(kraft) { return MIN_FART + Math.max(0, Math.min(1, kraft)) * (MAX_FART - MIN_FART); }

  // Startar ett slag: vinkel i radianer (0 = åt höger, π/2 = nedåt), kraft 0–1.
  function sla(fran, vinkel, kraft) {
    var f = fartForKraft(kraft);
    return { x: fran.x, y: fran.y, t: fran.t, vx: Math.cos(vinkel) * f, vy: Math.sin(vinkel) * f };
  }
  function stilla(b) { return b.vx === 0 && b.vy === 0; }

  // Kör ett helt slag. Returnerar { utfall: 'i' | 'vatten' | 'ute' | 'stilla', x, y, t }.
  function korSlag(h, fran, vinkel, kraft) {
    var b = sla(fran, vinkel, kraft), slut = fran.t + MAX_TID;
    while (b.t < slut) {
      var u = steg(h, b);
      if (u) return { utfall: u, x: b.x, y: b.y, t: b.t };
      if (stilla(b)) return { utfall: 'stilla', x: b.x, y: b.y, t: b.t };
    }
    return { utfall: 'stilla', x: b.x, y: b.y, t: b.t };
  }

  // Hålets poäng: antal slag, eller MAX_SLAG + 1 om bollen togs upp.
  function halPoang(slag, i) { return i ? slag : MAX_SLAG + 1; }

  var M = {
    BREDD: BREDD, HOJD: HOJD, R: R, KOPP: KOPP, STEG: STEG, MAX_SLAG: MAX_SLAG, NAV: NAV, SNURR_TJ: SNURR_TJ,
    VECKANS: VECKANS.map(function (h) { return h.id; }), OVNING: OVNING,
    hal: hal, ovningsRunda: ovningsRunda, steg: steg, sla: sla, stilla: stilla, korSlag: korSlag,
    snurrArm: snurrArm, halPoang: halPoang, paBanan: paBanan, iVatten: iVatten, iSand: iSand,
    par: function (ids) { return ids.reduce(function (s, id) { return s + ALLA[id].par; }, 0); }
  };
  if (typeof module === 'object' && module.exports) module.exports = M; else rot.Minigolf = M;
})(this);
