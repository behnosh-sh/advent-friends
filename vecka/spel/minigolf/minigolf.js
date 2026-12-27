// Minigolf: hålen, bollen och fysiken, utan något som ritar. Laddas av index.html och av testerna (node).
// Banan är BREDD × HOJD enheter, x åt höger och y nedåt (som på skärmen). Bollen slas från hålets utslag.
// Fysiken går i fasta steg (STEG sekunder), så att samma slag alltid ger samma resultat.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var BREDD = 10, HOJD = 16;
  var R = 0.2;                // bollens radie
  var KOPP = 0.3;             // hålets radie: bollens mitt innanför och tillräckligt långsam = i
  var FANGA = 4.5;            // högsta fart (enheter/s) som trillar i, fortare rullar över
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
  // sand och vatten [x, y, bredd, höjd], backar [x, y, bredd, höjd, ax, ay] (lutning: acceleration nedför,
  // mindre än BROMS så att en boll som ligger still blir liggande), snurror [{ x, y, l (armens längd), w (rad/s), fas }]
  // (snurr = en enda snurra, som i de första hålen).
  // Veckans hål: samma för alla den veckan. Visas inte på skärmdumpar (Behnosh tävlar själv).
  var VECKANS = Hemlig.las('TSSpTQtWoN2BrF0WQovIpklmR/UIVXxQYngfwwvzvrrcqRM7FFD2/xaaLpadqY9XUAMvyPDjD04bkZV6cqTWGQXZF2Ktooq1uzl7wgHMBshEcVXMzv09WASSw6SG/ctlx2XxWFO/FZVZHewaNS5YSWtaa6B6S6x75dGPHDYeypBCuBguCpbdCopL6ypJxMniAhyUsykEWoIWgllA7r96M3A83uxacpjnOYYgzKNSXEDHx5mYHszajuwcHFO3n5pbHrcosTBGJYoOWGCi91ivAF5Nd/oQBBr40/bcr9t3d5iAXVzRnXfB20FkzABZ9St7bAxyoXavUhFKKxoWNTihWsvJLNnnSgOqXsqkCANV4hRZkrg1SkueS85dTtxE6lYq71/ELLSSH77bqZSMFqqm33T8xkQrS7CGx7uMKSljH1XwJpH4ljAZVay2hY328bw0vdFg0gOmfYysUJoWbsYBuANjBPfeKaWxieoxkJI+/ptEVijX8lyXGSSByzO4HIg0LZvjPZ9Wom71fHfJah5Njy86YTt5jbtIqJoTGuWUgt9A09LDlf+0AU//JkKKE5PP1oIeTBWdafHJyJPh0zgHE9D6et5oo/CRbfnIiuoW3rlCklgV2QyVeDrL2pllPBud7uFj3MfB0qBXvTIS7F054xsmENsJyM3LXmw9q3QYALGtu9rSQQcFl5UX4ZCErlf70iJcia2POy+kvjXVQWubRtcQkYlGJmJ4YyERCOiQaGCPKlSJqYxRXd7BoJ25zZS9C9jbnCIKdQikKLo7gF5ZExA2nvcMVfG5w2ffMVZk5VovsxUu4Yz4CAUfG0zXoBqY977EJR73juqucHGuypknooanVcF1jVDN/Bf1XSLrTXmv8zNB61oQsvhrYtDDFRinQZOBexuGXbZFS4UnBXABKMPBO+t/UIxmc05pINwEZqN9Rop8sXeIpURsrXWvJaxjYHIKruxw7BHUZk7D58YkokGDNqBSOCxe9zuH0z6uGXuml6gOmvg0zBeLLk3neeEbOFQOsqV/SExzpC8MgInZYZfP7PWyA/tJUKKhvVoYHiCCUteXuGNcf5y35Dlb2hof69bGaRT9AtvcTnXNM5I0mMsredBp+YgQrtMg85Zy3+iJ48Kd7iwNlxjrBgb1+haSpJ//OApIgfrNmb2qG6wNonX6qRlOcGKu6Y5aM5MianyJAn8tqAVW0qGnb9OtJ0dK+ULLp7xqNaLHIXskobAChamqQByu7tHCMUQ5iejOggn2mPskgWeu52uSsqBsIYkR0nWvGelW8gc/848T2YUjAb+iNZ8VkBSHEE/c4ZN0E8wU6TCOazSnDVwHJGJVQq5ZMVGlsKrbug5HlGrhn3jzmYA8W0RXhs6lQAq27PknYWNPHq9H8/etZ0LEfp05jGg5KVmGs7PYgoi6PgTqVMlDWBcgOVme8GNpEn/N5WvIQXw0GqLwT4YYIlo6HOqGvF1XhT/9+IXeXg0FFP1dc6lkBKQyI7k0rOW1RjGJg27DhHJVXsBODfcJQ1MxcChhpR3KJj8jYTYJPXgi+TWwq/oixAp7/Yoh9Tp3PA==');

  // Övningshål, två per nivå, svårare för varje nivå. En övningsrunda tar ett ur varje nivå.
  var OVNING = [
    [
      { id: 'o2a', namn: 'Pinball', par: 3, boll: [5, 14], kopp: [5, 2.2],
        kant: rekt(0.6, 0.6, 8.8, 14.8),
        stolpar: [[3, 11, 0.4], [7, 11, 0.4], [5, 8.2, 0.45], [3, 5.4, 0.4], [7, 5.4, 0.4]],
        sand: [[3.4, 3.2, 3.2, 1]] },
      { id: 'o4a', namn: 'Hill', par: 3, boll: [2.5, 14], kopp: [7.5, 2.5],
        kant: rekt(1, 0.6, 8, 14.8), stolpar: [[5, 4, 0.4]],
        backar: [[1, 6, 8, 3, -2, 0]] }
    ],
    [
      { id: 'o3a', namn: 'Splash', par: 3, boll: [3, 14], kopp: [3, 2.2],
        kant: rekt(1, 0.6, 8, 14.8),
        vatten: [[1, 6.5, 5.2, 3]],
        snurr: { x: 6.2, y: 3.6, l: 1.5, w: -1.1, fas: 0.6 } },
      { id: 'o5b', namn: 'Moat', par: 3, boll: [5, 14], kopp: [5, 4],
        kant: rekt(0.6, 0.6, 8.8, 14.8),
        stolpar: [[3, 10, 0.4], [7, 10, 0.4]],
        vatten: [[2.4, 1.6, 5.2, 0.8], [2.4, 1.6, 0.8, 5], [6.8, 1.6, 0.8, 5], [2.4, 5.8, 1.8, 0.8], [5.8, 5.8, 1.8, 0.8]] }
    ],
    [
      { id: 'o6a', namn: 'Slalom Hill', par: 4, boll: [2, 14.2], kopp: [2.2, 1.8],
        kant: rekt(1, 0.6, 8, 14.8),
        block: [rekt(1, 11, 5.2, 0.5), rekt(3.8, 7, 5.2, 0.5), rekt(1, 3.4, 5.2, 0.5)],
        backar: [[1, 7.5, 8, 3.5, 0, 1.6]] },
      { id: 'o6b', namn: 'Long Way', par: 4, boll: [2.6, 2.2], kopp: [7.4, 2.2],
        kant: rekt(0.6, 0.6, 8.8, 14.8),
        block: [rekt(4.7, 0.6, 0.6, 10.4)],
        vatten: [[0.6, 6, 2.4, 1.4], [2.6, 9, 2.1, 1.2]],
        snurr: { x: 5, y: 13.2, l: 1.5, w: 1.3, fas: 0 },
        backar: [[5.3, 3.5, 4.1, 6, 0, 1.4]] }
    ]
  ];

  var ALLA = {};
  [].concat.apply(VECKANS, OVNING).forEach(function (h) { ALLA[h.id] = forbered(h); });

  // Räknar ut väggarnas sträckor en gång.
  function forbered(h) {
    h.block = h.block || []; h.stolpar = h.stolpar || []; h.sand = h.sand || []; h.vatten = h.vatten || [];
    h.backar = h.backar || [];
    h.snurror = h.snurror || (h.snurr ? [h.snurr] : []);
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
  function snurrArm(s, t) {
    var v = s.fas + s.w * t, dx = Math.cos(v) * s.l, dy = Math.sin(v) * s.l;
    return [s.x - dx, s.y - dy, s.x + dx, s.y + dy];
  }

  function snurrFart(sn) { return function (px, py) { return [-sn.w * (py - sn.y), sn.w * (px - sn.x)]; }; }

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
      else {
        var f = (fart - a) / fart; b.vx *= f; b.vy *= f; fart -= a;
        // Lutningar drar bara i en boll som rullar.
        for (var j = 0; j < h.backar.length; j++) {
          var bk = h.backar[j];
          if (iRekt(bk, b.x, b.y)) { b.vx += bk[4] * STEG; b.vy += bk[5] * STEG; }
        }
      }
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
    for (i = 0; i < h.snurror.length; i++) {
      var sn = h.snurror[i], arm = snurrArm(sn, b.t);
      if (krock(b, arm[0], arm[1], arm[2], arm[3], SNURR_TJ, STUDS_SNURR, snurrFart(sn))) b.stot = true;
      if (krockCirkel(b, sn.x, sn.y, NAV, STUDS_STOLPE)) b.stot = true;
    }
    fart = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    var kx = b.x - h.kopp[0], ky = b.y - h.kopp[1];
    if (kx * kx + ky * ky < KOPP * KOPP && fart < FANGA) { b.x = h.kopp[0]; b.y = h.kopp[1]; b.vx = b.vy = 0; return 'i'; }
    if (iVatten(h, b.x, b.y)) return 'vatten';
    if (!paBanan(h, b.x, b.y)) return 'ute';
    return null;
  }

  // Kraften styr hur långt bollen rullar på plant gräs (sträckan växer med farten i kvadrat),
  // så att dubbelt så långt drag ger ungefär dubbelt så lång rullning.
  function fartForKraft(kraft) {
    kraft = Math.max(0, Math.min(1, kraft));
    return Math.sqrt(MIN_FART * MIN_FART + kraft * (MAX_FART * MAX_FART - MIN_FART * MIN_FART));
  }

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
