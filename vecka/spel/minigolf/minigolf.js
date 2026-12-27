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
  var BROMS_BACKE = 0.9;      // inbromsning i en backe (mindre än alla backar, så att bollen alltid rullar nedför)
  var MIN_FART = 0.5, MAX_FART = 13;
  var VILA = 0.06;            // under den farten ligger bollen still
  var STUDS_VAGG = 0.72, STUDS_STOLPE = 0.85, STUDS_SNURR = 0.8;
  var SNURR_TJ = 0.12;        // snurrans halva tjocklek
  var NAV = 0.22;             // snurrans nav
  var OVER_PAR = 3;           // efter par + 3 slag (straffslag inräknade) tas bollen upp och hålet räknas som par + 4
  var STUDS_KLOSS = 1.3;      // studsklossar ger bollen mer fart än den hade
  var TUNNEL_R = 0.42;        // tunnelns öppning: bollens mitt innanför = in i tunneln
  var TUNNEL_MIN = 1.6;       // så fort kommer bollen åtminstone ut ur tunneln
  var MAX_TID = 60;           // säkerhet: ett slag simuleras högst så här länge

  function rekt(x, y, b, h) { return [[x, y], [x + b, y], [x + b, y + h], [x, y + h]]; }

  // Ett hål: par, utslag (boll), kopp, kant (yttre polygonen), block (inre väggar), stolpar [x, y, r],
  // sand och vatten [x, y, bredd, höjd], backar [x, y, bredd, höjd, ax, ay] (lutning: acceleration nedför,
  // större än BROMS_BACKE så att bollen alltid rullar nedför, även när den har stannat), snurror [{ x, y, l (armens längd), w (rad/s), fas }]
  // (snurr = en enda snurra, som i de första hålen). Nytt: hojd (hålets längd, standard 16, kameran följer bollen),
  // stolpar med ett fjärde tal 1 är studsklossar (STUDS_KLOSS), tunnlar [{ in: [x, y], ut: [x, y, vinkel] }],
  // flottar [{ x, y, b, h, ax, ay, period, fas }] (flyter fram och tillbaka ax/ay från x/y, bär bollen, skyddar mot vattnet).
  // Veckans hål: samma för alla den veckan. Visas inte på skärmdumpar (Behnosh tävlar själv).
  var VECKANS = Hemlig.las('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');

  // Övningshål, två per nivå, svårare för varje nivå. En övningsrunda tar ett ur varje nivå.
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
        stolpar: [[3, 11, 0.4, 1], [7, 11, 0.4, 1], [5, 8.2, 0.45], [3, 5.4, 0.4], [7, 5.4, 0.4]],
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
      { id: 'o3b', namn: 'Gatehouse', par: 3, boll: [2.4, 14], kopp: [2.4, 2.6],
        kant: rekt(0.6, 0.6, 8.8, 14.8),
        block: [rekt(0.6, 7, 7, 0.6), rekt(8.6, 7, 0.8, 0.6)],
        stolpar: [[7.2, 11, 0.4, 1]],
        sand: [[0.6, 9.6, 3, 1.6]] }
    ],
    [
      { id: 'o4a', namn: 'Hill', par: 3, hojd: 20, boll: [2.5, 18], kopp: [7.5, 2.5],
        kant: rekt(1, 0.6, 8, 18.8), stolpar: [[5, 4, 0.4], [6.5, 14, 0.4, 1]],
        backar: [[1, 7, 8, 4, -2, 0]] },
      { id: 'o4b', namn: 'Moat', par: 4, hojd: 20, boll: [5, 18], kopp: [5, 6],
        kant: rekt(0.6, 0.6, 8.8, 18.8),
        stolpar: [[3, 13, 0.4, 1], [7, 13, 0.4, 1]],
        vatten: [[2.4, 3.4, 1.8, 0.8], [5.8, 3.4, 1.8, 0.8], [2.4, 3.4, 0.8, 5.2], [6.8, 3.4, 0.8, 5.2], [2.4, 7.8, 5.2, 0.8]] }
    ],
    [
      { id: 'o5a', namn: 'Mill Run', par: 4, hojd: 24, boll: [5, 22.4], kopp: [5, 3],
        kant: rekt(2, 0.6, 6, 22.8),
        snurror: [{ x: 5, y: 17, l: 1.8, w: 1.2, fas: 0 }, { x: 5, y: 10, l: 1.8, w: -1.4, fas: 0.8 }] },
      { id: 'o5b', namn: 'Ferry', par: 4, hojd: 24, boll: [5, 22], kopp: [5, 3],
        kant: rekt(0.6, 0.6, 8.8, 22.8),
        vatten: [[0.6, 9, 8.8, 5]],
        flottar: [{ x: 3.5, y: 9, b: 3, h: 5, ax: 2.4, ay: 0, period: 6, fas: 0 }],
        stolpar: [[3, 6, 0.4, 1], [7, 6, 0.4, 1]] }
    ],
    [
      { id: 'o6a', namn: 'Slalom Hill', par: 5, hojd: 32, boll: [2, 30.4], kopp: [2.2, 2.4],
        kant: rekt(1, 0.6, 8, 30.8),
        block: [rekt(1, 26, 5.2, 0.5), rekt(3.8, 21, 5.2, 0.5), rekt(1, 16, 5.2, 0.5), rekt(3.8, 11, 5.2, 0.5), rekt(1, 6, 5.2, 0.5)],
        backar: [[1, 16.5, 8, 4.5, 0, 1.6], [1, 6.5, 8, 4.5, 1.4, 0]] },
      { id: 'o6b', namn: 'Long Way', par: 5, hojd: 32, boll: [2.6, 2.2], kopp: [7.4, 2.4],
        kant: rekt(0.6, 0.6, 8.8, 30.8),
        block: [rekt(4.7, 0.6, 0.6, 26)],
        vatten: [[0.6, 8, 2.4, 1.4], [2.6, 14, 2.1, 1.4], [0.6, 20, 2.4, 1.4]],
        snurr: { x: 5, y: 29.4, l: 1.5, w: 1.3, fas: 0 },
        backar: [[5.3, 6, 4.1, 14, 0, 1.4]],
        tunnlar: [{ in: [3.6, 11.5], ut: [7.4, 17, -Math.PI / 2] }] }
    ]
  ];


  var ALLA = {};
  [].concat.apply(VECKANS, OVNING).forEach(function (h) { ALLA[h.id] = forbered(h); });

  // Räknar ut väggarnas sträckor en gång.
  function forbered(h) {
    h.block = h.block || []; h.stolpar = h.stolpar || []; h.sand = h.sand || []; h.vatten = h.vatten || [];
    h.backar = h.backar || []; h.tunnlar = h.tunnlar || []; h.flottar = h.flottar || [];
    h.hojd = h.hojd || HOJD;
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
  // Flottens rektangel vid tiden t.
  function flotte(f, t) {
    var k = Math.sin(2 * Math.PI * t / f.period + (f.fas || 0));
    return [f.x + f.ax * k, f.y + f.ay * k, f.b, f.h];
  }
  function paFlotte(h, x, y, t) { return h.flottar.some(function (f) { return iRekt(flotte(f, t), x, y); }); }

  function steg(h, b) {
    // En boll på en flotte följer med den.
    for (var fi = 0; fi < h.flottar.length; fi++) {
      var fore = flotte(h.flottar[fi], b.t), efter = flotte(h.flottar[fi], b.t + STEG);
      if (iRekt(fore, b.x, b.y)) { b.x += efter[0] - fore[0]; b.y += efter[1] - fore[1]; break; }
    }
    b.t += STEG;
    b.stot = false;
    var fart = Math.sqrt(b.vx * b.vx + b.vy * b.vy), backe = null, x0 = b.x, y0 = b.y, vilade = fart === 0;
    for (var j = 0; j < h.backar.length; j++) if (iRekt(h.backar[j], b.x, b.y)) { backe = h.backar[j]; break; }
    if (fart > 0 || backe) {
      var a = (iSand(h, b.x, b.y) ? SAND : backe ? BROMS_BACKE : BROMS) * STEG;
      if (fart > 0) {
        if (fart <= a || (!backe && fart < VILA)) { b.vx = 0; b.vy = 0; fart = 0; }
        else { var f = (fart - a) / fart; b.vx *= f; b.vy *= f; fart -= a; }
      }
      // En backe drar alltid i bollen, även när den har stannat: den rullar nedför tills den är nere
      // eller ligger an mot en vägg.
      if (backe) { b.vx += backe[4] * STEG; b.vy += backe[5] * STEG; }
      b.x += b.vx * STEG; b.y += b.vy * STEG;
    }
    for (var i = 0; i < h.vaggar.length; i++) {
      var v = h.vaggar[i];
      if (krock(b, v[0], v[1], v[2], v[3], 0, STUDS_VAGG)) b.stot = true;
    }
    for (i = 0; i < h.stolpar.length; i++) {
      var s = h.stolpar[i];
      if (krockCirkel(b, s[0], s[1], s[2], s[3] ? STUDS_KLOSS : STUDS_STOLPE)) b.stot = s[3] ? 2 : true;
    }
    // Tunnlar: bollen går in i öppningen och kommer ut i andra änden, åt tunnelns håll.
    for (i = 0; i < h.tunnlar.length; i++) {
      var tu = h.tunnlar[i], tx = b.x - tu.in[0], ty = b.y - tu.in[1];
      if ((b.vx || b.vy) && tx * tx + ty * ty < TUNNEL_R * TUNNEL_R) {
        var tf = Math.max(TUNNEL_MIN, Math.sqrt(b.vx * b.vx + b.vy * b.vy));
        b.x = tu.ut[0] + Math.cos(tu.ut[2]) * (TUNNEL_R + 0.05); b.y = tu.ut[1] + Math.sin(tu.ut[2]) * (TUNNEL_R + 0.05);
        b.vx = Math.cos(tu.ut[2]) * tf; b.vy = Math.sin(tu.ut[2]) * tf;
        b.tunnel = true;
        break;
      }
    }
    for (i = 0; i < h.snurror.length; i++) {
      var sn = h.snurror[i], arm = snurrArm(sn, b.t);
      if (krock(b, arm[0], arm[1], arm[2], arm[3], SNURR_TJ, STUDS_SNURR, snurrFart(sn))) b.stot = true;
      if (krockCirkel(b, sn.x, sn.y, NAV, STUDS_STOLPE)) b.stot = true;
    }
    fart = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    // I en backe: ligger bollen an mot något och kommer ingenstans har den stannat.
    var flytt2 = (b.x - x0) * (b.x - x0) + (b.y - y0) * (b.y - y0), drag = backe ? Math.sqrt(backe[4] * backe[4] + backe[5] * backe[5]) * STEG * STEG : 0;
    if (backe && fart < VILA && (vilade || b.stot) && flytt2 < 0.25 * drag * drag) {
      if (vilade) { b.x = x0; b.y = y0; b.stot = false; }
      b.vx = 0; b.vy = 0; fart = 0;
    }
    var kx = b.x - h.kopp[0], ky = b.y - h.kopp[1];
    if (kx * kx + ky * ky < KOPP * KOPP && fart < FANGA) { b.x = h.kopp[0]; b.y = h.kopp[1]; b.vx = b.vy = 0; return 'i'; }
    if (iVatten(h, b.x, b.y) && !paFlotte(h, b.x, b.y, b.t)) return 'vatten';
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

  // Hålets poäng: antal slag, eller par + 4 om bollen togs upp.
  function maxSlag(h) { return h.par + OVER_PAR; }
  function halPoang(h, slag, i) { return i ? slag : maxSlag(h) + 1; }

  var M = {
    BREDD: BREDD, HOJD: HOJD, R: R, KOPP: KOPP, STEG: STEG, maxSlag: maxSlag, TUNNEL_R: TUNNEL_R, flotte: flotte, paFlotte: paFlotte, NAV: NAV, SNURR_TJ: SNURR_TJ,
    VECKANS: VECKANS.map(function (h) { return h.id; }), OVNING: OVNING,
    hal: hal, ovningsRunda: ovningsRunda, steg: steg, sla: sla, stilla: stilla, korSlag: korSlag,
    snurrArm: snurrArm, halPoang: halPoang, paBanan: paBanan, iVatten: iVatten, iSand: iSand,
    par: function (ids) { return ids.reduce(function (s, id) { return s + ALLA[id].par; }, 0); }
  };
  if (typeof module === 'object' && module.exports) module.exports = M; else rot.Minigolf = M;
})(this);
