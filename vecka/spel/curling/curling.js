// Curling: banan, fysiken och poängen, utan något som ritar. Laddas av index.html och av testerna (node).
// Måtten är i meter. x = 0 är mittlinjen, y växer uppåt mot boet. Stenen släpps vid y = START.
// Fysiken går i fasta steg (STEG sekunder), så att samma kast alltid ger samma resultat.
(function (rot) {
  var BREDD = 4.4;            // banans bredd
  var LANGD = 8.0;            // så långt banan syns (överkanten)
  var START = 0.4;            // där stenen släpps
  var HOG = 3.2;              // stenen måste helt förbi den här linjen, annars tas den bort
  var TEE = 6.2;              // boets mitt
  var RINGAR = [0.18, 0.5, 0.95, 1.4];   // knappen och ringarna, inifrån och ut
  var POANG = [4, 3, 2, 1];               // poäng för en sten som rör ringen
  var BAK = TEE + RINGAR[3];  // baklinjen: helt förbi den är stenen ute
  var R = 0.145;              // stenens radie
  var STENAR = 8;             // egna stenar per runda
  var RODA = 3;               // motståndarstenar som ligger på banan från början

  var STEG = 1 / 120;
  var FRIKTION = 0.7;         // inbromsning, m/s²
  var KURVA = 0.5;            // hur mycket skruven svänger stenen (sidoacceleration vid låg fart)
  var SOP_FRIKTION = 0.8;     // friktionen gånger detta medan man sopar
  var SOP_KURVA = 0.5;        // kurvan gånger detta medan man sopar
  var SOP_TID = 1.5;          // sekunder sopning per sten
  var STUDS = 0.9;            // hur mycket fart som blir kvar i en stöt
  var MAX_VINKEL = 0.3;       // radianer åt varje håll
  var MIN_FART = Math.sqrt(2 * FRIKTION * (HOG + 2 * R - START));   // når nätt och jämnt förbi hoglinjen
  var MAX_FART = Math.sqrt(2 * FRIKTION * (BAK - START + 4.5));      // räcker för att slå ut stenar

  function fartForKraft(kraft) {
    kraft = Math.max(0, Math.min(1, kraft));
    return MIN_FART + kraft * (MAX_FART - MIN_FART);
  }

  // Motståndarstenarna: en i boet nära mitten, en i kanten av boet och en vakt framför boet.
  function slumpaRoda(slump) {
    for (var forsok = 0; forsok < 200; forsok++) {
      var lista = [];
      var a = slump() * Math.PI * 2, d = 0.15 + slump() * 0.55;
      lista.push({ x: Math.cos(a) * d, y: TEE + Math.sin(a) * d });
      a = slump() * Math.PI * 2; d = 0.8 + slump() * 0.45;
      lista.push({ x: Math.cos(a) * d, y: TEE + Math.sin(a) * d });
      lista.push({ x: (slump() - 0.5) * 1.6, y: HOG + 1.0 + slump() * (TEE - RINGAR[3] - HOG - 1.2) });
      var ok = lista.every(function (s, i) {
        if (Math.abs(s.x) + R > BREDD / 2 - 0.2 || s.y + R > BAK) return false;
        for (var j = 0; j < i; j++) if (avstand(s, lista[j]) < 2 * R + 0.15) return false;
        return true;
      });
      if (ok) return lista.map(function (s) { return { x: s.x, y: s.y, lag: 'rod' }; });
    }
    return [{ x: 0.3, y: TEE + 0.2, lag: 'rod' }, { x: -0.9, y: TEE - 0.5, lag: 'rod' }, { x: 0.4, y: HOG + 1.3, lag: 'rod' }];
  }

  function avstand(a, b) { var dx = a.x - b.x, dy = a.y - b.y; return Math.sqrt(dx * dx + dy * dy); }
  function tillTee(s) { return Math.sqrt(s.x * s.x + (s.y - TEE) * (s.y - TEE)); }

  // Vilken ring stenen rör: 0 = knappen ... 3 = yttersta ringen, -1 = utanför boet.
  function ring(s) {
    var d = tillTee(s) - R;
    for (var i = 0; i < RINGAR.length; i++) if (d < RINGAR[i]) return i;
    return -1;
  }
  function stenPoang(s) {
    var i = ring(s);
    if (i < 0) return 0;
    return s.lag === 'rod' ? -POANG[i] : POANG[i];
  }
  // Summan, och avståndet från mitten för den egna sten som ligger närmast (avgör vid lika).
  function rakna(stenar) {
    var summa = 0, narmast = null;
    stenar.forEach(function (s) {
      summa += stenPoang(s);
      if (s.lag === 'egen' && ring(s) >= 0) {
        var d = tillTee(s);
        if (narmast === null || d < narmast) narmast = d;
      }
    });
    return { poang: summa, narmast: narmast };
  }

  // Ett kast. stenar = stenarna som ligger stilla (kopieras), kast = { vinkel, kraft, skruv: -1 vänster / 1 höger }.
  // Simuleringen stegas med steg(sopar) och är klar när allt står still.
  function nyttKast(stenar, kast) {
    var lista = stenar.map(function (s) { return { x: s.x, y: s.y, lag: s.lag, vx: 0, vy: 0, skruv: 0, vrid: s.vrid || 0 }; });
    var v = fartForKraft(kast.kraft), vinkel = Math.max(-MAX_VINKEL, Math.min(MAX_VINKEL, kast.vinkel));
    var sten = { x: 0, y: START, lag: 'egen', vx: Math.sin(vinkel) * v, vy: Math.cos(vinkel) * v, skruv: kast.skruv < 0 ? -1 : 1, vrid: 0, kastad: true };
    lista.push(sten);
    var sim = {
      stenar: lista, sten: sten, n: 0, sopKvar: SOP_TID, traffat: false, klar: false, ute: [], stotar: 0,
      steg: function (sopar) { if (!sim.klar) stega(sim, sopar); return sim.klar; }
    };
    return sim;
  }

  function stega(sim, sopar) {
    sim.n++;
    var sopNu = !!sopar && sim.sopKvar > 0 && (sim.sten.vx || sim.sten.vy) && sim.stenar.indexOf(sim.sten) !== -1;
    if (sopNu) sim.sopKvar = Math.max(0, sim.sopKvar - STEG);
    sim.soparNu = sopNu;
    var rorelse = false;
    sim.stenar.forEach(function (s) {
      var v = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
      if (!v) return;
      var arDen = s === sim.sten && sopNu;
      var fr = FRIKTION * (arDen ? SOP_FRIKTION : 1) * STEG;
      if (v <= fr) { s.vx = 0; s.vy = 0; return; }
      var ux = s.vx / v, uy = s.vy / v;
      var nv = v - fr;
      // Skruven svänger stenen åt sidan, mer ju långsammare den går.
      // Riktningen vrids, farten ändras inte av skruven.
      var vrid = s.skruv ? Math.min(0.02, s.skruv * KURVA * (arDen ? SOP_KURVA : 1) / (nv + 0.6) * STEG / Math.max(nv, 0.05)) : 0;
      var c = Math.cos(vrid), si = Math.sin(vrid);
      s.vx = (ux * c + uy * si) * nv;
      s.vy = (uy * c - ux * si) * nv;
      s.x += s.vx * STEG;
      s.y += s.vy * STEG;
      s.vrid += (s.skruv || 0) * 1.2 * STEG;
      rorelse = true;
    });
    // Stötar mellan stenar (lika tunga).
    var L = sim.stenar;
    for (var i = 0; i < L.length; i++) for (var j = i + 1; j < L.length; j++) {
      var a = L[i], b = L[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
      if (d2 >= 4 * R * R || d2 === 0) continue;
      var d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
      var va = a.vx * nx + a.vy * ny, vb = b.vx * nx + b.vy * ny;
      var over = 2 * R - d;
      a.x -= nx * over / 2; a.y -= ny * over / 2; b.x += nx * over / 2; b.y += ny * over / 2;
      if (va - vb <= 0) continue;
      var na = (va * (1 - STUDS) + vb * (1 + STUDS)) / 2, nb = (vb * (1 - STUDS) + va * (1 + STUDS)) / 2;
      a.vx += (na - va) * nx; a.vy += (na - va) * ny;
      b.vx += (nb - vb) * nx; b.vy += (nb - vb) * ny;
      a.skruv = a === sim.sten ? a.skruv : 0;
      b.skruv = b === sim.sten ? b.skruv : 0;
      sim.traffat = true;
      sim.stotar++;
      rorelse = true;
    }
    // Ute: över sidlinjen eller helt förbi baklinjen.
    for (var k = L.length - 1; k >= 0; k--) {
      var s = L[k];
      if (Math.abs(s.x) + R > BREDD / 2 || s.y - R > BAK) { sim.ute.push(s); L.splice(k, 1); }
    }
    if (!rorelse) {
      // Den kastade stenen som inte kom helt förbi hoglinjen och inte träffade något tas bort.
      var st = sim.sten;
      if (L.indexOf(st) !== -1 && !sim.traffat && st.y - R < HOG) { sim.ute.push(st); L.splice(L.indexOf(st), 1); sim.kort = true; }
      sim.klar = true;
    }
  }

  // Kör ett kast till slut. sop = lista med [från steg, till steg) då man sopade.
  function korKast(stenar, kast, sop) {
    var sim = nyttKast(stenar, kast), max = 120 * 60;
    while (!sim.klar && sim.n < max) sim.steg(sopar(sop, sim.n));
    return sim;
  }
  function sopar(sop, n) {
    if (!sop) return false;
    for (var i = 0; i < sop.length; i++) if (n >= sop[i][0] && (sop[i][1] == null || n < sop[i][1])) return true;
    return false;
  }
  function stilla(sim) {
    return sim.stenar.map(function (s) { return { x: s.x, y: s.y, lag: s.lag, vrid: s.vrid }; });
  }

  rot.Curling = {
    BREDD: BREDD, LANGD: LANGD, START: START, HOG: HOG, TEE: TEE, RINGAR: RINGAR, POANG: POANG, BAK: BAK, R: R,
    STENAR: STENAR, RODA: RODA, STEG: STEG, SOP_TID: SOP_TID, MAX_VINKEL: MAX_VINKEL,
    fartForKraft: fartForKraft, slumpaRoda: slumpaRoda, ring: ring, stenPoang: stenPoang, rakna: rakna,
    nyttKast: nyttKast, korKast: korKast, sopar: sopar, stilla: stilla, tillTee: tillTee
  };
})(typeof window !== 'undefined' ? window : globalThis);
