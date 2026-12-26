// Who Did It? (Vem gjorde det?): fallen och det som delas mellan sidan, kontrollera.js och forvrang.js.
//
// Ett fall: en kort berättelse och fem misstänkta som var och en säger var de var (gratis). Sedan kan man
// ställa två frågor till var och en (samma två frågor till alla) och titta på några platser. Varje fråga och
// plats lägger till 15 sekunder. Alla talar sanning utom den skyldige, som kan ljuga. Platserna ljuger aldrig.
//
// Fälten logik används bara av kontrollera.js, som går igenom alla möjliga världar och ser till att exakt en
// misstänkt kan vara skyldig när man vet allt, och räknar hur få frågor/platser som räcker. I uttrycken finns:
//   v.<id>   var personen var under den viktiga timmen: 'inne' (på brottsplatsen) eller 'ute'
//   x.<namn> ett extra sant/falskt-värde i världen (listan extra), t.ex. om någon duschade
//   C        den skyldiges id
// Den skyldige var alltid 'inne'. Den som inte är skyldig talar alltid sanning.
//
// Veckans riktiga fall står förvrängt i VECKANS (skapas med forvrang.js) så att det inte går att läsa i källkoden.
// Behnosh tävlar och ska inte se det. Tills det finns är VECKANS null och sidan visar bara övningsfallen.
(function (rot) {
  var OVNING = [
    {
      id: 'mattan',
      titel: 'The Muddy Rug',
      intro: [
        'It rained all morning and stopped at noon. At 2 pm Grandma Rose’s brand-new white rug was spotless. At 3 pm there were muddy boot prints all over it.',
        'Who walked on the rug?'
      ],
      fragor: { sag: 'Did you see or hear anything?', skor: 'Can I see your shoes?' },
      extra: ['regn'],
      misstankta: [
        { id: 'rose', namn: 'Grandma Rose', bild: '👵', om: 'Owns the rug',
          sager: 'I was napping upstairs from 2 to 3. I always do.',
          svar: { sag: 'Nothing at all. I was fast asleep.',
                  skor: 'My wellies? They’re in the car. I haven’t worn them for weeks. I’m in my slippers.' },
          logik: { sager: "v.rose === 'ute'", sag: 'true', skor: "C !== 'rose'" } },
        { id: 'pete', namn: 'Uncle Pete', bild: '👨', om: 'Fixes things, sort of',
          sager: 'I was in the shed all afternoon, fixing the lawnmower.',
          svar: { sag: 'Only the lawnmower. That thing is LOUD.',
                  skor: 'My wellies are by the door. They’re a bit wet from the rain, that’s all.' },
          logik: { sager: "v.pete === 'ute'", sag: 'true', skor: 'x.regn' } },
        { id: 'maggie', namn: 'Aunt Maggie', bild: '👩', om: 'Swims in any weather',
          sager: 'I was down at the lake, swimming.',
          svar: { sag: 'Just ducks. Lots of ducks.',
                  skor: 'Yes, my wellies are filthy. I walked across the meadow to the lake this morning, in the pouring rain. It was a swamp.' },
          logik: { sager: "v.maggie === 'ute'", sag: 'true', skor: 'true' } },
        { id: 'lily', namn: 'Lily', bild: '👧', om: 'Always on a video call',
          sager: 'I was in my room, on a video call with my friend Ava.',
          svar: { sag: 'Grandma was snoring next door the whole call. Ava could hear it!',
                  skor: 'Sneakers. I never wear those ugly wellies.' },
          logik: { sager: "v.lily === 'ute'", sag: "v.rose === 'ute'", skor: "C !== 'lily'" } },
        { id: 'holm', namn: 'Mr. Holm', bild: '🧔', om: 'The neighbor',
          sager: 'I knocked on the front door to borrow a ladder. Nobody answered, so I went home.',
          svar: { sag: 'Someone was whistling round the back. Badly.',
                  skor: 'Sandals. It’s summer!' },
          logik: { sager: "v.holm === 'ute'", sag: 'true', skor: "C !== 'holm'" } }
      ],
      platser: [
        { id: 'matta', namn: 'The rug', text: 'Big boot prints with a zigzag pattern. They go from the back door to the sofa and back again.', logik: 'true' },
        { id: 'hylla', namn: 'The boot rack', text: 'Three pairs of zigzag wellies. Maggie’s are big and caked in dry, cracked mud. Pete’s are big, clean and dripping wet. Lily’s are small, clean and dry.',
          logik: "!x.regn && C !== 'maggie' && C !== 'lily'" },
        { id: 'bakdorr', namn: 'The back door', text: 'The garden hose is lying on the steps, still dripping.', logik: 'true' },
        { id: 'framdorr', namn: 'The front door', text: 'Wet sandal prints on the front steps. They come up to the door, turn around and leave.', logik: "C !== 'holm'" }
      ],
      skyldig: 'pete',
      upplosning: [
        'It was Uncle Pete!',
        'Lily’s wellies are far too small for those prints. Mr. Holm came in sandals, you can see it on the front steps. Grandma was snoring so loudly that even Ava heard it.',
        'Maggie’s wellies look guilty, but the mud on them is dry and cracked, so it’s from the morning. Pete says his wellies are wet from the rain. But the rain stopped at noon, and everyone else’s wellies are dry. He rinsed them with the garden hose.',
        'He only came in for a glass of lemonade.'
      ]
    },
    {
      id: 'glassen',
      titel: 'The Vanishing Ice Cream',
      intro: [
        'Grandma Rose bought a big tub of strawberry ice cream for the midsummer party. At 6 pm it was in the kitchen freezer. At 7 pm the tub was in the bin. Empty. Licked clean.',
        'Who ate the ice cream?'
      ],
      fragor: { sag: 'Did you see or hear anything?', hander: 'Can I see your hands?' },
      extra: ['dusch'],
      misstankta: [
        { id: 'rose', namn: 'Grandma Rose', bild: '👵', om: 'Bought the ice cream',
          sager: 'I was up the ladder in the garden all hour, hanging paper lanterns.',
          svar: { sag: 'From the ladder I could see Pete at the barbecue. He burned three sausages. Three!',
                  hander: 'Covered in glue. Lanterns don’t hang themselves, you know.' },
          logik: { sager: "v.rose === 'ute'", sag: "v.pete === 'ute'", hander: 'true' } },
        { id: 'pete', namn: 'Uncle Pete', bild: '👨', om: 'In charge of the barbecue',
          sager: 'I was at the barbecue the whole time. Someone has to watch the sausages.',
          svar: { sag: 'I heard the freezer door slam around half past six. And the water pipes were quiet all hour. Normally they bang like drums when anyone takes a shower.',
                  hander: 'They smell of sausage. Sorry.' },
          logik: { sager: "v.pete === 'ute'", sag: '!x.dusch', hander: 'true' } },
        { id: 'maggie', namn: 'Aunt Maggie', bild: '👩', om: 'Takes ages to get ready',
          sager: 'I was in the shower, getting ready for the party. It takes time to look this good.',
          svar: { sag: 'I heard Lily giggling in the kitchen around half past six.',
                  hander: 'Clean. I just washed them.' },
          logik: { sager: "v.maggie === 'ute' && x.dusch", sag: "v.lily === 'inne'", hander: 'true' } },
        { id: 'lily', namn: 'Lily', bild: '👧', om: 'Making the party playlist',
          sager: 'I was in the hammock making a playlist for the party.',
          svar: { sag: 'Grandma dropped a lantern on my head. Twice. Apart from that, nothing.',
                  hander: 'Sticky? Oh. That’s from my lollipop. I swear.' },
          logik: { sager: "v.lily === 'ute'", sag: "v.rose === 'ute'", hander: 'true' } },
        { id: 'biscuit', namn: 'Biscuit', bild: '🐶', om: 'The dog',
          sager: 'Woof! (Translation: I was a very good boy. The whole time.)',
          svar: { sag: 'Woof woof woof! (Translation: Someone gave me the last spoonful. Best day of my life.)',
                  hander: 'Woof. (Translation: Paws. They’re called paws.)' },
          logik: { sager: 'true', sag: "C !== 'biscuit'", hander: 'true' } }
      ],
      platser: [
        { id: 'frys', namn: 'The freezer', text: 'The freezer is high up and the door is stiff. You need both hands and a good pull to open it.', logik: "C !== 'biscuit'" },
        { id: 'soptunna', namn: 'The bin', text: 'The empty tub, a spoon and a napkin with a pink smudge. Strawberry, by the smell of it.', logik: 'true' },
        { id: 'badrum', namn: 'The bathroom', text: 'Maggie’s make-up bag is on the shelf. The window looks out on the kitchen door.', logik: 'true' },
        { id: 'hangmatta', namn: 'The hammock', text: 'Lily’s phone is lying in the hammock, next to a half-eaten lollipop.', logik: 'true' }
      ],
      skyldig: 'maggie',
      upplosning: [
        'It was Aunt Maggie!',
        'Grandma saw Pete at the barbecue the whole hour, so it wasn’t him, and he’s telling the truth. He says the water pipes were quiet all hour, and they always bang when someone showers.',
        'So Maggie wasn’t in the shower. She’s lying, and only the one who did it lies. She even tried to blame Lily, whose sticky hands are just lollipop. And Biscuit can’t open the freezer anyway.',
        'She shared the last spoonful with Biscuit. He has forgiven her for everything.'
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
