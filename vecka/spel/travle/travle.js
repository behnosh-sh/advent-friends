// Travle-veckan: logiken utan sidan, så att den går att testa i node.
// Alla spelar samma rutt hela veckan: en "Challenge friends"-utmaning på travle.earth (fast länk med en egen
// topplista). Rutten valdes i hemlighet; länkens id står förvrängt i index.html (js/hemlig.js).
(function (rot) {
  // 'fore' innan veckans lördag, annars 'oppen'. Länken fungerar när som helst, så det räcker med telefonens datum.
  function lage(lordag, idag) { return idag < lordag ? 'fore' : 'oppen'; }

  function lank(id) { return 'https://travle.earth/challenge-friends/' + id; }

  // Läser Travles delningstext för en utmaning. Riktiga exempel (spelade 2026-12-26):
  //   "#travle_challenge_friends +0 (Perfect)\n✅\nhttps://travle.earth/challenge-friends/ilvzh2x3"
  //   "#travle_challenge_friends +0 (1 hint)\n✅\n…"
  //   "#travle_challenge_friends +2\n🟧🟧✅\n…"
  //   "#travle_challenge_friends (1 away) (1 hint)\n🟧🟧🟥🟧🟧\n…"   (gissningarna tog slut)
  // Enligt Travles kod kan också "(hard mode)", "(🎌)"/"(📝)" (bonusrunda) och "(2 hints)" stå med.
  // Från iPhone kan texten komma URL-kodad.
  // Svar: { vann, extra, ledtradar, perfekt, bort } eller { fel }.
  function lasDelning(text, id) {
    text = String(text || '');
    if (/%[0-9A-F]{2}/i.test(text)) {
      try { text = decodeURIComponent(text.replace(/\+/g, ' ')); } catch (e) { /* inte URL-kodad ändå */ }
    }
    var fel = 'This doesn’t look like a Travle result. Play with the Play button and paste the text from Share.';
    var rad = /#travle(\w*)([^\n]*)/i.exec(text);
    if (!rad) return { fel: fel };
    if (rad[1].toLowerCase() !== '_challenge_friends') {
      return { fel: 'That’s a different Travle game. Use the Play button here: this week’s route is a challenge link.' };
    }
    var deras = /challenge-friends\/([A-Za-z0-9]+)/.exec(text);
    if (deras && deras[1] !== id) return { fel: 'That’s a different Travle challenge. Use the Play button here to get this week’s route.' };
    var r = rad[2];
    var led = /\((\d+)\s*hints?\)/i.exec(r);
    var ledtradar = led ? +led[1] : 0;
    var plus = /(^|\s)\+(\d+)(\s|$)/.exec(r);
    var bort = /\((\d+)\s*away\)/i.exec(r);
    if (plus) return { vann: true, extra: +plus[2], ledtradar: ledtradar, perfekt: /\(Perfect\)/i.test(r) };
    if (bort) return { vann: false, bort: +bort[1], ledtradar: ledtradar };
    return { fel: 'Couldn’t read the result. Paste the whole text from Share.' };
  }

  // Poäng: gissningar över kortaste vägen (+N) plus 1 per ledtråd. Lägst vinner (beslut 2026-12-26).
  function poang(r) { return r.vann ? r.extra + r.ledtradar : null; }

  // Värde för resultattavlan senare, lägre är bättre:
  // poäng, sedan färre ledtrådar, sedan Perfect före +0. Misslyckade sist: färre "away", sedan färre ledtrådar.
  function varde(r) {
    if (r.vann) return poang(r) * 1000 + r.ledtradar * 10 + (r.perfekt ? 0 : 1);
    return 1000000 + r.bort * 1000 + r.ledtradar * 10;
  }

  var GULD = 0, SILVER = 2, BRONS = 4;
  function medalj(r) {
    var p = poang(r);
    if (p == null) return '';
    return p <= GULD ? 'guld' : p <= SILVER ? 'silver' : p <= BRONS ? 'brons' : '';
  }

  // Kort text om resultatet, t.ex. "+1 · 1 hint · 2 points".
  function beskriv(r) {
    var led = r.ledtradar ? r.ledtradar + (r.ledtradar === 1 ? ' hint' : ' hints') : 'no hints';
    if (!r.vann) return r.bort + ' away · ' + led;
    var p = poang(r);
    return (r.perfekt ? 'Perfect' : '+' + r.extra) + ' · ' + led + ' · ' + p + (p === 1 ? ' point' : ' points');
  }

  var api = { lage: lage, lank: lank, lasDelning: lasDelning, poang: poang, varde: varde, medalj: medalj, beskriv: beskriv,
    GULD: GULD, SILVER: SILVER, BRONS: BRONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else rot.Travle = api;
})(this);
