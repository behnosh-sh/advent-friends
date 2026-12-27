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
