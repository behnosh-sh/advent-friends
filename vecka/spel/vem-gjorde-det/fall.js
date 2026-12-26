// Who Did It? (Vem gjorde det?): fallen och det som delas mellan sidan och kontrollera.js.
//
// Ett fall: en kort berättelse, fem misstänkta med var sitt vittnesmål, några ledtrådar.
// Regeln: alla talar sanning utom den skyldige, och den skyldige var på brottsplatsen (scen).
//
// Fälten logik/villkor används bara av kontrollera.js, som går igenom alla möjliga världar och ser till att
// exakt en misstänkt kan vara skyldig. I uttrycken finns:
//   v.<id>        var personen var (en nyckel i platser)
//   x.<namn>      ett extra sant/falskt-värde i världen (fältet extra), t.ex. om man ser grinden från hängmattan
//   C             den skyldiges id
//   nagon(plats, utom)   någon person (inte hund) utom 'utom' var på platsen
//
// Veckans riktiga fall står förvrängt i VECKANS (skapas med forvrang.js) så att det inte går att läsa i källkoden.
// Behnosh tävlar och ska inte se det. Tills det finns är VECKANS null och sidan visar bara övningsfallen.
(function (rot) {
  var OVNING = [
    {
      id: 'bullen',
      titel: 'The Last Cinnamon Bun',
      intro: [
        'Grandma Rose baked cinnamon buns for Sunday fika and put them in the pantry. At 3 pm there was one left. At 4 pm the plate was empty, apart from a few crumbs.',
        'Who ate the last bun?'
      ],
      platser: { pantry: 'the pantry', garden: 'the garden', lake: 'the lake', attic: 'the attic' },
      scen: 'pantry',
      misstankta: [
        { id: 'rose', namn: 'Grandma Rose', bild: '👵', om: 'Baked the buns',
          sager: 'I was in the garden the whole hour, picking strawberries.',
          logik: "v.rose === 'garden'" },
        { id: 'pete', namn: 'Uncle Pete', bild: '👨', om: 'Owns a leaky boat',
          sager: 'I was down at the lake, fixing the boat. All by myself, like always.',
          logik: "v.pete === 'lake'" },
        { id: 'maggie', namn: 'Aunt Maggie', bild: '👩', om: 'Loves badminton',
          sager: 'I was up in the attic looking for the old badminton set. Lily helped me.',
          logik: "v.maggie === 'attic' && v.lily === 'attic'" },
        { id: 'lily', namn: 'Lily', bild: '👧', om: 'Fifteen and bored',
          sager: 'I was in the attic with Aunt Maggie. It was SO dusty up there.',
          logik: "v.lily === 'attic' && v.maggie === 'attic'" },
        { id: 'biscuit', namn: 'Biscuit', bild: '🐶', om: 'The dog', hund: true,
          sager: 'Woof! Woof woof. (Translation: I was in the garden, digging for a bone. Very important work.)',
          logik: "v.biscuit === 'garden'" }
      ],
      ledtradar: [
        { text: 'The pantry door was closed again afterwards. Biscuit can open doors, but he has never once closed one.',
          logik: "C !== 'biscuit'" },
        { text: 'Grandma’s basket is full to the brim. Picking that many strawberries takes at least an hour.',
          logik: "v.rose === 'garden'" }
      ],
      skyldig: 'pete',
      upplosning: [
        'It was Uncle Pete!',
        'Maggie and Lily were in the attic together, so they vouch for each other. Grandma’s full basket shows she was picking strawberries all hour. Biscuit can’t close doors. That leaves Pete, the only one nobody can vouch for.',
        'He “fixed the boat” with a cinnamon bun in one hand. The boat is still leaking.'
      ]
    },
    {
      id: 'geten',
      titel: 'The Goat in the Lettuce',
      intro: [
        'At 10 am the gate to the vegetable patch was closed. At 11 am Hilda the goat was standing in the middle of it, chewing happily. Half the lettuce was gone, and so were all of Uncle Pete’s radishes.',
        'Someone opened the gate. Who?'
      ],
      platser: { patch: 'the vegetable patch', porch: 'the porch', lake: 'the lake', hammock: 'the hammock' },
      extra: ['sikt'],
      scen: 'patch',
      misstankta: [
        { id: 'rose', namn: 'Grandma Rose', bild: '👵', om: 'Hates weeding',
          sager: 'I was on the porch, shelling peas. I was there all morning.',
          logik: "v.rose === 'porch'" },
        { id: 'pete', namn: 'Uncle Pete', bild: '👨', om: 'Grew the radishes',
          sager: 'Maggie and I went down to the lake. Well, Maggie swam. I tested the water with one toe.',
          logik: "v.pete === 'lake' && v.maggie === 'lake'" },
        { id: 'maggie', namn: 'Aunt Maggie', bild: '👩', om: 'Swims in any weather',
          sager: 'I swam out to the big rock and back. Pete stood on the jetty and shivered the whole time.',
          logik: "v.maggie === 'lake' && v.pete === 'lake'" },
        { id: 'lily', namn: 'Lily', bild: '👧', om: 'Has a phone full of goat selfies',
          sager: 'I was in the hammock with my phone. I didn’t see a single person anywhere near the gate.',
          logik: "v.lily === 'hammock' && !(x.sikt && nagon('patch', 'lily'))" },
        { id: 'biscuit', namn: 'Biscuit', bild: '🐶', om: 'The dog', hund: true,
          sager: 'Woof. Zzz. (Translation: I was asleep under the hammock. Big job.)',
          logik: "v.biscuit === 'hammock'" }
      ],
      ledtradar: [
        { text: 'From the hammock you have a perfect view of the vegetable patch gate.',
          logik: 'x.sikt' },
        { text: 'The gate has a latch at the top. Biscuit can’t reach it, even when he jumps.',
          logik: "C !== 'biscuit'" }
      ],
      skyldig: 'lily',
      upplosning: [
        'It was Lily!',
        'Pete and Maggie were at the lake together, so they vouch for each other. Biscuit can’t reach the latch. If Grandma Rose had opened the gate, Lily would have seen her from the hammock. But Lily says she saw nobody. So either the gate opened by itself, or Lily isn’t telling the truth.',
        'She wanted a selfie with Hilda in the lettuce. It came out great.'
      ]
    }
  ];

  var VECKANS = null;

  // Förvrängning: XOR med en enkel slumpföljd från en fast nyckel, sedan base64. Inte säkert, bara oläsligt.
  var NYCKEL = 'vem-gjorde-det-2027';
  function hash(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return h >>> 0;
  }
  function slump(fro) {
    var a = fro;
    return function () {
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function blanda(bytes) {
    var r = slump(hash(NYCKEL)), ut = new Uint8Array(bytes.length);
    for (var i = 0; i < bytes.length; i++) ut[i] = bytes[i] ^ Math.floor(r() * 256);
    return ut;
  }
  function tillBase64(bytes) {
    if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
    var s = ''; bytes.forEach(function (b) { s += String.fromCharCode(b); }); return btoa(s);
  }
  function franBase64(text) {
    if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(text, 'base64'));
    var s = atob(text), b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return b;
  }
  function forvrang(fall) { return tillBase64(blanda(new TextEncoder().encode(JSON.stringify(fall)))); }
  function avkoda(text) { return JSON.parse(new TextDecoder().decode(blanda(franBase64(text)))); }

  var api = {
    OVNING: OVNING,
    veckans: function () { return VECKANS ? avkoda(VECKANS) : null; },
    forvrang: forvrang,
    avkoda: avkoda
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else rot.VemGjordeDet = api;
})(this);
