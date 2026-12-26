// Case File (Fallet): ett eget logikmysterium. Fyra misstänkta, fyra föremål, fyra platser och fyra motiv.
// Varje misstänkt hade exakt ett föremål, var på exakt en plats och hade exakt ett motiv.
// Den här filen skapar fall av ett frö, kontrollerar dem och ger ledtrådar. Den fungerar i webbläsaren
// (window.Fallet) och i node (require), så att valj-veckans.js och testerna använder samma kod.
//
// Lösning: sol = { I: [föremål per misstänkt], P: [plats per misstänkt], M: [motiv per misstänkt] }.
// Rutnätet (anteckningarna) har sex block à 4×4 = 96 rutor, i den här ordningen (rad × kolumn):
//   S×I, S×P, S×M, M×I, M×P, P×I   (S = misstänkta, I = föremål, P = platser, M = motiv)
// En ruta är sann när samma misstänkt har båda sakerna.
(function (rot) {
  'use strict';
  var N = 4;
  var KAT = ['S', 'I', 'P', 'M'];
  var BLOCK = [['S', 'I'], ['S', 'P'], ['S', 'M'], ['M', 'I'], ['M', 'P'], ['P', 'I']];
  var RUTOR = BLOCK.length * N * N;   // 96

  // ---- Innehåll: påhittade figurer och saker. Egenskaperna slumpas per fall (utom vikt och inne/ute). ----
  var MISSTANKTA = [
    { namn: 'Colonel Thistle', emoji: '👴' },
    { namn: 'Juniper Wren', emoji: '👩‍🦰' },
    { namn: 'Dr Basil Ashby', emoji: '🧔' },
    { namn: 'Auntie Clover', emoji: '👵' },
    { namn: 'Captain Pike', emoji: '👨‍✈️' },
    { namn: 'Professor Quill', emoji: '👩‍🏫' },
    { namn: 'Lord Rowan', emoji: '🤴' },
    { namn: 'Poppy Lark', emoji: '👧' },
    { namn: 'Chef Alder', emoji: '👨‍🍳' },
    { namn: 'Sister Sage', emoji: '👩‍🦳' },
    { namn: 'Farmer Bramble', emoji: '🧑‍🌾' },
    { namn: 'Madame Iris', emoji: '💃' }
  ];
  var FOREMAL = [
    { namn: 'rope', emoji: '🪢', tung: false },
    { namn: 'garden shears', emoji: '✂️', tung: false },
    { namn: 'mallet', emoji: '🔨', tung: true },
    { namn: 'flowerpot', emoji: '🪴', tung: true },
    { namn: 'broom', emoji: '🧹', tung: false },
    { namn: 'teapot', emoji: '🫖', tung: true },
    { namn: 'bucket', emoji: '🪣', tung: true },
    { namn: 'umbrella', emoji: '☂️', tung: false },
    { namn: 'brick', emoji: '🧱', tung: true },
    { namn: 'feather duster', emoji: '🪶', tung: false },
    { namn: 'frying pan', emoji: '🍳', tung: true },
    { namn: 'magnifying glass', emoji: '🔍', tung: false }
  ];
  var PLATSER = [
    { namn: 'garden shed', i: 'in the garden shed', emoji: '🛖', inne: true },
    { namn: 'kitchen', i: 'in the kitchen', emoji: '🍽️', inne: true },
    { namn: 'library', i: 'in the library', emoji: '📚', inne: true },
    { namn: 'greenhouse', i: 'in the greenhouse', emoji: '🪟', inne: true },
    { namn: 'attic', i: 'in the attic', emoji: '🕯️', inne: true },
    { namn: 'tulip beds', i: 'by the tulip beds', emoji: '🌷', inne: false },
    { namn: 'duck pond', i: 'by the duck pond', emoji: '🦆', inne: false },
    { namn: 'orchard', i: 'in the orchard', emoji: '🌳', inne: false },
    { namn: 'beehives', i: 'by the beehives', emoji: '🐝', inne: false },
    { namn: 'maze', i: 'in the hedge maze', emoji: '🌿', inne: false }
  ];
  var MOTIV = [
    { namn: 'Money', pred: 'wanted money', emoji: '💰' },
    { namn: 'Jealousy', pred: 'was jealous', emoji: '💚' },
    { namn: 'Revenge', pred: 'wanted revenge', emoji: '😤' },
    { namn: 'The prize', pred: 'wanted to win the prize', emoji: '🏆' },
    { namn: 'A secret', pred: 'was hiding a secret', emoji: '🤫' },
    { namn: 'Love', pred: 'was in love', emoji: '💘' },
    { namn: 'Boredom', pred: 'was bored', emoji: '🥱' },
    { namn: 'Fame', pred: 'wanted to be famous', emoji: '🌟' }
  ];
  var ATT = ['blue', 'brown', 'green', 'grey'];
  var BROTT = [
    'Someone crushed the prize tulip the night before the Spring Fair.',
    'Someone ate the whole Easter cake before the guests arrived.',
    'Someone painted the vicar’s goose bright pink.',
    'Someone let all the bees out on the morning of the garden party.',
    'Someone stole the golden trowel from the Spring Show.',
    'Someone swapped the jam in every jar for mustard.',
    'Someone hid the May Queen’s crown just before the parade.',
    'Someone flooded the croquet lawn.'
  ];

  // ---- Slump ----
  function hash(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return h >>> 0;
  }
  function slump(fro) {
    var a = typeof fro === 'number' ? fro >>> 0 : hash(String(fro));
    return function () {
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function blanda(arr, r) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function valj(arr, r) { return arr[Math.floor(r() * arr.length)]; }

  // ---- Alla möjliga lösningar (24³ = 13 824), som bitmasker över de 96 rutorna ----
  var PERM = (function () {
    var ut = [];
    (function p(pre, kvar) {
      if (!kvar.length) { ut.push(pre); return; }
      kvar.forEach(function (x, i) { p(pre.concat([x]), kvar.slice(0, i).concat(kvar.slice(i + 1))); });
    })([], [0, 1, 2, 3]);
    return ut;
  })();
  var ANTAL = PERM.length * PERM.length * PERM.length;
  var SOL_I = new Uint8Array(ANTAL), SOL_P = new Uint8Array(ANTAL), SOL_M = new Uint8Array(ANTAL);
  var BIT0 = new Int32Array(ANTAL), BIT1 = new Int32Array(ANTAL), BIT2 = new Int32Array(ANTAL);
  // vem[k*4+x] för lösning: vilken misstänkt har sak x i kategori k. Räknas fram vid behov.
  function attr(pi, x) { return PERM[pi][x]; }
  function inv(pi, v) { return PERM[pi].indexOf(v); }
  (function () {
    var n = 0;
    for (var a = 0; a < PERM.length; a++) for (var b = 0; b < PERM.length; b++) for (var c = 0; c < PERM.length; c++) {
      SOL_I[n] = a; SOL_P[n] = b; SOL_M[n] = c;
      var bits = rutorFor(PERM[a], PERM[b], PERM[c]);
      var m = [0, 0, 0];
      bits.forEach(function (r) { m[r >> 5] |= 1 << (r & 31); });
      BIT0[n] = m[0]; BIT1[n] = m[1]; BIT2[n] = m[2];
      n++;
    }
  })();

  // De 24 sanna rutorna för en lösning (I, P, M är listor: värde per misstänkt).
  function rutorFor(I, P, M) {
    var v = { S: [0, 1, 2, 3], I: I, P: P, M: M }, ut = [];
    BLOCK.forEach(function (bl, b) {
      for (var s = 0; s < N; s++) ut.push(b * 16 + v[bl[0]][s] * 4 + v[bl[1]][s]);
    });
    return ut;
  }
  function solIndex(sol) {
    function pi(a) { for (var i = 0; i < PERM.length; i++) if (PERM[i].join() === a.join()) return i; return -1; }
    return (pi(sol.I) * 24 + pi(sol.P)) * 24 + pi(sol.M);
  }
  function solFran(n) { return { I: PERM[SOL_I[n]].slice(), P: PERM[SOL_P[n]].slice(), M: PERM[SOL_M[n]].slice() }; }

  // Vem (misstänkt) har sak x i kategori k i lösning n.
  function vem(n, k, x) {
    if (k === 'S') return x;
    var p = k === 'I' ? SOL_I[n] : k === 'P' ? SOL_P[n] : SOL_M[n];
    return PERM[p].indexOf(x);
  }
  function varde(n, k, s) {
    if (k === 'S') return s;
    var p = k === 'I' ? SOL_I[n] : k === 'P' ? SOL_P[n] : SOL_M[n];
    return PERM[p][s];
  }

  // ---- Ledtrådar ----
  // { t: 'ja', a: [k, x], b: [k, x] }          a och b hör till samma misstänkt
  // { t: 'nej', a, b }                          inte samma
  // { t: 'antingen', a, b, c }                  a hör ihop med b eller med c, inte båda
  // { t: 'drag', a, k, mangd: [..] }            den som har a har en sak i kategori k ur mangd
  //   (k = 'S' betyder en misstänkt ur mangd, t.ex. alla vänsterhänta; drag: 'vanster', 'hoger', 'att:blue', 'langst', 'kortast', 'tung', 'latt', 'inne', 'ute')
  function uppfyller(n, l) {
    var h = vem(n, l.a[0], l.a[1]);
    if (l.t === 'ja') return h === vem(n, l.b[0], l.b[1]);
    if (l.t === 'nej') return h !== vem(n, l.b[0], l.b[1]);
    if (l.t === 'antingen') return (h === vem(n, l.b[0], l.b[1])) !== (h === vem(n, l.c[0], l.c[1]));
    if (l.t === 'drag') return l.mangd.indexOf(varde(n, l.k, h)) !== -1;
    return false;
  }

  // ---- Lösare ----
  // Läge: sann/falsk-masker över rutorna (tre 32-bitarstal var).
  function tomtLage() { return { ja: [0, 0, 0], nej: [0, 0, 0] }; }
  function satt(m, r) { m[r >> 5] |= 1 << (r & 31); }
  function har(m, r) { return (m[r >> 5] >>> (r & 31) & 1) === 1; }
  function passar(n, L) {
    var b0 = BIT0[n], b1 = BIT1[n], b2 = BIT2[n];
    return (b0 & L.ja[0]) === L.ja[0] && (b1 & L.ja[1]) === L.ja[1] && (b2 & L.ja[2]) === L.ja[2] &&
      (b0 & L.nej[0]) === 0 && (b1 & L.nej[1]) === 0 && (b2 & L.nej[2]) === 0;
  }
  function mojliga(L, lista) {
    var ut = [];
    for (var n = 0; n < ANTAL; n++) if (passar(n, L)) ut.push(n);
    return ut;
  }
  // Rutor som är lika i alla lösningar i listan och inte redan kända: { ja: [rutor], nej: [rutor] }.
  function sakra(sols, L) {
    var rakna = new Int32Array(RUTOR), ut = { ja: [], nej: [] };
    if (!sols.length) return ut;
    for (var i = 0; i < sols.length; i++) {
      var n = sols[i], b = [BIT0[n], BIT1[n], BIT2[n]];
      for (var w = 0; w < 3; w++) { var x = b[w]; while (x) { var lo = x & -x, j = 31 - Math.clz32(lo); rakna[w * 32 + j]++; x ^= lo; } }
    }
    for (var r = 0; r < RUTOR; r++) {
      if (har(L.ja, r) || har(L.nej, r)) continue;
      if (rakna[r] === sols.length) ut.ja.push(r);
      else if (rakna[r] === 0) ut.nej.push(r);
    }
    return ut;
  }
  var ALLA = null;
  function alla() { if (!ALLA) { ALLA = []; for (var n = 0; n < ANTAL; n++) ALLA.push(n); } return ALLA; }
  function filtrera(sols, l) { return sols.filter(function (n) { return uppfyller(n, l); }); }

  // Rutnätslogik för människor: ett ✓ ger ✕ på resten av raden och kolumnen i blocket, en rad/kolumn med tre ✕
  // ger ✓, och via en tredje kategori: (x~y ✓ och y~z ✓ → x~z ✓), (x~y ✓ och y~z ✕ → x~z ✕).
  var KATPAR = {};
  BLOCK.forEach(function (bl, b) { KATPAR[bl[0] + bl[1]] = { b: b, vand: false }; KATPAR[bl[1] + bl[0]] = { b: b, vand: true }; });
  function ruta(k1, x1, k2, x2) {
    var p = KATPAR[k1 + k2];
    return p.vand ? p.b * 16 + x2 * 4 + x1 : p.b * 16 + x1 * 4 + x2;
  }
  function rutnatslogik(L) {
    var ny = { ja: L.ja.slice(), nej: L.nej.slice() }, andrat = true;
    function setJa(r) { if (!har(ny.ja, r)) { satt(ny.ja, r); andrat = true; } }
    function setNej(r) { if (!har(ny.nej, r)) { satt(ny.nej, r); andrat = true; } }
    while (andrat) {
      andrat = false;
      BLOCK.forEach(function (bl, b) {
        for (var a = 0; a < N; a++) {
          var radNej = 0, kolNej = 0, radJa = -1, kolJa = -1;
          for (var c = 0; c < N; c++) {
            var r1 = b * 16 + a * 4 + c, r2 = b * 16 + c * 4 + a;
            if (har(ny.nej, r1)) radNej++; if (har(ny.ja, r1)) radJa = c;
            if (har(ny.nej, r2)) kolNej++; if (har(ny.ja, r2)) kolJa = c;
          }
          for (c = 0; c < N; c++) {
            if (radJa !== -1 && c !== radJa) setNej(b * 16 + a * 4 + c);
            if (kolJa !== -1 && c !== kolJa) setNej(b * 16 + c * 4 + a);
          }
          if (radNej === 3) for (c = 0; c < N; c++) if (!har(ny.nej, b * 16 + a * 4 + c)) setJa(b * 16 + a * 4 + c);
          if (kolNej === 3) for (c = 0; c < N; c++) if (!har(ny.nej, b * 16 + c * 4 + a)) setJa(b * 16 + c * 4 + a);
        }
      });
      // Tre kategorier i taget.
      KAT.forEach(function (k1) { KAT.forEach(function (k2) { KAT.forEach(function (k3) {
        if (k1 === k2 || k2 === k3 || k1 === k3) return;
        for (var x = 0; x < N; x++) for (var y = 0; y < N; y++) {
          if (!har(ny.ja, ruta(k1, x, k2, y))) continue;
          for (var z = 0; z < N; z++) {
            var yz = ruta(k2, y, k3, z), xz = ruta(k1, x, k3, z);
            if (har(ny.ja, yz)) setJa(xz);
            if (har(ny.nej, yz)) setNej(xz);
          }
        }
      }); }); });
      if (har3(ny)) break;
    }
    return ny;
  }
  function har3(L) { return (L.ja[0] & L.nej[0]) || (L.ja[1] & L.nej[1]) || (L.ja[2] & L.nej[2]); }
  function klart(L) {
    var n = 0;
    for (var r = 0; r < RUTOR; r++) if (har(L.ja, r) || har(L.nej, r)) n++;
    return n === RUTOR;
  }
  function kant(L) { var n = 0; for (var r = 0; r < RUTOR; r++) if (har(L.ja, r) || har(L.nej, r)) n++; return n; }

  // Ett steg: enkel rutnätslogik först; räcker den inte, en ledtråd i taget tillsammans med det man vet.
  // Ger { ja, nej, ledtrad } (ledtrad = index eller -1 för rutnätslogik), eller null om inget går att säga.
  function nastaSteg(L, ledtradar) {
    var g = rutnatslogik(L), nyttJa = [], nyttNej = [];
    for (var r = 0; r < RUTOR; r++) {
      if (har(g.ja, r) && !har(L.ja, r)) nyttJa.push(r);
      if (har(g.nej, r) && !har(L.nej, r)) nyttNej.push(r);
    }
    if (nyttJa.length || nyttNej.length) return { ja: nyttJa, nej: nyttNej, ledtrad: -1 };
    var bas = mojliga(L);
    for (var i = 0; i < ledtradar.length; i++) {
      var s = sakra(filtrera(bas, ledtradar[i]), L);
      if (s.ja.length || s.nej.length) return { ja: s.ja, nej: s.nej, ledtrad: i };
    }
    return null;
  }

  // Löser som en människa: varje runda används varje ledtråd för sig på det man visste när rundan började,
  // och däremellan enkel rutnätslogik. Ger { lost, rundor, steg }.
  function losSteg(ledtradar) {
    var L = rutnatslogik(tomtLage()), rundor = 0;
    while (!klart(L)) {
      var bas = mojliga(L), nyJa = [0, 0, 0], nyNej = [0, 0, 0], nagot = false;
      for (var i = 0; i < ledtradar.length; i++) {
        var s = sakra(filtrera(bas, ledtradar[i]), L);
        s.ja.forEach(function (r) { satt(nyJa, r); nagot = true; });
        s.nej.forEach(function (r) { satt(nyNej, r); nagot = true; });
      }
      if (!nagot) return { lost: false, rundor: rundor };
      rundor++;
      L = rutnatslogik({ ja: [L.ja[0] | nyJa[0], L.ja[1] | nyJa[1], L.ja[2] | nyJa[2]], nej: [L.nej[0] | nyNej[0], L.nej[1] | nyNej[1], L.nej[2] | nyNej[2]] });
      if (rundor > 20) return { lost: false, rundor: rundor };
    }
    return { lost: true, rundor: rundor };
  }
  function antalLosningar(ledtradar) {
    var n = 0;
    for (var s = 0; s < ANTAL; s++) {
      var ok = true;
      for (var i = 0; i < ledtradar.length && ok; i++) ok = uppfyller(s, ledtradar[i]);
      if (ok && ++n > 1) return n;
    }
    return n;
  }

  // ---- Skapa ett fall ----
  var STAT = { ej_unik: 0, antal: {}, steg: 0, drag: 0, rund: {} };
  var MIN_RUNDOR = 3, MIN_LED = 8, MAX_LED = 12;

  function skapa(fro) {
    var r = slump('fallet:' + fro);
    for (var forsok = 0; forsok < 200; forsok++) {
      var f = forsokSkapa(r);
      if (f) { f.fro = fro; return f; }
    }
    throw new Error('Kunde inte skapa ett fall av fröet ' + fro);
  }

  function forsokSkapa(r) {
    var mis = blanda(MISSTANKTA, r).slice(0, N);
    var fo = blanda(FOREMAL, r).slice(0, N);
    var pl = blanda(PLATSER, r).slice(0, N);
    var mo = blanda(MOTIV, r).slice(0, N);
    // Vikt och inne/ute ska finnas åt båda hållen, annars blir dragledtrådarna tomma.
    var tunga = fo.filter(function (x) { return x.tung; }).length, inne = pl.filter(function (x) { return x.inne; }).length;
    if (tunga === 0 || tunga === N || inne === 0 || inne === N) return null;
    // Egenskaper för de misstänkta: längd (olika), vänster-/högerhänt (båda finns), ögonfärg.
    var langder = blanda([158, 162, 165, 168, 171, 174, 177, 180, 183, 186, 189, 192], r).slice(0, N);
    var hand;
    do hand = [0, 1, 2, 3].map(function () { return r() < 0.5 ? 'L' : 'R'; }); while (hand.indexOf('L') === -1 || hand.indexOf('R') === -1);
    var ogon = [0, 1, 2, 3].map(function () { return valj(ATT, r); });
    var fall = {
      brott: valj(BROTT, r),
      misstankta: mis.map(function (m, i) { return { namn: m.namn, emoji: m.emoji, langd: langder[i], hand: hand[i], ogon: ogon[i] }; }),
      foremal: fo.map(function (x) { return { namn: x.namn, emoji: x.emoji, tung: x.tung }; }),
      platser: pl.map(function (x) { return { namn: x.namn, i: x.i, emoji: x.emoji, inne: x.inne }; }),
      motiv: mo.map(function (x) { return { namn: x.namn, pred: x.pred, emoji: x.emoji }; })
    };
    var sol = { I: blanda([0, 1, 2, 3], r), P: blanda([0, 1, 2, 3], r), M: blanda([0, 1, 2, 3], r) };
    var n = solIndex(sol);

    // Alla sanna ledtrådar, blandade. Få 'ja', fler 'nej', 'antingen' och 'drag'.
    var pool = allaLedtradar(fall, n).filter(function (l) { return uppfyller(n, l); });
    // Blanda typerna: ungefär lika många 'nej', 'antingen' och 'drag', högst ett 'ja'.
    var hink = { ja: [], nej: [], antingen: [], drag: [] };
    blanda(pool, r).forEach(function (l) { hink[l.t].push(l); });
    var VIKT = [['nej', 3], ['antingen', 2], ['drag', 5], ['ja', 1]];
    pool = [];
    while (hink.nej.length + hink.antingen.length + hink.drag.length + hink.ja.length) {
      var summa = 0, x;
      VIKT.forEach(function (v) { if (hink[v[0]].length) summa += v[1]; });
      x = r() * summa;
      for (var vi = 0; vi < VIKT.length; vi++) {
        if (!hink[VIKT[vi][0]].length) continue;
        x -= VIKT[vi][1];
        if (x < 0) { pool.push(hink[VIKT[vi][0]].pop()); break; }
      }
    }
    var vald = [], jaAntal = 0, kvar = null;
    for (var i = 0; i < pool.length && (kvar === null || kvar.length > 1); i++) {
      var l = pool[i];
      if (l.t === 'ja' && jaAntal >= 1) continue;
      if (l.t === 'antingen' && vald.filter(function (v) { return v.t === 'antingen'; }).length >= 4) continue;
      var nya = kvar === null ? alla().filter(function (s) { return uppfyller(s, l); }) : filtrera(kvar, l);
      if (kvar !== null && nya.length >= kvar.length) continue;   // ledtråden måste hjälpa
      // Ingen ledtråd får ta bort för mycket på en gång, då blir det för lätt.
      if (nya.length * 3 < (kvar === null ? ANTAL : kvar.length) && vald.length < 3) continue;
      vald.push(l); kvar = nya;
      if (l.t === 'ja') jaAntal++;
    }
    var sols = kvar ? kvar.length : 0;
    if (sols !== 1) { STAT.ej_unik++; return null; }
    // Stryk ledtrådar som inte behövs (sist tillagda först), så länge fallet är entydigt.
    for (i = vald.length - 1; i >= 0; i--) {
      var utan = vald.slice(0, i).concat(vald.slice(i + 1));
      if (antalLosningar(utan) === 1) vald = utan;
    }
    if (vald.length < MIN_LED - 1 || vald.length > MAX_LED - 1) { STAT.antal[vald.length] = (STAT.antal[vald.length] || 0) + 1; return null; }
    if (vald.filter(function (v) { return v.t === "drag"; }).length < 2) { STAT.drag++; return null; }
    var steg = losSteg(vald);
    if (!steg.lost) { STAT.steg++; return null; }
    if (steg.rundor < MIN_RUNDOR) { STAT.rund[steg.rundor] = (STAT.rund[steg.rundor] || 0) + 1; return null; }
    // Den skyldige pekas ut av den sista ledtråden: platsen, föremålet eller motivet.
    // Nyckelsaken får inte stå i en 'ja'-ledtråd, annars syns den skyldige direkt.
    var kand = [];
    for (var s = 0; s < N; s++) ['P', 'I', 'M'].forEach(function (k) { kand.push({ k: k, x: varde(n, k, s) }); });
    kand = blanda(kand, r).filter(function (c) {
      return !vald.some(function (l) { return l.t === 'ja' && ((l.a[0] === c.k && l.a[1] === c.x) || (l.b[0] === c.k && l.b[1] === c.x)); });
    });
    fall.skyldig = kand[0];
    fall.ledtradar = vald;
    fall.losning = solFran(n);
    fall.rundor = steg.rundor;
    return fall;
  }

  // Alla tänkbara ledtrådar för fallet (sanna och falska; skapa filtrerar fram de sanna).
  function allaLedtradar(fall, n) {
    var saker = [];
    KAT.forEach(function (k) { for (var x = 0; x < N; x++) saker.push([k, x]); });
    var ut = [];
    saker.forEach(function (a) {
      saker.forEach(function (b) {
        if (a[0] === b[0]) return;
        if (KAT.indexOf(a[0]) < KAT.indexOf(b[0])) { ut.push({ t: 'ja', a: a, b: b }); ut.push({ t: 'nej', a: a, b: b }); }
        saker.forEach(function (c) {
          if (c[0] === a[0] || (c[0] === b[0] && c[1] <= b[1]) || (KAT.indexOf(c[0]) < KAT.indexOf(b[0]))) return;
          ut.push({ t: 'antingen', a: a, b: b, c: c });
        });
      });
      // Drag: om den som har a (inte ett namn, då blir det för lätt att slå upp).
      if (a[0] !== 'S') {
        dragMangder(fall).forEach(function (d) { ut.push({ t: 'drag', a: a, k: 'S', drag: d.drag, mangd: d.mangd }); });
      }
      if (a[0] !== 'I') {
        ut.push({ t: 'drag', a: a, k: 'I', drag: 'tung', mangd: idx(fall.foremal, function (x) { return x.tung; }) });
        ut.push({ t: 'drag', a: a, k: 'I', drag: 'latt', mangd: idx(fall.foremal, function (x) { return !x.tung; }) });
      }
      if (a[0] !== 'P') {
        ut.push({ t: 'drag', a: a, k: 'P', drag: 'inne', mangd: idx(fall.platser, function (x) { return x.inne; }) });
        ut.push({ t: 'drag', a: a, k: 'P', drag: 'ute', mangd: idx(fall.platser, function (x) { return !x.inne; }) });
      }
    });
    return ut;
  }
  function idx(lista, f) { var ut = []; lista.forEach(function (x, i) { if (f(x)) ut.push(i); }); return ut; }
  function dragMangder(fall) {
    var m = fall.misstankta, ut = [];
    var langst = 0, kortast = 0;
    m.forEach(function (x, i) { if (x.langd > m[langst].langd) langst = i; if (x.langd < m[kortast].langd) kortast = i; });
    ut.push({ drag: 'langst', mangd: [langst] });
    ut.push({ drag: 'kortast', mangd: [kortast] });
    ut.push({ drag: 'vanster', mangd: idx(m, function (x) { return x.hand === 'L'; }) });
    ut.push({ drag: 'hoger', mangd: idx(m, function (x) { return x.hand === 'R'; }) });
    ATT.forEach(function (a) {
      var mangd = idx(m, function (x) { return x.ogon === a; });
      if (mangd.length && mangd.length < N) ut.push({ drag: 'att:' + a, mangd: mangd });
    });
    return ut;
  }

  // ---- Text ----
  function subjekt(fall, s) {
    var k = s[0], x = s[1];
    if (k === 'S') return fall.misstankta[x].namn;
    if (k === 'I') return 'Whoever had the ' + fall.foremal[x].namn;
    if (k === 'P') return 'Whoever was ' + fall.platser[x].i;
    return 'Whoever ' + fall.motiv[x].pred;
  }
  function pred(fall, s, inte) {
    var k = s[0], x = s[1];
    if (k === 'S') return (inte ? 'was not ' : 'was ') + fall.misstankta[x].namn;
    if (k === 'I') return (inte ? 'did not have the ' : 'had the ') + fall.foremal[x].namn;
    if (k === 'P') return (inte ? 'was not ' : 'was ') + fall.platser[x].i;
    var p = fall.motiv[x].pred;
    if (!inte) return p;
    if (p.indexOf('was ') === 0) return 'was not ' + p.slice(4);
    if (p.indexOf('wanted ') === 0) return 'did not want ' + p.slice(7);
    return 'did not ' + p;
  }
  function dragText(d) {
    switch (d) {
      case 'langst': return 'was the tallest suspect';
      case 'kortast': return 'was the shortest suspect';
      case 'vanster': return 'was left-handed';
      case 'hoger': return 'was right-handed';
      case 'tung': return 'had a heavy item';
      case 'latt': return 'had a light item';
      case 'inne': return 'was indoors';
      case 'ute': return 'was outdoors';
    }
    return 'had ' + d.slice(4) + ' eyes';
  }
  function text(fall, l) {
    var s = subjekt(fall, l.a);
    if (l.t === 'ja') return s + ' ' + pred(fall, l.b) + '.';
    if (l.t === 'nej') return s + ' ' + pred(fall, l.b, true) + '.';
    if (l.t === 'antingen') {
      var p1 = pred(fall, l.b), p2 = pred(fall, l.c), bada = l.b[0] === l.c[0] ? '' : ', but not both';
      if (p1.indexOf('was ') === 0 && p2.indexOf('was ') === 0) return s + ' was either ' + p1.slice(4) + ' or ' + p2.slice(4) + bada + '.';
      if (p1.indexOf('had the ') === 0 && p2.indexOf('had the ') === 0) return s + ' had either the ' + p1.slice(8) + ' or the ' + p2.slice(8) + bada + '.';
      return s + ' either ' + p1 + ' or ' + p2 + bada + '.';
    }
    return s + ' ' + dragText(l.drag) + '.';
  }
  function skyldigText(fall) {
    var s = fall.skyldig;
    if (s.k === 'P') return 'It happened ' + fall.platser[s.x].i + '.';
    if (s.k === 'I') return 'It was done with the ' + fall.foremal[s.x].namn + '.';
    return 'The culprit ' + fall.motiv[s.x].pred + '.';
  }
  // Svaret: { S, I, P, M } för den skyldige.
  function svar(fall) {
    var L = fall.losning, s;
    if (fall.skyldig.k === 'P') s = L.P.indexOf(fall.skyldig.x);
    else if (fall.skyldig.k === 'I') s = L.I.indexOf(fall.skyldig.x);
    else s = L.M.indexOf(fall.skyldig.x);
    return { S: s, I: L.I[s], P: L.P[s], M: L.M[s] };
  }
  // Facit för alla 96 rutor: true/false.
  function facit(fall) {
    var sanna = rutorFor(fall.losning.I, fall.losning.P, fall.losning.M), ut = [];
    for (var r = 0; r < RUTOR; r++) ut.push(sanna.indexOf(r) !== -1);
    return ut;
  }

  // ---- Ledtråd (hint) till spelaren ----
  // marks: 96 värden ('' | 'x' | 'v' | '?'). Ger { typ: 'fel', ruta } om en markering är fel,
  // { typ: 'ruta', ruta, ledtrad (index eller -1), varde: 'x'|'v' } för nästa ruta som går att lösa, eller { typ: 'klart' }.
  function hint(fall, marks) {
    var F = facit(fall), L = tomtLage();
    for (var r = 0; r < RUTOR; r++) {
      if (marks[r] === 'v' && !F[r]) return { typ: 'fel', ruta: r };
      if (marks[r] === 'x' && F[r]) return { typ: 'fel', ruta: r };
      if (marks[r] === 'v') satt(L.ja, r);
      if (marks[r] === 'x') satt(L.nej, r);
    }
    if (klart(L)) return { typ: 'klart' };
    var s = nastaSteg(L, fall.ledtradar);
    if (!s) return { typ: 'klart' };   // händer inte i ett godkänt fall
    // Hellre en ✓ än ett ✕, och hellre rutor bland de misstänkta (de tre första blocken).
    var kand = s.ja.map(function (r) { return { r: r, v: 'v' }; }).concat(s.nej.map(function (r) { return { r: r, v: 'x' }; }));
    kand.sort(function (a, b) { return (a.v === 'v' ? 0 : 1) - (b.v === 'v' ? 0 : 1) || a.r - b.r; });
    return { typ: 'ruta', ruta: kand[0].r, ledtrad: s.ledtrad, varde: kand[0].v };
  }
  // Rutans rad och kolumn: { b, rk, rx, kk, kx }.
  function rutInfo(r) {
    var b = Math.floor(r / 16), rest = r % 16;
    return { b: b, rk: BLOCK[b][0], rx: Math.floor(rest / 4), kk: BLOCK[b][1], kx: rest % 4 };
  }

  var Fallet = {
    N: N, BLOCK: BLOCK, RUTOR: RUTOR, MIN_RUNDOR: MIN_RUNDOR, MIN_LED: MIN_LED, MAX_LED: MAX_LED,
    MISSTANKTA: MISSTANKTA, FOREMAL: FOREMAL, PLATSER: PLATSER, MOTIV: MOTIV,
    STAT: STAT, skapa: skapa, text: text, skyldigText: skyldigText, svar: svar, facit: facit, hint: hint, rutInfo: rutInfo,
    antalLosningar: antalLosningar, losSteg: losSteg, uppfyller: uppfyller, solIndex: solIndex, ruta: ruta,
    // Veckans fall står förvrängt (js/hemlig.js). valj-veckans.js skriver det mellan VECKANS-START och VECKANS-SLUT.
    VECKANS: [
      // VECKANS-START
      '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'
      // VECKANS-SLUT
    ],
    veckans: function () {
      var H = rot.Hemlig || (typeof require !== 'undefined' ? require('../../../js/hemlig.js') : null);
      return Fallet.VECKANS.length ? H.las(Fallet.VECKANS[0]) : null;
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Fallet;
  else rot.Fallet = Fallet;
})(typeof window !== 'undefined' ? window : globalThis);
