// Seven Pieces (Sju bitar): bitarna, figurerna och logiken, utan något som ritar.
// Laddas av index.html och av ritverktyget/testerna (node).
//
// Enhet: de små trianglarnas kateter är 1. Då är
//   stor triangel: kateter 2 (två st), mellantriangel: kateter √2, liten triangel: kateter 1 (två st),
//   kvadrat: sida 1, parallellogram: sidor 1 och √2. Allt tillsammans har ytan 8.
// Ett läge för en bit är { k, f, x, y }: först speglas biten i y-axeln om f = 1, sedan vrids den k·45° moturs
// (y uppåt i matematiken, men allt ritas med y nedåt, så det blir medurs på skärmen), sist flyttas den (x, y).
// En figur är { namn, niva, bitar: [7 lägen i ordningen i BITAR] }: siluetten är bitarna i lösningen, utan inre linjer.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  var R = Math.SQRT2;
  var BITAR = [
    { namn: 'Large triangle', typ: 'stor', horn: [[0, 0], [2, 0], [0, 2]] },
    { namn: 'Large triangle', typ: 'stor', horn: [[0, 0], [2, 0], [0, 2]] },
    { namn: 'Medium triangle', typ: 'mellan', horn: [[0, 0], [R, 0], [0, R]] },
    { namn: 'Small triangle', typ: 'liten', horn: [[0, 0], [1, 0], [0, 1]] },
    { namn: 'Small triangle', typ: 'liten', horn: [[0, 0], [1, 0], [0, 1]] },
    { namn: 'Square', typ: 'kvadrat', horn: [[0, 0], [1, 0], [1, 1], [0, 1]] },
    { namn: 'Parallelogram', typ: 'parallellogram', horn: [[0, 0], [1, 0], [2, 1], [1, 1]] }
  ];
  var NIVAER = ['Easy', 'Medium', 'Hard'];

  // Hörnen för en bit i ett läge.
  function horn(i, l) {
    var a = l.k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
    return BITAR[i].horn.map(function (p) {
      var x = l.f ? -p[0] : p[0], y = p[1];
      return [c * x - s * y + l.x, s * x + c * y + l.y];
    });
  }
  function mitt(i, l) {
    var h = horn(i, l), x = 0, y = 0;
    h.forEach(function (p) { x += p[0]; y += p[1]; });
    return [x / h.length, y / h.length];
  }
  // Vrid biten 45° (åt = 1 eller -1) kring sin mittpunkt.
  function vrid(i, l, at) {
    var m = mitt(i, l), ny = { k: ((l.k + (at || 1)) % 8 + 8) % 8, f: l.f, x: 0, y: 0 }, m2 = mitt(i, ny);
    ny.x = m[0] - m2[0]; ny.y = m[1] - m2[1];
    return ny;
  }
  // Spegla biten (bara parallellogrammet ändrar form) kring sin mittpunkt.
  function vand(i, l) {
    var m = mitt(i, l), ny = { k: (8 - l.k) % 8, f: l.f ? 0 : 1, x: 0, y: 0 }, m2 = mitt(i, ny);
    ny.x = m[0] - m2[0]; ny.y = m[1] - m2[1];
    return ny;
  }
  function flytta(l, dx, dy) { return { k: l.k, f: l.f, x: l.x + dx, y: l.y + dy }; }

  function iPolygon(x, y, h) {
    var inne = false;
    for (var i = 0, j = h.length - 1; i < h.length; j = i++) {
      var xi = h[i][0], yi = h[i][1], xj = h[j][0], yj = h[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inne = !inne;
    }
    return inne;
  }
  function ram(polygoner) {
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    polygoner.forEach(function (h) { h.forEach(function (p) {
      b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]);
    }); });
    return b;
  }
  function figurPolygoner(fig) { return fig.bitar.map(function (l, i) { return horn(i, l); }); }

  // Hur väl bitarna täcker figuren: provpunkter i ett tätt rutnät (lite snett, så att inga hamnar på kanterna).
  // fel = punkter där antalet bitar inte är 1 innanför siluetten eller inte 0 utanför, delat med siluettens punkter.
  var STEG = 0.05;
  function tackning(fig, lagen) {
    var sil = figurPolygoner(fig), bit = lagen.map(function (l, i) { return l ? horn(i, l) : null; });
    var b = ram(sil.concat(bit.filter(Boolean)));
    var inne = 0, fel = 0;
    for (var y = b[1] + STEG * 0.37; y < b[3]; y += STEG) {
      for (var x = b[0] + STEG * 0.61; x < b[2]; x += STEG) {
        var s = sil.some(function (h) { return iPolygon(x, y, h); });
        var n = 0;
        for (var i = 0; i < bit.length; i++) if (bit[i] && iPolygon(x, y, bit[i])) n++;
        if (s) inne++;
        if (s ? n !== 1 : n !== 0) fel++;
      }
    }
    return { inne: inne, fel: fel, andel: inne ? fel / inne : 1 };
  }
  // Klar när alla sju bitarna ligger på figuren och täcker den (snäppningen gör det exakt, toleransen tar bara avrundning).
  function arKlar(fig, lagen) {
    if (lagen.some(function (l) { return !l; })) return false;
    return tackning(fig, lagen).andel < 0.004;
  }

  function lika(a, b) { return Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6; }
  // Samma form på samma ställe (oavsett hur hornen är numrerade).
  function sammaPlats(i, l, j, m) {
    if (BITAR[i].typ !== BITAR[j].typ) return false;
    var a = horn(i, l), b = horn(j, m);
    return a.every(function (p) { return b.some(function (q) { return lika(p, q); }); });
  }
  // Vilka bitar som ligger rätt (enligt lösningen, de två stora och två små trianglarna får byta plats).
  // Svar: för varje bit index i lösningen eller -1.
  function ratt(fig, lagen) {
    var tagen = {}, ut = [];
    lagen.forEach(function (l, i) {
      ut[i] = -1;
      if (!l) return;
      for (var j = 0; j < 7; j++) {
        if (!tagen[j] && sammaPlats(i, l, j, fig.bitar[j])) { tagen[j] = 1; ut[i] = j; return; }
      }
    });
    return ut;
  }

  // Snäppning: när en bit släpps flyttas den så att ett av dess horn hamnar på närmaste horn i figuren eller på en
  // annan bit, om det finns ett inom avståndet. Figurens horn är alla horn i lösningen (de syns inte, men det gör
  // att man kan lägga en bit mitt inne i figuren). Vridningen är alltid ett helt antal 45°.
  function snappa(fig, lagen, i, l, avstand) {
    var punkter = [];
    figurPolygoner(fig).forEach(function (h) { h.forEach(function (p) { punkter.push(p); }); });
    lagen.forEach(function (m, j) { if (m && j !== i) horn(j, m).forEach(function (p) { punkter.push(p); }); });
    var h = horn(i, l), bast = null, bastD = avstand;
    h.forEach(function (p) {
      punkter.forEach(function (q) {
        var d = Math.hypot(q[0] - p[0], q[1] - p[1]);
        if (d < bastD - 1e-9) { bastD = d; bast = [q[0] - p[0], q[1] - p[1]]; }
      });
    });
    return bast ? flytta(l, bast[0], bast[1]) : l;
  }

  // Några kontroller av en figur: sju bitar, ingen överlappar, allt hänger ihop. Används av ritverktyget och testerna.
  function kontrollera(fig) {
    var fel = [];
    if (!fig.bitar || fig.bitar.length !== 7) return ['inte sju bitar'];
    var sil = figurPolygoner(fig), b = ram(sil), punkter = 0, dubbel = 0;
    for (var y = b[1] + STEG * 0.37; y < b[3]; y += STEG) {
      for (var x = b[0] + STEG * 0.61; x < b[2]; x += STEG) {
        var n = 0;
        sil.forEach(function (h) { if (iPolygon(x, y, h)) n++; });
        if (n) punkter++;
        if (n > 1) dubbel++;
      }
    }
    if (dubbel > punkter * 0.002) fel.push('bitar överlappar');
    var yta = punkter * STEG * STEG;
    if (Math.abs(yta - 8) > 0.15) fel.push('ytan är ' + yta.toFixed(2));
    // Hänger ihop: varje bit delar minst en kantbit (inte bara ett horn) med någon annan, i en enda grupp.
    var grupp = [0], kvar = [1, 2, 3, 4, 5, 6];
    function rorKant(a, c) {
      for (var p = 0; p < a.length; p++) {
        var p1 = a[p], p2 = a[(p + 1) % a.length];
        for (var q = 0; q < c.length; q++) {
          var q1 = c[q], q2 = c[(q + 1) % c.length];
          // Parallella och på samma linje, med överlapp längre än 0.
          var dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy);
          var ex = q2[0] - q1[0], ey = q2[1] - q1[1];
          if (Math.abs(dx * ey - dy * ex) > 1e-6) continue;
          if (Math.abs(dx * (q1[1] - p1[1]) - dy * (q1[0] - p1[0])) / L > 1e-6) continue;
          var t1 = ((q1[0] - p1[0]) * dx + (q1[1] - p1[1]) * dy) / L, t2 = ((q2[0] - p1[0]) * dx + (q2[1] - p1[1]) * dy) / L;
          if (Math.min(L, Math.max(t1, t2)) - Math.max(0, Math.min(t1, t2)) > 0.05) return true;
        }
      }
      return false;
    }
    var andrat = true;
    while (andrat) {
      andrat = false;
      for (var k = kvar.length - 1; k >= 0; k--) {
        if (grupp.some(function (g) { return rorKant(sil[g], sil[kvar[k]]); })) { grupp.push(kvar[k]); kvar.splice(k, 1); andrat = true; }
      }
    }
    if (kvar.length) fel.push('hänger inte ihop');
    return fel;
  }

  // Flytta figuren så att dess ram börjar i (0, 0). Lagras så, så att sidan kan placera den fritt.
  function normalisera(fig) {
    var b = ram(figurPolygoner(fig));
    return { namn: fig.namn, niva: fig.niva, bitar: fig.bitar.map(function (l) { return flytta(l, -b[0], -b[1]); }) };
  }
  function storlek(fig) { var b = ram(figurPolygoner(fig)); return [b[2] - b[0], b[3] - b[1]]; }

  // Avrundat, så att figurerna blir korta i koden: x och y skrivs som a + b·√2/2 med heltal a, b
  // (alla horn i en figur ligger på sådana punkter när bitarna har 45°-vridningar och kant mot kant).
  function packa(fig) {
    return [fig.namn, fig.niva, fig.bitar.map(function (l) {
      return [l.k, l.f, tal(l.x), tal(l.y)];
    })];
  }
  function tal(v) {
    var s = Math.SQRT1_2;
    for (var b = -40; b <= 40; b++) { var a = 2 * (v - b * s); if (Math.abs(a - Math.round(a)) < 1e-6) return [Math.round(a) / 2, b]; }
    throw new Error('punkten ' + v + ' ligger inte på a + b·√2/2');
  }
  function packaUpp(p) {
    var s = Math.SQRT1_2;
    return { namn: p[0], niva: p[1], bitar: p[2].map(function (l) { return { k: l[0], f: l[1], x: l[2][0] + l[2][1] * s, y: l[3][0] + l[3][1] * s }; }) };
  }

  // Övningsfigurer: sex per nivå. En övningsrunda tar en ur varje nivå. De är inte veckans.
  var OVNING = [
    // OVNING-START
    ["Walker",0,[[6,0,[4,-2],[4,1]],[2,1,[2,0],[4,1]],[5,0,[3,-1],[3,0]],[7,0,[4,-2],[2,1]],[1,1,[2,0],[2,1]],[6,0,[2.5,-1],[1,0]],[0,0,[2,-1],[1,0]]]],
    ["Rocket",0,[[3,0,[2,2],[2,3]],[5,1,[0,0],[2,3]],[5,0,[1,1],[3,0]],[7,0,[2,0],[2,1]],[1,1,[0,2],[2,1]],[4,0,[1.5,1],[2,0]],[0,1,[2,1],[0,0]]]],
    ["Hourglass",0,[[2,0,[5,0],[0,0]],[0,0,[0,0],[0,0]],[5,0,[2.5,0],[2,2]],[3,0,[3,1],[0,1]],[5,1,[2,-1],[0,1]],[2,0,[3,0],[-1,2]],[0,0,[1.5,0],[0,2]]]],
    ["Runner",0,[[7,0,[1,2],[3,0]],[1,1,[1,2],[3,0]],[5,0,[1,2],[3,0]],[6,0,[1,4],[4,-2]],[2,1,[1,0],[4,-2]],[2,0,[1.5,2],[0,0]],[4,0,[2,2],[2,0]]]],
    ["Airplane",0,[[1,0,[0,6],[0,1]],[1,0,[0,2],[0,1]],[5,0,[0,4],[0,3]],[7,0,[0,6],[0,1]],[1,1,[0,2],[0,1]],[6,0,[-0.5,4],[2,3]],[4,1,[-1,4],[1,3]]]],
    ["Goblet",1,[[3,0,[2,4],[0,2]],[5,1,[0,0],[0,2]],[1,0,[1,2],[-1,4]],[7,0,[2,1],[0,3]],[1,1,[0,3],[0,3]],[6,0,[0.5,2],[1,4]],[0,0,[0,2],[1,4]]]],
    ["Doll",1,[[3,0,[1,4],[2,2]],[5,1,[0,0],[2,2]],[5,0,[0.5,2],[2,0]],[1,0,[0.5,3],[2,-1]],[1,0,[0.5,1],[2,-1]],[4,0,[1,2],[3,0]],[4,1,[-0.5,2],[1,0]]]],
    ["Dancer",1,[[7,0,[1,2],[3,0]],[1,1,[1,2],[3,0]],[5,0,[1,2],[3,0]],[6,0,[1,4],[3,2]],[2,1,[1,0],[3,2]],[4,0,[1.5,2],[1,0]],[0,0,[0,2],[1,0]]]],
    ["Chef",1,[[7,0,[3,-2],[2,2]],[1,1,[0,2],[2,2]],[1,0,[1.5,0],[0,0]],[0,0,[2,0],[2,0]],[0,1,[1,0],[2,0]],[0,0,[1,0],[2,0]],[0,1,[2.5,0],[1,0]]]],
    ["Elephant",1,[[2,0,[4,0],[1,0]],[0,0,[0,0],[1,0]],[1,0,[2,0],[1,0]],[3,0,[4,0],[3,0]],[5,1,[0,0],[3,0]],[4,0,[2.5,0],[1,0]],[0,0,[1,0],[2,0]]]],
    ["Speech bubble",2,[[7,0,[0,2],[0,2]],[1,1,[0,2],[0,2]],[1,0,[0,2],[0,2]],[5,0,[0,3],[0,1]],[3,1,[0,1],[0,1]],[7,0,[0,1],[0,1]],[0,0,[-1,2],[1,2]]]],
    ["Pencil",2,[[3,0,[0,4],[3,2]],[5,1,[0,0],[3,2]],[5,0,[0,2],[3,0]],[7,0,[0,2],[3,0]],[1,1,[0,2],[3,0]],[0,0,[-0.5,2],[1,0]],[0,1,[1,2],[0,0]]]],
    ["Key",2,[[3,0,[0,4],[0,2]],[5,1,[0,0],[0,2]],[1,0,[0,2],[0,4]],[7,0,[0,2],[0,4]],[1,1,[0,2],[0,4]],[6,0,[-0.5,2],[2,4]],[4,1,[-1,2],[3,4]]]],
    ["Owl",2,[[7,0,[0,2],[0,2]],[1,1,[0,2],[0,2]],[5,0,[0,2],[0,2]],[1,0,[0,3],[0,3]],[1,0,[0,1],[0,3]],[1,0,[0,2],[0,2]],[0,0,[-1,2],[0,4]]]],
    ["Cat",2,[[7,0,[0,3],[0,2]],[1,1,[0,3],[0,2]],[1,0,[0,3],[0,2]],[3,0,[0,6],[0,1]],[5,1,[0,0],[0,1]],[5,0,[0,3],[0,2]],[4,1,[-1,3],[2,2]]]],    // OVNING-SLUT
  ].map(packaUpp);
  // Veckans tre figurer, en per nivå, förvrängda (Behnosh tävlar själv). Skrivs av figurer.js.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TQSpdw4d9p2Y/AsYTNWFkHxwUed+Zy4GM0IRtBqv75Wjv3sjGgO1yEqUJJCD3o1PPXJQj8SiU1wNkZB6f6TUah3fC2z2nrntwjMMqR25A8hEAk/K0Io0K22SqLqckctlzGf1KU7RCY00bOoGQCxYSHIvbNEXOqJCupLcKkkIyv81uBpDFYnYCI9L6ypMxMiPcXSUsykRIsZV2AR44Mh7MR1L2PFEb56KOe4m09RVXkTHtu76AdTHl5kYbUyxiu9dHrEowEcuPJBjKWa++RiGQ2kPOrhvY2341fbUrbJra4DpLFrPkyT95QZeiw5Sgit4bAwBuwGrUBQ7Qhh1LjmgWKXVMLbnG3TjUJKddxUsoApLksFqBxWtRa9ONoR8l0cWqGHERv+QXriL9sWCGPrl6EPo0C81PreGxtL9XjkkQHjdKPCRjy0HIKzHmfKxy+Bsr7ZmpWi5Z5CwJZ5ncsAUzQVjBIS1WNLYnPQp55An4PI1IUHL7DfmBEqf017Ja5t6camsDY9AyWjzYALLahpP4kA4DyNn5bsnsoB+a+OM99pA1tCpneq9ZVqdK1eDd/ersuY='
    // VECKANS-SLUT
  ).map(packaUpp);

  function veckans() { return VECKANS.map(function (f) { return f; }); }
  function ovningsFigurer(r) {
    return [0, 1, 2].map(function (n) {
      var lista = OVNING.filter(function (f) { return f.niva === n; });
      return lista[Math.floor(r() * lista.length)];
    });
  }

  // Finalens omgång (The Final Countdown, 25 dec 2027, Play it again): en per nivå, tagen ur övningen och förvrängd.
  var FINAL = 'TQSpdwoV/Yqb8V0WUMnykBZoTfsJDTccXjNm3wWzgpXSyBE7Bh7Co1aKSeH0tZJTUHIh+Kq/T0B6+oxhZry5G2q3F3KbnsiaqS8QtWrTHNApczihzpRZKxzlw6aBjLwO0n+YWDm6F5NZbJtxLzREVAVFc8l6S9UopYyxKjh/oecopG0pCJLBEOI6nEBS2qWPcXTlxFBxF8cFgFkxmb9+MXY8tOlYc5iWTu5Xz9I6Xi+ux/ONa8jai58EGkzAlukyHtpAsVtZUo5/NWCijhj3X29gOtMAEnGPvenIsbR3HIWYMFygk06QlBop5RNPni1kGw9wpwfEUH5QMwQCQiS+QdLVQajhBgPhIf7scQ1bpAogjbZrdgqrW9hPR+l8lzYQpniHcvjAUv7VyPuSGPjl6CzyzEI1PrWGxNKMKVA4XBWsX5uPk0EHIK7Hm/LAvIlxs9sX0gGke/2wJZxncMBlumx+GOnEL7vGgZkp55Mn4fJEVijW8FqXcyOD0l+4HPFmbcXdC5E3zhmeYALNagdS5F5NCiNm5cpQ3ZhiBpL7n8Zcu9Cpnuq/ZSubQiY=';
  function finalFigurer() { return Hemlig.las(FINAL).map(packaUpp); }

  var SjuBitar = {
    BITAR: BITAR, NIVAER: NIVAER, OVNING: OVNING, VECKANS: VECKANS,
    horn: horn, mitt: mitt, vrid: vrid, vand: vand, flytta: flytta,
    tackning: tackning, arKlar: arKlar, ratt: ratt, sammaPlats: sammaPlats, snappa: snappa,
    kontrollera: kontrollera, normalisera: normalisera, storlek: storlek, ram: ram, figurPolygoner: figurPolygoner,
    packa: packa, packaUpp: packaUpp, veckans: veckans, ovningsFigurer: ovningsFigurer, finalFigurer: finalFigurer
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = SjuBitar;
  else rot.SjuBitar = SjuBitar;
})(typeof window !== 'undefined' ? window : globalThis);
