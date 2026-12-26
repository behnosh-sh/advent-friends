// Ordhjulet: logiken utan sidan. window.Ordhjulet i webbläsaren, require('./ordhjulet.js') i node
// (då med ORD och HJUL som argument till skapa()).
(function () {
  var TID = 180;            // sekunder per runda
  var MINST = 3;            // kortaste ord
  var POANG = { 3: 1, 4: 2, 5: 3, 6: 5, 7: 10 };

  function poang(ord) { return POANG[ord.length] || 0; }

  function skapa(ORD, HJUL) {
    var vanliga = {}, godkanda = {};
    ORD.vanliga.forEach(function (w) { vanliga[w] = true; godkanda[w] = true; });
    ORD.ovriga.forEach(function (w) { godkanda[w] = true; });

    // Hjulet som sträng: mittenbokstaven först, sedan de sex runt om.
    function mitt(hjul) { return hjul[0]; }

    // Alla godkända ord som går att bilda av hjulet, de vanliga för sig.
    var cache = {};
    function allaOrd(hjul) {
      if (cache[hjul]) return cache[hjul];
      var c = mitt(hjul), alla = [], van = [];
      function gar(w) {
        if (w.indexOf(c) < 0) return false;
        for (var i = 0; i < w.length; i++) if (hjul.indexOf(w[i]) < 0) return false;
        return true;
      }
      ORD.vanliga.forEach(function (w) { if (gar(w)) { alla.push(w); van.push(w); } });
      ORD.ovriga.forEach(function (w) { if (gar(w)) alla.push(w); });
      alla.sort();
      van.sort();
      return (cache[hjul] = { alla: alla, vanliga: van });
    }

    // Kontrollerar ett ord. Ger { ok: true, poang } eller { ok: false, fel: '...' }.
    function prova(hjul, ord, hittade) {
      ord = String(ord || '').toLowerCase();
      if (ord.length < MINST) return { ok: false, fel: 'kort' };
      for (var i = 0; i < ord.length; i++) {
        if (hjul.indexOf(ord[i]) < 0 || ord.indexOf(ord[i]) !== i) return { ok: false, fel: 'bokstav' };
      }
      if (ord.indexOf(mitt(hjul)) < 0) return { ok: false, fel: 'mitten' };
      if (hittade && hittade.indexOf(ord) >= 0) return { ok: false, fel: 'redan' };
      if (!godkanda[ord]) return { ok: false, fel: 'finns-inte' };
      return { ok: true, poang: poang(ord), helt: ord.length === 7 };
    }

    function summa(hittade) {
      return hittade.reduce(function (s, w) { return s + poang(w); }, 0);
    }

    // Veckans hjul ur veckans frö (en funktion som ger tal 0–1). Övningshjul: vilket som helst utom veckans.
    function veckansNr(slump) { return Math.floor(slump() * HJUL.length) % HJUL.length; }
    function ovningsHjul(veckans, slump) {
      var nr = Math.floor(slump() * (HJUL.length - 1));
      if (nr >= veckans) nr++;
      return HJUL[nr];
    }

    return {
      TID: TID, MINST: MINST, POANG: POANG, poang: poang,
      HJUL: HJUL, mitt: mitt, allaOrd: allaOrd, prova: prova, summa: summa,
      arVanligt: function (w) { return !!vanliga[w]; },
      veckansNr: veckansNr, ovningsHjul: ovningsHjul
    };
  }

  // Jämförbart värde för en runda: poäng först, vid lika flest ord.
  function varde(hittade, summa) { return summa * 1000 + hittade.length; }

  var api = { skapa: skapa, poang: poang, varde: varde, TID: TID };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.Ordhjulet = window.ORDHJUL_ORD ? Object.assign(skapa(window.ORDHJUL_ORD, window.ORDHJUL_HJUL), { varde: varde }) : api;
})();
