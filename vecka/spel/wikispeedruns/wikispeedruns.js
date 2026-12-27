// Wikispeedruns-veckan: logiken utan sidan, så att den går att testa i node.
// Alla spelar samma prompt ur Wikispeedruns arkiv hela veckan (wikispeedruns.com/play/<nr>, går utan inloggning).
// Veckans prompt står förvrängd (js/hemlig.js), eftersom Behnosh tävlar själv. Övningarna är andra arkivprompter.
(function (rot) {
  // Veckans prompt: { nr, start, mal, min } där min är färst klick på arkivets topplista (hämtad 2026-12-26).
  var VECKANS = [
    // VECKANS-START
    'TWm/FENWyYuW6QpfQIrP62stH7IgSGIILz11jlvxpuiu/FRjU0C58hTcNLnH4J4naE55y/PqXyRAps47PfvGGwXZ'
    // VECKANS-SLUT
  ][0];

  // Övningsprompter ur arkivet: [nr, start, mål, färst klick på topplistan].
  var OVNING = [
    // OVNING-START
    [13,"Lion's mane jellyfish","Jennifer Aniston",3],
    [17,"Betty White","IKEA",3],
    [200,"Harry Potter","Eucalyptus",3],
    [246,"Watch","Potato chip",3],
    [350,"Cat","Salvador Dalí",3],
    [487,"American literature","Butterfly",3],
    [695,"Genghis Khan","Christopher Nolan",3],
    [949,"Astronomer","Rainforest",3],
    [1016,"Kinetic energy","Midas",3],
    [1030,"Phobophobia","Tortoise",3],
    [1054,"Nash equilibrium","Nintendo",3],
    [1132,"Passion fruit (fruit)","Maraca",3],
    [1238,"Beetle","Gollum",3],
    [1308,"Aquaculture","SpongeBob SquarePants",3],
    [1370,"Lemon","Chris Hemsworth",3],
    [1422,"North Korea","Croissant",3],
    [1694,"Duck, duck, goose","Chili oil",3],
    [1731,"Pneumonoultramicroscopicsilicovolcanoconiosis","Cheeseburger",3],
    [1804,"Goku","Pythagorean theorem",3],
    [1914,"100 metres hurdles","Batman",3]
    // OVNING-SLUT
  ];

  function prompt(rad) { return { nr: rad[0], start: rad[1], mal: rad[2], min: rad[3] }; }

  // 'fore' innan veckans lördag, annars 'oppen'. Arkivprompten finns redan, så hela veckan och efteråt går lika bra.
  function lage(lordag, idag) { return idag < lordag ? 'fore' : 'oppen'; }

  function spelaLank(nr) { return 'https://wikispeedruns.com/play/' + nr; }

  function normalisera(t) {
    return String(t || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  // Plockar ut klick och tid ur delningstexten. Två varianter:
  //   efter en runda:   "WikiSpeedruns\nLoneliness\n15 🖱️\n823.542 ⏱️\nhttps://wikispeedruns.com/play/1564"
  //   från topplistan:  "WikiSpeedruns 1564\nLoneliness\n15 🖱️\n823.542 ⏱️"
  // Bara startartikeln står med. Numret står i länken eller på första raden; saknas båda jämförs startartikeln.
  // Från iPhone kan texten komma URL-kodad.
  function lasDelning(text, p) {
    text = String(text || '');
    if (/%[0-9A-F]{2}/i.test(text)) {
      try { text = decodeURIComponent(text.replace(/\+/g, ' ')); } catch (e) { /* inte URL-kodad ändå */ }
    }
    var klick = text.match(/(\d+)\s*🖱/), tid = text.match(/(\d+(?:[.,]\d+)?)\s*⏱/);
    if (!/wikispeedruns/i.test(text) || !klick || !tid) {
      return { fel: 'This doesn’t look like a Wikispeedruns result. Paste the whole text from Share.' };
    }
    var nr = text.match(/wikispeedruns\.com\/play\/(\d+)/i) || text.match(/WikiSpeedruns[ \t]+(\d+)/i);
    if (nr) {
      if (+nr[1] !== p.nr) return { fel: 'That’s prompt #' + nr[1] + '. This one is #' + p.nr + ' (' + p.start + ' → ' + p.mal + ').' };
    } else {
      var rader = text.split(/\r?\n/).map(function (r) { return r.trim(); }).filter(Boolean);
      var i = rader.findIndex(function (r) { return /^wikispeedruns$/i.test(r); });
      var start = i >= 0 ? (rader[i + 1] || '').split(/\s*->\s*/)[0] : '';
      if (normalisera(start) !== normalisera(p.start)) {
        return { fel: 'That’s not this prompt. Start at ' + p.start + ' and go to ' + p.mal + '.' };
      }
    }
    var k = parseInt(klick[1], 10), s = parseFloat(tid[1].replace(',', '.'));
    if (!(k >= 1) || !(s > 0)) return { fel: 'Couldn’t read clicks and time. Paste the whole text from Share.' };
    return { klick: k, sek: s };
  }

  // Jämförbart värde, lägst vinner: färst klick, sedan lägst tid (samma som decemberns Wikipedia-lucka).
  function varde(r) { return r.klick * 100000 + Math.round(r.sek * 10); }

  // Medaljer mot arkivets topplista: guld högst 1 klick fler än den bästa, silver högst 3 fler, brons för alla framme.
  var GULD = 1, SILVER = 3;
  function medalj(klick, min) { return klick <= min + GULD ? 'guld' : klick <= min + SILVER ? 'silver' : 'brons'; }

  function tid(sek) {
    var m = Math.floor(sek / 60), s = sek - m * 60;
    return m ? m + ' min ' + Math.floor(s) + ' s' : s.toFixed(1) + ' s';
  }

  function veckans(Hemlig) { return prompt(Hemlig.las(VECKANS)); }

  var api = { veckans: veckans, OVNING: OVNING.map(prompt), lage: lage, spelaLank: spelaLank, lasDelning: lasDelning,
    varde: varde, medalj: medalj, tid: tid, GULD: GULD, SILVER: SILVER };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else rot.Wikispeedruns = api;
})(this);
