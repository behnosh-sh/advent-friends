// Ice Fishing / Isfiske: logiken utan ritning, så att den kan testas i node (window.Isfiske / module.exports).
// Sjön sedd från sidan. Kroken hänger i vaket (x = 0). Fiskar simmar förbi i sidled på fem djup.
// Ett tryck släpper kroken rakt ner. Den fastnar i första fisken (eller stöveln) den möter, annars når den botten.
// Sedan vevas den upp, och först när den är uppe kan man släppa igen.
// Fasta steg på 1/120 s: samma tryck på samma steg ger samma resultat. Mått i "rutor", sjön är 10 bred.
(function () {
  var STEG = 1 / 120;
  var TID = 30;                    // sekunder per försök
  var STEG_PER_FORSOK = Math.round(TID / STEG);
  var FORSOK = 3;                  // tre försök, det bästa räknas
  var HALV = 5;                    // sjön går från x = −5 till 5, vaket i x = 0
  var KANT = 6.5;                  // utanför ±KANT finns fisken inte
  var VILA = 0.35;                 // krokens djup när den hänger i vaket
  var BOTTEN = 6.4;
  var SJUNK = 5;                   // krokens fart nedåt, rutor/s
  var VEVA_TOM = 6;                // vevfart utan fisk
  var KROK_R = 0.05;               // hur nära fisken kroken måste vara i sidled (utöver halva fisken)

  // Fem djup, grundast först. Grunda fiskar är små och snabba (svåra att pricka men snabba att veva upp),
  // djupa är stora och långsamma (lätta att pricka men tar tid). Vikt i kg.
  var ARTER = [
    { namn: 'roach',     djup: 1.25, langd: 0.8, fart: 2.9, glapp: [2.4, 4.6], veva: 4.4, vikt: [0.10, 0.25] },
    { namn: 'perch',     djup: 2.2,  langd: 1.0, fart: 2.3, glapp: [2.6, 5.0], veva: 3.8, vikt: [0.20, 0.45] },
    { namn: 'whitefish', djup: 3.15, langd: 1.25, fart: 1.85, glapp: [3.0, 5.6], veva: 3.3, vikt: [0.40, 0.90] },
    { namn: 'zander',    djup: 4.1,  langd: 1.55, fart: 1.45, glapp: [3.4, 6.2], veva: 2.8, vikt: [0.80, 1.80] },
    { namn: 'pike',      djup: 5.15, langd: 2.1, fart: 1.1,  glapp: [4.0, 7.0], veva: 2.3, vikt: [1.50, 4.00] }
  ];
  var STOVEL = { namn: 'boot', langd: 0.75, fart: 0.55, veva: 1.6 };
  var HOJD = 0.32;                 // fiskens halva höjd, där kroken kan haka i

  function intervall(slump, a) { return a[0] + slump() * (a[1] - a[0]); }

  // Veckans sjö: alla fiskar som simmar förbi under försöket, och stövlar.
  // Fisk: { id, art, rad, x0, t0, fart (med tecken), vikt }. x(t) = x0 + fart * (t − t0).
  function sjo(slump) {
    var fiskar = [], id = 0;
    ARTER.forEach(function (A, rad) {
      var riktning = slump() < 0.5 ? 1 : -1;
      // Börja långt före t = 0 så att det redan simmar fisk i sjön när försöket börjar.
      var t = -2 * KANT / A.fart + slump() * 2;
      while (t < TID + 1) {
        var fart = A.fart * (0.85 + slump() * 0.3) * riktning;
        var vikt = Math.round(intervall(slump, A.vikt) * 100) / 100;
        fiskar.push({ id: id++, art: rad, rad: rad, x0: -riktning * KANT, t0: t, fart: fart, vikt: vikt });
        t += intervall(slump, A.glapp);
        // Ibland kommer nästa fisk i samma rad från andra hållet.
        if (slump() < 0.3) riktning = -riktning;
      }
    });
    // Två stövlar som driver sakta på djup 3 och 4 (raderna för sik och gös), mitt i bilden en stund.
    [2, 3].forEach(function (rad) {
      var r = slump() < 0.5 ? 1 : -1;
      var mitt = 4 + slump() * (TID - 8);           // när stöveln är i vaket
      var fart = STOVEL.fart * (0.8 + slump() * 0.4) * r;
      fiskar.push({ id: id++, art: 'stovel', rad: rad, x0: 0, t0: mitt, fart: fart, vikt: 0, stovel: true });
    });
    return fiskar;
  }

  function x(f, t) { return f.x0 + f.fart * (t - f.t0); }
  function djup(f) { return ARTER[f.rad].djup + (f.stovel ? 0.12 : 0); }
  function langd(f) { return f.stovel ? STOVEL.langd : ARTER[f.art].langd; }
  function vevfart(f) { return f.stovel ? STOVEL.veva : ARTER[f.art].veva; }
  function synlig(f, t) { var v = x(f, t); return v > -KANT && v < KANT; }

  // Ett försök. tryck: lista med steg då man tryckte (tryck när kroken inte hänger i vaket gör inget).
  function nyttForsok(fiskar) {
    var f = {
      fiskar: fiskar,
      n: 0,                       // steg som gått
      krok: { lage: 'vilar', y: VILA, fisk: null },
      fangst: [],                 // fångade fiskar i ordning
      bom: 0, stovlar: 0,
      tagna: {},                  // id på fiskar som är fångade (finns inte kvar i sjön)
      klar: false,
      handelse: null              // senaste stegets händelse: 'napp', 'upp', 'bom', 'stovel'
    };
    f.tid = function () { return f.n * STEG; };
    f.kanSlappa = function () { return !f.klar && f.krok.lage === 'vilar'; };
    f.slapp = function () { if (!f.kanSlappa()) return false; f.krok.lage = 'sjunker'; return true; };
    f.steg = function () {
      if (f.klar) return;
      f.handelse = null;
      f.n++;
      var t = f.tid(), k = f.krok;
      if (k.lage === 'sjunker') {
        var y0 = k.y, y1 = Math.min(BOTTEN, k.y + SJUNK * STEG), traff = null, basta = Infinity;
        for (var i = 0; i < fiskar.length; i++) {
          var fi = fiskar[i];
          if (f.tagna[fi.id]) continue;
          var d = djup(fi);
          if (d + HOJD < y0 || d - HOJD > y1) continue;
          if (Math.abs(x(fi, t)) > langd(fi) / 2 + KROK_R) continue;
          if (d < basta) { basta = d; traff = fi; }
        }
        if (traff) {
          k.lage = 'vevar'; k.fisk = traff; f.tagna[traff.id] = true;
          k.y = Math.max(y0, djup(traff) - HOJD);
          k.dx = x(traff, t);       // var på fisken kroken satt, så att den ritas rätt
          f.handelse = traff.stovel ? 'stovel' : 'napp';
        } else {
          k.y = y1;
          if (y1 >= BOTTEN) { k.lage = 'vevar'; k.fisk = null; f.bom++; f.handelse = 'bom'; }
        }
      } else if (k.lage === 'vevar') {
        k.y -= (k.fisk ? vevfart(k.fisk) : VEVA_TOM) * STEG;
        if (k.y <= VILA) {
          k.y = VILA;
          if (k.fisk && !k.fisk.stovel) { f.fangst.push(k.fisk); f.handelse = 'upp'; }
          if (k.fisk && k.fisk.stovel) f.stovlar++;
          k.lage = 'vilar'; k.fisk = null;
        }
      }
      if (f.n >= STEG_PER_FORSOK) {
        // En fisk som hakat på räknas fast den inte hunnit upp.
        if (k.fisk && !k.fisk.stovel) f.fangst.push(k.fisk);
        k.fisk = null;
        f.klar = true;
      }
    };
    return f;
  }

  // Kör ett försök från början med de sparade trycken, fram till steg `till` (eller till slutet).
  function spelaUpp(fiskar, tryck, till) {
    var f = nyttForsok(fiskar), j = 0;
    var slut = till == null ? STEG_PER_FORSOK : Math.min(till, STEG_PER_FORSOK);
    while (f.n < slut) {
      while (j < tryck.length && tryck[j] <= f.n) { f.slapp(); j++; }
      f.steg();
    }
    return f;
  }

  function resultat(f) {
    var vikt = f.fangst.reduce(function (s, fi) { return s + fi.vikt; }, 0);
    return { fiskar: f.fangst.length, vikt: Math.round(vikt * 100) / 100, arter: f.fangst.map(function (fi) { return fi.art; }), bom: f.bom, stovlar: f.stovlar };
  }

  // Bättre försök: fler fiskar, vid lika tyngre fångst.
  function battre(a, b) { return !b || a.fiskar > b.fiskar || (a.fiskar === b.fiskar && a.vikt > b.vikt); }
  function basta(lista) { return lista.reduce(function (b, r) { return battre(r, b) ? r : b; }, null); }

  var api = {
    STEG: STEG, TID: TID, STEG_PER_FORSOK: STEG_PER_FORSOK, FORSOK: FORSOK, HALV: HALV, KANT: KANT,
    VILA: VILA, BOTTEN: BOTTEN, HOJD: HOJD, ARTER: ARTER, STOVEL: STOVEL,
    sjo: sjo, x: x, djup: djup, langd: langd, synlig: synlig,
    nyttForsok: nyttForsok, spelaUpp: spelaUpp, resultat: resultat, battre: battre, basta: basta
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.Isfiske = api;
})();
