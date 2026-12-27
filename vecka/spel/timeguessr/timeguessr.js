// TimeGuessr-veckan: logiken utan sidan, så att den går att testa i node.
// Alla spelar samma Daily hela veckan: den från veckans lördag. På lördagen är det dagens Daily,
// resten av veckan spelas den via TimeGuessrs gratis arkiv (timeguessr.com/archive?month=ÅÅÅÅ-MM).
(function (rot) {
  // Nr 1245 var 27 okt 2026 (Behnoshs delningstext), nr 1280 = 1 dec och 1305 = 26 dec 2026 (arkivet),
  // ett nummer per dag. TimeGuessr byter vid midnatt brittisk tid, så "idag" räknas i Europe/London.
  var NR_BAS = 1245, DATUM_BAS = Date.UTC(2026, 9, 27);
  var DAG = 86400000;

  function utc(datum) { var d = datum.split('-'); return Date.UTC(+d[0], +d[1] - 1, +d[2]); }

  // 'ÅÅÅÅ-MM-DD' → Dailyns nummer den dagen.
  function nummer(datum) { return NR_BAS + Math.round((utc(datum) - DATUM_BAS) / DAG); }

  // Dagens datum i London, 'ÅÅÅÅ-MM-DD'.
  function londonDatum(nu) {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(nu);
  }

  // 'fore' innan lördagens Daily finns, 'lordag' när den är dagens Daily, 'efter' när den ligger i arkivet.
  function lage(lordag, idag) { return idag < lordag ? 'fore' : idag === lordag ? 'lordag' : 'efter'; }

  function spelaLank(lordag, idag) {
    var l = lage(lordag, idag);
    if (l === 'fore') return null;
    if (l === 'lordag') return 'https://timeguessr.com/play?mode=daily';
    return 'https://timeguessr.com/archive?month=' + lordag.slice(0, 7);
  }

  // Plockar ut poängen ur TimeGuessrs delningstext. Två varianter finns:
  //   "TimeGuessr #1599 — 34,267/50,000\n\n1️⃣ 🏆6 639 · 📅 16y · 🌍 23.4km\n…"
  //   "TimeGuessr #1599 34,267/50,000\n🌎🟩🟩🟨 📅🟩🟩⬛ …"
  // En arkivomgång får samma nummer som originalet. Tusentalsavgränsaren kan vara komma, punkt eller mellanslag
  // (telefonens språk), och från iPhone kan texten komma URL-kodad.
  function lasDelning(text, nr, lordagText) {
    text = String(text || '');
    if (/%[0-9A-F]{2}/i.test(text)) {
      try { text = decodeURIComponent(text.replace(/\+/g, ' ')); } catch (e) { /* inte URL-kodad ändå */ }
    }
    var rad = text.match(/TimeGuessr\s*#\s*(\d+)[^\d\n]*(\d[\d.,\s\u00A0\u202F]*?)\s*\/\s*50[.,\s\u00A0\u202F]?000/i);
    if (!rad) return { fel: 'This doesn’t look like a TimeGuessr result. Play with the Play button and paste the text from Share.' };
    var deras = +rad[1];
    if (deras !== nr) return { fel: 'That’s TimeGuessr #' + deras + '. This week’s round is #' + nr + ' (' + lordagText + ').' };
    var p = +rad[2].replace(/\D/g, '');
    if (!(p >= 0 && p <= 50000)) return { fel: 'Couldn’t read the score. Paste the whole text from Share.' };
    return { poang: p };
  }

  var GULD = 40000, SILVER = 32000, BRONS = 25000;
  function medalj(p) { return p >= GULD ? 'guld' : p >= SILVER ? 'silver' : p >= BRONS ? 'brons' : ''; }

  var api = { nummer: nummer, londonDatum: londonDatum, lage: lage, spelaLank: spelaLank, lasDelning: lasDelning,
    medalj: medalj, GULD: GULD, SILVER: SILVER, BRONS: BRONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else rot.TimeGuessr = api;
})(this);
