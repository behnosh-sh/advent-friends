// Bowling: banan, kulan, kägglorna och poängen, utan något som ritar. Laddas av index.html och av testerna (node).
// Världen är BREDD × HOJD enheter, x åt höger och y nedåt (som på skärmen). Kägglorna står upptill,
// kulan släpps nertill vid foul-linjen och rullar uppåt (vy < 0).
// Fysiken går i fasta steg (STEG sekunder), så att samma kast alltid ger samma resultat.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var BREDD = 10, HOJD = 18;
  var MITT = 5;
  var BANA_V = 2.2, BANA_H = 7.8;       // banans kanter (rännorna utanför)
  var RANNA = 0.6;                       // rännornas bredd
  var VAGG_V = BANA_V - RANNA, VAGG_H = BANA_H + RANNA;   // sidoväggarna vid kägglorna
  var FOUL = 16.4;                       // foul-linjen
  var START_Y = 17.2;                    // där kulan ligger före kastet
  var R = 0.58;                          // kulans radie
  var KR = 0.32;                         // käggelns radie (stående)
  var AVST = 1.63;                       // avstånd mellan kägglorna
  var TOPP = 5.2;                        // käggla 1 (främsta)
  var GROP = -0.4;                       // ovanför den har saker åkt ner i gropen
  var STEG = 1 / 240;
  var M_KULA = 5, M_KAGGLA = 1;
  var STUDS = 0.55;                      // studs mellan kula och kägglor
  var STUDS_K = 0.45;                    // mellan kägglor
  var STUDS_VAGG = 0.5;
  var KULA_BROMS = 0.3;                  // kulans inbromsning, enheter/s²
  var KAGGLA_BROMS = 5;                  // liggande käggla som glider
  var FALLER = 0.45;                     // en käggla som fått mer fart än så här ramlar
  var MIN_FART = 6.5, MAX_FART = 15;     // kulans fart vid kraft 0 och 1
  var MAX_VINKEL = 0.12;                 // radianer åt varje håll från rakt upp
  var KROK = 9;                          // sidoacceleration vid full skruv på torr bana
  var MAX_TID = 9;                       // säkerhet: ett kast simuleras högst så här länge
  var RUTOR = 5;
  var MIN_X = BANA_V + R, MAX_X = BANA_H - R;

  // Banans skick: olja (glid) från foul-linjen och 'olja' enheter uppåt, i en remsa 'bredd' bred i mitten.
  // På oljan tar skruven nästan inte (glid 0–1), utanför oljan helt. 'lutning' drar kulan åt sidan hela vägen
  // (enheter/s², minus = vänster). Veckans bana är samma för alla den veckan och står förvrängd
  // (Behnosh tävlar själv, så den visas aldrig på skärmdumpar).
  var VECKANS = Hemlig.las('bX3iQE1OuInGv1MYDoTEpQV+X4M6VWgKdHpYhMsDRrve/0F5UxC1sRXUfqyNv4dNOAMvwe32GwgD8JZ4aO+IXlWmAXDo8t3tu29V7V+LXoNWZU6hzJMxCw==');

  var OVNING = [
    { id: 'o1', namn: 'House lane', olja: 9, bredd: 4, glid: 0.15, lutning: 0 },
    { id: 'o2', namn: 'Short oil', olja: 5, bredd: 5.6, glid: 0.1, lutning: 0 },
    { id: 'o3', namn: 'Long oil', olja: 12, bredd: 5.6, glid: 0.2, lutning: 0 },
    { id: 'o4', namn: 'Leans left', olja: 8, bredd: 4.5, glid: 0.15, lutning: -0.5 },
    { id: 'o5', namn: 'Leans right', olja: 8, bredd: 4.5, glid: 0.15, lutning: 0.5 },
    { id: 'o6', namn: 'Dry lane', olja: 0, bredd: 0, glid: 1, lutning: 0 }
  ];
  var ALLA = {};
  OVNING.concat([VECKANS]).forEach(function (b) { ALLA[b.id] = b; });
  function bana(id) { return ALLA[id]; }
  function ovningsBana(slump) { return OVNING[Math.floor(slump() * OVNING.length)].id; }

  // Kägglorna 1–10 i en triangel: 1 längst fram, 7–10 längst bak.
  function uppstallning() {
    var lista = [], n = 1, rad = AVST * Math.sqrt(3) / 2;
    for (var r = 0; r < 4; r++) for (var i = 0; i <= r; i++) {
      lista.push({ n: n++, x: MITT + (i - r / 2) * AVST, y: TOPP - r * rad });
    }
    return lista;
  }
  var HEM = uppstallning();

  // Glid (0–1) på banan i punkten: 1 är torrt, lägre är olja.
  function friktion(b, x, y) {
    return y > FOUL - b.olja && Math.abs(x - MITT) < b.bredd / 2 ? b.glid : 1;
  }

  function fartForKraft(kraft) { return MIN_FART + Math.max(0, Math.min(1, kraft)) * (MAX_FART - MIN_FART); }
  function klampX(x) { return Math.max(MIN_X, Math.min(MAX_X, x)); }

  // Startar ett kast. staende = kägglorna som står ({ n, x, y }), k = { x, vinkel (−1..1), kraft (0..1), skruv (−1..1) }.
  // Skruv minus svänger åt vänster, plus åt höger.
  function nyttKast(banId, staende, k) {
    var v = Math.max(-1, Math.min(1, k.vinkel)) * MAX_VINKEL, f = fartForKraft(k.kraft);
    return {
      bana: bana(banId), t: 0,
      kula: { x: klampX(k.x), y: START_Y, vx: Math.sin(v) * f, vy: -Math.cos(v) * f, skruv: Math.max(-1, Math.min(1, k.skruv || 0)), ranna: false, borta: false },
      kagglor: staende.map(function (p) { return { n: p.n, x: p.x, y: p.y, vx: 0, vy: 0, nere: false, borta: false, rx: 0, ry: -1 }; }),
      stot: false, klar: false
    };
  }

  function stot(a, ma, ra, b, mb, rb, e) {
    var dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, min = ra + rb;
    if (d2 >= min * min || d2 < 1e-12) return false;
    var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = min - d;
    var ia = 1 / ma, ib = 1 / mb, sum = ia + ib;
    a.x -= nx * over * ia / sum; a.y -= ny * over * ia / sum;
    b.x += nx * over * ib / sum; b.y += ny * over * ib / sum;
    var vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (vn >= 0) return false;
    var j = -(1 + e) * vn / sum;
    a.vx -= j * ia * nx; a.vy -= j * ia * ny;
    b.vx += j * ib * nx; b.vy += j * ib * ny;
    return true;
  }

  function fart(o) { return Math.sqrt(o.vx * o.vx + o.vy * o.vy); }
  function falla(p) {
    if (p.nere) return;
    var f = fart(p);
    if (f > FALLER) { p.nere = true; p.rx = p.vx / f; p.ry = p.vy / f; }
  }

  // Ett steg. Sätter w.klar när kulan är borta och allt ligger still. w.stot = något träffades i steget.
  function steg(w) {
    var b = w.bana, k = w.kula, i, j, p;
    w.t += STEG; w.stot = false;
    if (!k.borta) {
      if (!k.ranna) {
        var ax = k.skruv * KROK * friktion(b, k.x, k.y) + b.lutning;
        k.vx += ax * STEG;
      }
      var f = fart(k);
      if (f > 0) { var ny = Math.max(0, f - KULA_BROMS * STEG) / f; k.vx *= ny; k.vy *= ny; }
      k.x += k.vx * STEG; k.y += k.vy * STEG;
      if (!k.ranna && (k.x < BANA_V || k.x > BANA_H)) {
        // I rännan: kulan går rakt fram och träffar inget mer.
        k.ranna = true; k.x = k.x < MITT ? BANA_V - RANNA / 2 : BANA_H + RANNA / 2; k.vx = 0;
      }
      if (k.y < GROP - R || k.vy >= 0) k.borta = true;
    }
    for (i = 0; i < w.kagglor.length; i++) {
      p = w.kagglor[i];
      if (p.borta) continue;
      if (p.nere) {
        var fp = fart(p);
        if (fp > 0) { var nyp = Math.max(0, fp - KAGGLA_BROMS * STEG) / fp; p.vx *= nyp; p.vy *= nyp; }
        p.x += p.vx * STEG; p.y += p.vy * STEG;
      }
      if (!k.borta && !k.ranna && stot(k, M_KULA, R, p, M_KAGGLA, KR, STUDS)) { w.stot = true; falla(p); }
    }
    for (i = 0; i < w.kagglor.length; i++) for (j = i + 1; j < w.kagglor.length; j++) {
      var a = w.kagglor[i], c = w.kagglor[j];
      if (a.borta || c.borta || (!a.nere && !c.nere)) continue;
      if (stot(a, M_KAGGLA, KR, c, M_KAGGLA, KR, STUDS_K)) { w.stot = true; falla(a); falla(c); }
    }
    var stilla = true;
    for (i = 0; i < w.kagglor.length; i++) {
      p = w.kagglor[i];
      if (p.borta) continue;
      // Sidoväggarna studsar tillbaka kägglor, gropen och rännorna tar dem.
      if (p.x < VAGG_V + KR && p.vx < 0) { p.x = VAGG_V + KR; p.vx = -p.vx * STUDS_VAGG; }
      if (p.x > VAGG_H - KR && p.vx > 0) { p.x = VAGG_H - KR; p.vx = -p.vx * STUDS_VAGG; }
      if (!p.nere && (p.x < BANA_V || p.x > BANA_H)) p.nere = true;
      if (p.y < GROP || p.y > FOUL) { p.borta = true; p.nere = true; continue; }
      if (p.nere && fart(p) > 0.02) stilla = false;
    }
    if (k.borta && stilla) w.klar = true;
    if (w.t > MAX_TID) w.klar = true;
  }

  // Kör ett helt kast. Returnerar { staende: [{ n, x, y }], nere: antal som föll, ranna }.
  function korKast(banId, staende, k) {
    var w = nyttKast(banId, staende, k);
    while (!w.klar) steg(w);
    return resultat(w);
  }
  function resultat(w) {
    var kvar = w.kagglor.filter(function (p) { return !p.nere; }).map(function (p) { return { n: p.n, x: p.x, y: p.y }; });
    return { staende: kvar, nere: w.kagglor.length - kvar.length, ranna: w.kula.ranna };
  }

  // Poängen. kast = antal fällda kägglor per kast i ordning. Returnerar
  // { rutor: [{ kast: [..], summa: löpande summa eller null om den inte går att räkna än }], total, klar, ruta, iRuta }.
  // Ruta 1–4: strike (X) tar ett kast, annars två. Ruta 5: två kast, tre om man fått strike eller spare.
  function rakna(kast) {
    var rutor = [], i = 0, summa = 0, r;
    for (r = 0; r < RUTOR && i < kast.length; r++) {
      var ruta = { kast: [], summa: null };
      if (r < RUTOR - 1) {
        ruta.kast.push(kast[i]);
        if (kast[i] === 10) {
          if (i + 2 < kast.length) { summa += 10 + kast[i + 1] + kast[i + 2]; ruta.summa = summa; }
          i += 1;
        } else if (i + 1 < kast.length) {
          ruta.kast.push(kast[i + 1]);
          var tva = kast[i] + kast[i + 1];
          if (tva === 10) { if (i + 2 < kast.length) { summa += 10 + kast[i + 2]; ruta.summa = summa; } }
          else { summa += tva; ruta.summa = summa; }
          i += 2;
        } else i += 1;
      } else {
        ruta.kast = kast.slice(i, i + 3);
        var a = ruta.kast;
        var tre = a.length >= 2 && (a[0] === 10 || a[0] + a[1] === 10);
        if (a.length === 3 || (a.length === 2 && !tre)) { summa += a.reduce(function (s, x) { return s + x; }, 0); ruta.summa = summa; }
        i += a.length;
      }
      rutor.push(ruta);
    }
    // Var är man nu?
    var klar = false, nu = rutor.length - 1, iRuta = 0;
    if (!rutor.length) { nu = 0; iRuta = 0; }
    else {
      var sist = rutor[nu];
      if (nu < RUTOR - 1) {
        var fardig = sist.kast[0] === 10 || sist.kast.length === 2;
        if (fardig) { nu++; iRuta = 0; } else iRuta = 1;
      } else {
        var s5 = sist.kast, extra = s5.length >= 2 && (s5[0] === 10 || s5[0] + s5[1] === 10);
        if (s5.length === 3 || (s5.length === 2 && !extra)) klar = true; else iRuta = s5.length;
      }
    }
    var total = 0;
    rutor.forEach(function (x) { if (x.summa != null) total = x.summa; });
    return { rutor: rutor, total: klar ? total : total, klar: klar, ruta: Math.min(nu, RUTOR - 1), iRuta: iRuta };
  }

  // Ska kägglorna ställas upp på nytt före nästa kast? (ny ruta, eller i ruta 5 efter strike/spare)
  function nyUppstallning(kast) {
    var r = rakna(kast);
    if (r.klar) return false;
    if (r.iRuta === 0) return true;
    if (r.ruta === RUTOR - 1) {
      var a = r.rutor[RUTOR - 1].kast;
      if (r.iRuta === 1) return a[0] === 10;
      if (r.iRuta === 2) return a[1] === 10 || (a[0] !== 10 && a[0] + a[1] === 10) || (a[0] === 10 && a[1] === 10);
    }
    return false;
  }

  // Hur ett kast skrivs i rutan: X, /, – eller siffran. a = rutans kast, nr = vilket kast i rutan.
  function tecken(a, nr) {
    var v = a[nr];
    if (v == null) return '';
    // Stod alla tio kägglor före kastet?
    var ny = nr === 0 || (nr === 1 && a[0] === 10) || (nr === 2 && (a[1] === 10 || (a[0] !== 10 && a[0] + a[1] === 10)));
    if (ny && v === 10) return 'X';
    if (!ny && a[nr - 1] + v === 10) return '/';
    return v === 0 ? '–' : String(v);
  }

  var B = {
    BREDD: BREDD, HOJD: HOJD, MITT: MITT, BANA_V: BANA_V, BANA_H: BANA_H, RANNA: RANNA, VAGG_V: VAGG_V, VAGG_H: VAGG_H,
    FOUL: FOUL, START_Y: START_Y, R: R, KR: KR, TOPP: TOPP, STEG: STEG, RUTOR: RUTOR, MIN_X: MIN_X, MAX_X: MAX_X,
    VECKANS: VECKANS.id, OVNING: OVNING, HEM: HEM,
    bana: bana, ovningsBana: ovningsBana, friktion: friktion, nyttKast: nyttKast, steg: steg, korKast: korKast,
    resultat: resultat, rakna: rakna, nyUppstallning: nyUppstallning, tecken: tecken, klampX: klampX,
    hem: function () { return HEM.map(function (p) { return { n: p.n, x: p.x, y: p.y }; }); }
  };
  if (typeof module === 'object' && module.exports) module.exports = B; else rot.Bowling = B;
})(this);
