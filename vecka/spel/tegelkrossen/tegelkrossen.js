// Brick Breaker (Tegelkrossen): logiken utan ritning, så att den kan testas i node (window.Tegelkrossen / module.exports).
// Bollen studsar mot väggarna, isblocken och racket. Var bollen träffar racket avgör vinkeln.
// Allt räknas i fasta steg (1/120 s) i en värld som är 360 × 480 enheter, så att det blir likadant på alla skärmar.
(function () {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var B = 360, H = 480;
  var STEG = 1 / 120;
  var BOLLAR = 3;
  var R = 5;                        // bollens radie
  var RACKET_B = 64, RACKET_H = 10, RACKET_Y = 440;   // RACKET_Y = racketens överkant
  var MAX_VINKEL = 62 * Math.PI / 180;               // från lodrätt, längst ut på racket
  var KOLUMNER = 10, RADER = 8;
  var STEN_X0 = 8, STEN_STEG_X = 34.4, STEN_B = 31.4;
  var STEN_Y0 = 40, STEN_STEG_Y = 18, STEN_H = 15;
  // Farten (enheter/s): banans startfart, lite snabbare för varje studs på racket, högst TAK.
  var START_FART = [290, 320, 350], OKNING = 3, TAK = 470;
  var BANA_BONUS = 300, BOLL_BONUS = 200;

  // Veckans banor: samma för alla. '.' tomt, '1' isblock, '2' hårt isblock (två träffar). Spegelvända.
  var VECKANS = Hemlig.las('TQSpCkFatNHZs1EUTseF6RV1TOZjDSobMi0fwwuy7vnPohEmBwOosVaaOuOetJBNPB4jjb3OUzcD5Ix6ZLrWGR+qFWLq4crvtzIRqADMHspWc0G/zJc1RwGPwqSegssc0Hr0RVC4CpA1H5UGOTZaSW9FbswWSaA7pZzCWToVoPoophg2BPrBf5046V9Q2sr8AgfnvV4RWJ0JnVks88pkM2Q8zfNacfSLJOxJ0aFFXla0xeyQAcnHlewGY1POiIZeA7BErFpHJ55/Jwy/5BrqXgMMJ7kQEmONyPTKs9t1aZiaIlyg');

  // Övningsbanor byggs av ett frö: spegelvända mönster som blir tätare och hårdare för varje bana.
  var OVNING_RADER = [5, 6, 7], OVNING_TATHET = [0.62, 0.68, 0.74], OVNING_HARDA = [0.06, 0.16, 0.26];
  var OVNING_ANTAL = [[26, 36], [30, 42], [36, 50]];
  function ovningsbanor(slump) {
    return [0, 1, 2].map(function (n) {
      for (var forsok = 0; ; forsok++) {
        var rader = [], antal = 0, forsta = n === 0 ? 1 : 0;
        for (var r = 0; r < RADER; r++) {
          var halv = '';
          for (var k = 0; k < KOLUMNER / 2; k++) {
            var c = '.';
            if (r >= forsta && r < forsta + OVNING_RADER[n] && slump() < OVNING_TATHET[n]) c = slump() < OVNING_HARDA[n] ? '2' : '1';
            halv += c;
          }
          var rad = halv + halv.split('').reverse().join('');
          antal += rad.replace(/\./g, '').length;
          rader.push(rad);
        }
        while (rader.length && /^\.+$/.test(rader[rader.length - 1])) rader.pop();
        if (antal >= OVNING_ANTAL[n][0] && antal <= OVNING_ANTAL[n][1] || forsok > 200) return rader;
      }
    });
  }

  function radVarde(r) { return 10 * (RADER - r); }

  function byggStenar(bana) {
    var stenar = [];
    bana.forEach(function (rad, r) {
      for (var k = 0; k < KOLUMNER; k++) {
        var c = rad.charAt(k);
        if (c !== '1' && c !== '2') continue;
        stenar.push({ r: r, k: k, x: STEN_X0 + k * STEN_STEG_X + (STEN_STEG_X - STEN_B) / 2, y: STEN_Y0 + r * STEN_STEG_Y,
          b: STEN_B, h: STEN_H, hard: c === '2', kvar: c === '2' ? 2 : 1, borta: false });
      }
    });
    return stenar;
  }

  function stenPoang(s) { return radVarde(s.r) * (s.hard ? 2 : 1); }
  function maxPoang(banor) {
    var p = 0;
    banor.forEach(function (bana) { byggStenar(bana).forEach(function (s) { p += stenPoang(s); }); });
    return p + BANA_BONUS * banor.length + BOLL_BONUS * BOLLAR;
  }

  // Tid i tiondelar (för lika poäng: snabbast vinner).
  function tiondelar(o) { return Math.round(o.steg * STEG * 10); }

  // Ny omgång över tre banor. Bollen ligger på racket tills man skjuter.
  function nyOmgang(banor) {
    var o = { banor: banor, nr: 0, stenar: null, bollar: BOLLAR, poang: 0, studsar: 0, fart: 0, racket: B / 2, mal: B / 2,
      boll: null, slut: null, handelser: [], steg: 0, krossade: 0 };
    startaBana(o, 0);
    return o;
  }
  function startaBana(o, nr) {
    o.nr = nr;
    o.stenar = byggStenar(o.banor[nr]);
    nyBoll(o);
  }
  function nyBoll(o) {
    o.fart = START_FART[Math.min(o.nr, START_FART.length - 1)];
    o.boll = { x: o.racket, y: RACKET_Y - R, vx: 0, vy: 0, fast: true };
  }
  function kvarPaBanan(o) { return o.stenar.filter(function (s) { return !s.borta; }).length; }

  // Racketens mitt följer x (klämt innanför väggarna).
  function styr(o, x) { o.mal = Math.max(RACKET_B / 2, Math.min(B - RACKET_B / 2, x)); }

  // Skjut iväg bollen från racket, snett in mot mitten.
  function skjut(o) {
    var b = o.boll;
    if (!b || !b.fast || o.slut) return false;
    var v = 18 * Math.PI / 180 * (o.racket <= B / 2 ? 1 : -1);
    b.vx = o.fart * Math.sin(v); b.vy = -o.fart * Math.cos(v); b.fast = false;
    return true;
  }

  function satt(b, fart) {
    var v = Math.hypot(b.vx, b.vy) || 1;
    b.vx *= fart / v; b.vy *= fart / v;
  }

  // Ett fast steg.
  function steg(o) {
    if (o.slut) return;
    o.racket = o.mal;
    var b = o.boll;
    if (b.fast) { b.x = o.racket; b.y = RACKET_Y - R; return; }
    o.steg++;                       // speltid i steg: räknas bara medan bollen är i rörelse
    var fy = b.y;
    b.x += b.vx * STEG; b.y += b.vy * STEG;

    // Väggar och tak.
    if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); o.handelser.push({ typ: 'vagg' }); }
    else if (b.x > B - R) { b.x = B - R; b.vx = -Math.abs(b.vx); o.handelser.push({ typ: 'vagg' }); }
    if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy); o.handelser.push({ typ: 'vagg' }); }

    // Racket: bara uppifrån. Vinkeln beror på var bollen träffar.
    if (b.vy > 0 && fy + R <= RACKET_Y + 0.001 && b.y + R >= RACKET_Y && Math.abs(b.x - o.racket) <= RACKET_B / 2 + R) {
      var del = Math.max(-1, Math.min(1, (b.x - o.racket) / (RACKET_B / 2)));
      var v = del * MAX_VINKEL;
      o.studsar++;
      o.fart = Math.min(TAK, o.fart + OKNING);
      b.y = RACKET_Y - R;
      b.vx = o.fart * Math.sin(v); b.vy = -o.fart * Math.cos(v);
      o.handelser.push({ typ: 'racket', del: del });
    }

    // Isblocken: det block som bollen gått minst in i, och studs längs den axeln.
    var basta = null, bastaDjup = Infinity, axel = null;
    for (var i = 0; i < o.stenar.length; i++) {
      var s = o.stenar[i];
      if (s.borta) continue;
      var nx = Math.max(s.x, Math.min(s.x + s.b, b.x)), ny = Math.max(s.y, Math.min(s.y + s.h, b.y));
      var dx = b.x - nx, dy = b.y - ny;
      if (dx * dx + dy * dy >= R * R) continue;
      var inX = Math.min(b.x + R - s.x, s.x + s.b - (b.x - R));
      var inY = Math.min(b.y + R - s.y, s.y + s.h - (b.y - R));
      var djup = Math.min(inX, inY);
      if (djup < bastaDjup) { bastaDjup = djup; basta = s; axel = inX < inY ? 'x' : 'y'; }
    }
    if (basta) {
      var s2 = basta, mx = s2.x + s2.b / 2, my = s2.y + s2.h / 2;
      if (axel === 'x') { b.vx = (b.x < mx ? -1 : 1) * Math.abs(b.vx); b.x = b.x < mx ? s2.x - R : s2.x + s2.b + R; }
      else { b.vy = (b.y < my ? -1 : 1) * Math.abs(b.vy); b.y = b.y < my ? s2.y - R : s2.y + s2.h + R; }
      s2.kvar--;
      if (s2.kvar > 0) o.handelser.push({ typ: 'spricka', sten: s2 });
      else {
        s2.borta = true;
        var p = stenPoang(s2);
        o.poang += p; o.krossade++;
        o.handelser.push({ typ: 'sten', sten: s2, poang: p });
        if (!kvarPaBanan(o)) return banaKlar(o);
      }
    }

    // Tappad boll.
    if (b.y - R > H) {
      o.bollar--;
      o.handelser.push({ typ: 'tappad', kvar: o.bollar });
      if (o.bollar <= 0) { o.slut = 'tappad'; o.handelser.push({ typ: 'slut', orsak: 'tappad' }); return; }
      nyBoll(o);
    }
  }

  function banaKlar(o) {
    o.poang += BANA_BONUS;
    o.handelser.push({ typ: 'banaKlar', nr: o.nr, bonus: BANA_BONUS });
    if (o.nr + 1 >= o.banor.length) {
      var bonus = o.bollar * BOLL_BONUS;
      o.poang += bonus;
      o.slut = 'klar';
      o.handelser.push({ typ: 'slut', orsak: 'klar', bollBonus: bonus });
      return;
    }
    startaBana(o, o.nr + 1);
  }

  var api = {
    B: B, H: H, STEG: STEG, BOLLAR: BOLLAR, R: R, RACKET_B: RACKET_B, RACKET_H: RACKET_H, RACKET_Y: RACKET_Y,
    BANA_BONUS: BANA_BONUS, BOLL_BONUS: BOLL_BONUS, RADER: RADER, KOLUMNER: KOLUMNER,
    VECKANS: VECKANS, ovningsbanor: ovningsbanor, byggStenar: byggStenar, stenPoang: stenPoang, maxPoang: maxPoang,
    nyOmgang: nyOmgang, tiondelar: tiondelar, styr: styr, skjut: skjut, steg: steg, kvarPaBanan: kvarPaBanan, radVarde: radVarde
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (typeof window !== 'undefined' ? window : globalThis).Tegelkrossen = api;
})();
