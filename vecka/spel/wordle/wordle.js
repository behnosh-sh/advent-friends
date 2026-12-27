// Wordle (veckokalendern 2027): regler, övningsord och veckans ord. Sidan är index.html.
// Laddas i webbläsaren (window.Wordle, efter js/hemlig.js) eller med require i node (testerna, valj-ord.js).
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : rot.Hemlig;
  var LANGD = 5, MAX = 6;
  var GULD = 3, SILVER = 4, BRONS = 5;   // högsta antal gissningar för medaljen, som i december
  var MISS = MAX + 1;                    // klarade inte ordet: räknas som 7 gissningar

  // Övningsord i klartext: decemberns (spel/wordle/), vännerna har redan sett dem.
  var OVNING = ['music', 'apple', 'tiger', 'plant', 'beach', 'chair', 'house', 'bread', 'light', 'smile',
                'river', 'cloud', 'piano', 'lemon', 'horse', 'train', 'money', 'dream', 'table'];

  // Veckans ord, valt med hemlig slump av valj-ord.js och förvrängt (Hemlig.las). Behnosh tävlar själv.
  var VECKANS =
    // VECKANS-START
    'NC7+TR0fuA=='
    // VECKANS-SLUT
  ;

  // Wordles regler: först rätt plats, sedan "finns" bara så många gånger som bokstaven finns kvar i ordet.
  function bedom(gissning, ord) {
    var svar = [], kvar = {};
    for (var i = 0; i < LANGD; i++) {
      if (gissning[i] === ord[i]) svar[i] = 'ratt';
      else kvar[ord[i]] = (kvar[ord[i]] || 0) + 1;
    }
    for (var j = 0; j < LANGD; j++) {
      if (svar[j]) continue;
      if (kvar[gissning[j]]) { svar[j] = 'finns'; kvar[gissning[j]]--; }
      else svar[j] = 'saknas';
    }
    return svar;
  }
  function medalj(n) { return n <= GULD ? 'guld' : n <= SILVER ? 'silver' : n <= BRONS ? 'brons' : ''; }
  // Värdet för resultattavlan och Mästarprovet: gissningar först, sedan tiden i tiondelar. Lägst vinner.
  function varde(n, ms) { return n * 100000 + Math.min(99999, Math.floor(ms / 100)); }

  var W = {
    LANGD: LANGD, MAX: MAX, MISS: MISS, GULD: GULD, SILVER: SILVER, BRONS: BRONS, OVNING: OVNING,
    bedom: bedom, medalj: medalj, varde: varde,
    veckans: function () { return VECKANS ? Hemlig.las(VECKANS) : null; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = W;
  else rot.Wordle = W;
})(typeof window !== 'undefined' ? window : globalThis);
