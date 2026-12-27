// Memory (vännernas veckokalender 2027, lördag 25 september). Motiven och korten.
// Spelet är vännernas lucka 17 från december (spel/memory/), med motiven från familjens spelsamling
// (adventskalender, spelsamling/spel/memory/) i stället för jul. Fungerar i webbläsaren (window.Memory)
// och i node (require), så att testerna och valj-bana.js kan använda samma kod.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : rot.Hemlig;

  // Veckans bana: ett hemligt frö, förvrängt (valj-bana.js). Fröet bestämmer var korten ligger, hur figuren
  // flyttar dem och vilka avbrott som kommer, så alla får exakt samma omgång. Läs det inte i klartext.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'NCnuRwQVt8uU/k4JAtXI/hdxTeEwXSkI'
    // VECKANS-SLUT
  );

  // Varje motiv har 9 bilder till paren, en figur som flyttar korten och ett eget avbrott.
  // Veckans omgång spelas alltid med Animals (Behnosh). Motivet byter bara bilderna, inte var korten ligger.
  var TEMAN = {
    djur:  { namn: 'Animals', bild: '🦊',
             motiv: ['🦊', '🦉', '🐻', '🐧', '🐢', '🦔', '🐙', '🦋', '🐸'],
             motivNamn: ['fox', 'owl', 'bear', 'penguin', 'turtle', 'hedgehog', 'octopus', 'butterfly', 'frog'],
             bus: '🐦‍⬛', busNamn: 'the Magpie', busKort: 'Magpie', busHen: 'her', avbrott: 'Feeding time at the zoo!' },
    fika:  { namn: 'Bakery', bild: '🧁',
             motiv: ['🍩', '🧁', '🍓', '🍉', '🍕', '🥐', '🍪', '🍦', '🍫'],
             motivNamn: ['donut', 'cupcake', 'strawberry', 'watermelon', 'pizza', 'croissant', 'cookie', 'ice cream', 'chocolate'],
             bus: '🐭', busNamn: 'the Mouse', busKort: 'Mouse', busHen: 'her', avbrott: 'Rush hour at the bakery!' },
    rymd:  { namn: 'Space', bild: '🚀',
             motiv: ['🚀', '🪐', '🌙', '⭐', '☄️', '👽', '🛸', '🌍', '🔭'],
             motivNamn: ['rocket', 'planet', 'moon', 'star', 'comet', 'alien', 'flying saucer', 'Earth', 'telescope'],
             bus: '🕳️', busNamn: 'the Black Hole', busKort: 'Black Hole', busHen: 'it', avbrott: 'Call from the space station!' }
  };
  var ORDNING = ['djur', 'fika', 'rymd'];
  var VECKANS_MOTIV = 'djur';

  var PAR = 9;
  var BUS = PAR;          // kortvärdet för figuren som flyttar korten
  var ANTAL = PAR * 2 + 2;

  // Slumpgenerator med frö (cyrb53-hash + mulberry32, samma som Advent.skapaSlump).
  function hashStrang(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 ^ h1) >>> 0;
  }
  function skapaSlump(fro) {
    var a = hashStrang(String(fro));
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function blanda(arr, slump) {
    for (var j = arr.length - 1; j > 0; j--) {
      var r = Math.floor(slump() * (j + 1));
      var t = arr[j]; arr[j] = arr[r]; arr[r] = t;
    }
    return arr;
  }

  // Kortens platser för ett frö: 9 par + 2 figurer.
  function lagg(fro) {
    var k = [];
    for (var i = 0; i < PAR; i++) k.push(i, i);
    k.push(BUS, BUS);
    return blanda(k, skapaSlump(fro));
  }
  var veckansLaggning = VECKANS ? lagg(VECKANS).join(',') : '';

  // Ett övningsfrö. Slumpas om om korten skulle ligga som i veckans omgång.
  function ovningsFro(slump) {
    for (;;) {
      var fro = 'ovning-' + Math.floor(slump() * 4294967296);
      if (fro !== VECKANS && lagg(fro).join(',') !== veckansLaggning) return fro;
    }
  }

  var Memory = { VECKANS: VECKANS, TEMAN: TEMAN, ORDNING: ORDNING, VECKANS_MOTIV: VECKANS_MOTIV, PAR: PAR, BUS: BUS, ANTAL: ANTAL,
    skapaSlump: skapaSlump, blanda: blanda, lagg: lagg, ovningsFro: ovningsFro };
  if (typeof module !== 'undefined' && module.exports) module.exports = Memory;
  else rot.Memory = Memory;
})(typeof window !== 'undefined' ? window : globalThis);
