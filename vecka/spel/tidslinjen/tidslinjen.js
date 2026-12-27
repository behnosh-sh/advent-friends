// Which Came First? (Tidslinjen): lekarna och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// Ett kort ligger på tidslinjen från start. Varje nytt kort läggs i en lucka mellan korten. Rätt plats ger en poäng.
// Fel plats kostar ett av tre liv, och kortet flyttas till rätt plats. Slut efter tre fel eller när leken är slut.
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var OVNING = nod ? require('./kort.js') : g.TIDSLINJEN_OVNING;
  var LIV = 3;

  // Veckans lek (45 kort i bestämd ordning, samma för alla), skriven med valj-veckans.js. Förvrängd, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    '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'
    // VECKANS-SLUT
  );

  // Läget: tidslinje = [{ k: index i leken, ok: rätt lagt (startkortet räknas som rätt), start: true för startkortet }]
  // i årtalsordning, nasta = index i leken för kortet som ska läggas, liv, poang (rätt lagda kort), slut.
  function nytt() {
    return { tidslinje: [{ k: 0, ok: true, start: true }], nasta: 1, liv: LIV, poang: 0, slut: false };
  }

  // Passar kortet i luckan `plats` (0 = före första kortet, tidslinje.length = efter sista)? Lika år räknas som rätt.
  function passar(lek, lage, plats, kort) {
    var fore = lage.tidslinje[plats - 1], efter = lage.tidslinje[plats];
    return (!fore || lek[fore.k].y <= kort.y) && (!efter || kort.y <= lek[efter.k].y);
  }

  // Rätt lucka för ett kort: efter alla kort med samma eller tidigare år.
  function rattPlats(lek, lage, kort) {
    var i = 0;
    while (i < lage.tidslinje.length && lek[lage.tidslinje[i].k].y <= kort.y) i++;
    return i;
  }

  // Lägger nästa kort i luckan `plats`. Ger { ratt, plats } (plats = där kortet hamnade) eller null om rundan är slut.
  function lagg(lek, lage, plats) {
    if (lage.slut || lage.nasta >= lek.length) return null;
    var kort = lek[lage.nasta];
    var ratt = plats >= 0 && plats <= lage.tidslinje.length && passar(lek, lage, plats, kort);
    var dit = ratt ? plats : rattPlats(lek, lage, kort);
    lage.tidslinje.splice(dit, 0, { k: lage.nasta, ok: ratt });
    if (ratt) lage.poang++; else lage.liv--;
    lage.nasta++;
    if (lage.liv <= 0 || lage.nasta >= lek.length) lage.slut = true;
    return { ratt: ratt, plats: dit };
  }

  // Årtal som text: 79 -> "AD 79", -44 -> "44 BC".
  function ar(y) { return y < 0 ? -y + ' BC' : y < 1000 ? 'AD ' + y : String(y); }

  // Övningen blandas varje gång (startkortet också).
  function blandad(lek, slump) {
    var a = lek.slice(), r = slump || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var T = {
    LIV: LIV,
    OVNING: OVNING,
    veckans: function () { return VECKANS; },
    nytt: nytt,
    passar: passar,
    lagg: lagg,
    ar: ar,
    blandad: blandad,
    // Jämförbart värde: flest rätt lagda kort, högre är bättre. Lika = delad plats.
    varde: function (lage) { return lage.poang; }
  };
  if (nod) module.exports = T;
  else rot.Tidslinjen = T;
})(typeof window !== 'undefined' ? window : globalThis);
