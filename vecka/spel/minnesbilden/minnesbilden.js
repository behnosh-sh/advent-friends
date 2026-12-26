// Snapshot (Minnesbilden): en hylla med saker visas i 10 sekunder, sedan kommer 8 frågor om den.
// Scenen och frågorna räknas fram ur ett frö, så att alla får samma bild och frågor samma vecka.
// Bilderna är Twemoji (CC-BY 4.0), filerna ligger i emoji/<kod>.svg.
// Används av index.html (window.Minnesbilden) och av testerna i node (require).
(function (rot) {
  var RADER = 3, PLATSER = 4;   // tre hyllplan med fyra platser var
  var FRAGOR = 8;

  // [kod, namn, plural, grupp, kan vara flera]. Grupper: djur, frukt, mat, sak.
  var SAKER = [
    ['1f431', 'cat', 'cats', 'djur'], ['1f436', 'dog', 'dogs', 'djur'], ['1f430', 'rabbit', 'rabbits', 'djur'],
    ['1f438', 'frog', 'frogs', 'djur'], ['1f98a', 'fox', 'foxes', 'djur'], ['1f427', 'penguin', 'penguins', 'djur'],
    ['1f989', 'owl', 'owls', 'djur'], ['1f422', 'turtle', 'turtles', 'djur'], ['1f41f', 'fish', 'fish', 'djur'],
    ['1f986', 'duck', 'ducks', 'djur'], ['1f40c', 'snail', 'snails', 'djur'], ['1f994', 'hedgehog', 'hedgehogs', 'djur'],
    ['1f41d', 'bee', 'bees', 'djur'], ['1f41e', 'ladybug', 'ladybugs', 'djur'], ['1f98b', 'butterfly', 'butterflies', 'djur'],
    ['1f42d', 'mouse', 'mice', 'djur'], ['1f437', 'pig', 'pigs', 'djur'], ['1f435', 'monkey', 'monkeys', 'djur'],
    ['1f419', 'octopus', 'octopuses', 'djur'], ['1f984', 'unicorn', 'unicorns', 'djur'],

    ['1f34e', 'apple', 'apples', 'frukt', 1], ['1f350', 'pear', 'pears', 'frukt', 1], ['1f34a', 'orange', 'oranges', 'frukt', 1],
    ['1f34b', 'lemon', 'lemons', 'frukt', 1], ['1f34c', 'banana', 'bananas', 'frukt', 1], ['1f353', 'strawberry', 'strawberries', 'frukt', 1],
    ['1f351', 'peach', 'peaches', 'frukt', 1], ['1f95d', 'kiwi', 'kiwis', 'frukt', 1], ['1f34d', 'pineapple', 'pineapples', 'frukt', 1],
    ['1f965', 'coconut', 'coconuts', 'frukt', 1], ['1f951', 'avocado', 'avocados', 'frukt', 1],

    ['1f9c0', 'cheese', 'pieces of cheese', 'mat'], ['1f35e', 'bread', 'loaves of bread', 'mat'], ['1f950', 'croissant', 'croissants', 'mat', 1],
    ['1f369', 'doughnut', 'doughnuts', 'mat', 1], ['1f36a', 'cookie', 'cookies', 'mat', 1], ['1f9c1', 'cupcake', 'cupcakes', 'mat', 1],
    ['1f95a', 'egg', 'eggs', 'mat', 1], ['1f955', 'carrot', 'carrots', 'mat', 1], ['1f33d', 'corn cob', 'corn cobs', 'mat', 1],
    ['1f968', 'pretzel', 'pretzels', 'mat', 1], ['1f36f', 'honey pot', 'honey pots', 'mat'], ['1f36c', 'candy', 'candies', 'mat', 1],
    ['1f966', 'broccoli', 'broccoli', 'mat'], ['1f9c5', 'onion', 'onions', 'mat', 1], ['1f345', 'tomato', 'tomatoes', 'mat', 1],
    ['1f96f', 'bagel', 'bagels', 'mat', 1], ['1f9c3', 'juice box', 'juice boxes', 'mat', 1],

    ['1f4a1', 'light bulb', 'light bulbs', 'sak', 1], ['1f56f', 'candle', 'candles', 'sak', 1], ['1f511', 'key', 'keys', 'sak', 1],
    ['2702', 'pair of scissors', 'pairs of scissors', 'sak'], ['270f', 'pencil', 'pencils', 'sak', 1], ['1f526', 'flashlight', 'flashlights', 'sak'],
    ['1f9f8', 'teddy bear', 'teddy bears', 'sak'], ['26bd', 'soccer ball', 'soccer balls', 'sak', 1], ['1f3c0', 'basketball', 'basketballs', 'sak', 1],
    ['1f3be', 'tennis ball', 'tennis balls', 'sak', 1], ['1f3b2', 'die', 'dice', 'sak', 1], ['1f9e9', 'puzzle piece', 'puzzle pieces', 'sak', 1],
    ['1fa80', 'yo-yo', 'yo-yos', 'sak', 1], ['1fa81', 'kite', 'kites', 'sak'], ['1f388', 'balloon', 'balloons', 'sak', 1],
    ['1f381', 'gift', 'gifts', 'sak', 1], ['1f514', 'bell', 'bells', 'sak', 1], ['1f3ba', 'trumpet', 'trumpets', 'sak'],
    ['1f3b8', 'guitar', 'guitars', 'sak'], ['1f941', 'drum', 'drums', 'sak'], ['1f9e6', 'pair of socks', 'pairs of socks', 'sak', 1],
    ['1f45f', 'sneaker', 'sneakers', 'sak'], ['1f3a9', 'top hat', 'top hats', 'sak'], ['1f453', 'pair of glasses', 'pairs of glasses', 'sak'],
    ['231a', 'watch', 'watches', 'sak'], ['1f4f7', 'camera', 'cameras', 'sak'], ['2615', 'cup of coffee', 'cups of coffee', 'sak', 1],
    ['1fad6', 'teapot', 'teapots', 'sak'], ['1f944', 'spoon', 'spoons', 'sak', 1], ['1f9c2', 'salt shaker', 'salt shakers', 'sak'],
    ['1fab4', 'potted plant', 'potted plants', 'sak'], ['1f335', 'cactus', 'cacti', 'sak', 1], ['1f9f2', 'magnet', 'magnets', 'sak'],
    ['1f528', 'hammer', 'hammers', 'sak'], ['1f9fd', 'sponge', 'sponges', 'sak', 1], ['1f9fb', 'toilet roll', 'toilet rolls', 'sak', 1],
    ['1faa5', 'toothbrush', 'toothbrushes', 'sak', 1], ['23f3', 'hourglass', 'hourglasses', 'sak'], ['1f4e6', 'box', 'boxes', 'sak', 1],
    ['1f9f6', 'ball of yarn', 'balls of yarn', 'sak', 1], ['1faa3', 'bucket', 'buckets', 'sak'], ['1f682', 'toy train', 'toy trains', 'sak'],
    ['1f680', 'rocket', 'rockets', 'sak'], ['26f5', 'sailboat', 'sailboats', 'sak'], ['1f6b2', 'bicycle', 'bicycles', 'sak'],
    ['1f3c6', 'trophy', 'trophies', 'sak'], ['1f52d', 'telescope', 'telescopes', 'sak'], ['1f9ed', 'compass', 'compasses', 'sak'],
    ['1f4fb', 'radio', 'radios', 'sak'], ['1f50b', 'battery', 'batteries', 'sak', 1], ['1f9ea', 'test tube', 'test tubes', 'sak', 1]
  ];

  // Årstidssaker per kvartal (två av dem kommer med i varje bild).
  var ARSTID = {
    1: [['26c4', 'snowman', 'snowmen', 'sak'], ['1f9e3', 'scarf', 'scarves', 'sak'], ['1f9e4', 'pair of gloves', 'pairs of gloves', 'sak'],
        ['2744', 'snowflake', 'snowflakes', 'sak', 1], ['1f6f7', 'sled', 'sleds', 'sak']],
    2: [['1f337', 'tulip', 'tulips', 'sak', 1], ['1f338', 'cherry blossom', 'cherry blossoms', 'sak', 1], ['1f423', 'chick', 'chicks', 'djur', 1],
        ['1f33c', 'daisy', 'daisies', 'sak', 1], ['1faba', 'nest', 'nests', 'sak']],
    3: [['1f349', 'watermelon slice', 'watermelon slices', 'frukt', 1], ['1f366', 'ice cream', 'ice creams', 'mat', 1],
        ['1f576', 'pair of sunglasses', 'pairs of sunglasses', 'sak'], ['1f41a', 'seashell', 'seashells', 'sak', 1], ['1f33b', 'sunflower', 'sunflowers', 'sak', 1]],
    4: [['1f383', 'pumpkin', 'pumpkins', 'sak', 1], ['1f341', 'maple leaf', 'maple leaves', 'sak', 1], ['1f344', 'mushroom', 'mushrooms', 'mat', 1],
        ['1f330', 'chestnut', 'chestnuts', 'mat', 1], ['2602', 'umbrella', 'umbrellas', 'sak']]
  };

  // Saker där frågan gäller färgen. Bara färger som syns tydligt på hyllan.
  var FARGSAKER = [
    { namn: 'heart', farger: [['2764', 'red'], ['1f9e1', 'orange'], ['1f49b', 'yellow'], ['1f49a', 'green'], ['1f499', 'blue'], ['1f49c', 'purple']] },
    { namn: 'book', farger: [['1f4d5', 'red'], ['1f4d7', 'green'], ['1f4d8', 'blue'], ['1f4d9', 'orange']] }
  ];
  var ALLA_FARGER = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];

  // Klockor: 1f550–1f55b är 1:00–12:00, 1f55c–1f567 är 1:30–12:30.
  function klocka(t, halv) { return { kod: (0x1f550 + (halv ? 12 : 0) + t - 1).toString(16), tid: t + ':' + (halv ? '30' : '00') }; }

  function sak(r) { return { kod: r[0], namn: r[1], plural: r[2], grupp: r[3], flera: !!r[4] }; }

  function blanda(lista, slump) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(slump() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function valj(lista, slump) { return lista[Math.floor(slump() * lista.length)]; }
  function heltal(a, b, slump) { return a + Math.floor(slump() * (b - a + 1)); }

  // Fyra tal i rad som innehåller n, på en slumpad plats, aldrig under 1.
  function talAlternativ(n, slump) {
    var forsta = Math.max(1, n - heltal(0, 3, slump));
    return [0, 1, 2, 3].map(function (i) { return String(forsta + i); });
  }

  var RADNAMN = ['top', 'middle', 'bottom'];

  // ---------- Scenen ----------
  // Ger { platser: [12 × { kod, namn, plural, grupp, antal, typ }], klocka, farg } i ordning rad för rad.
  function scen(slump, kvartal) {
    var antal = RADER * PLATSER;
    var arstid = blanda(ARSTID[kvartal].map(sak), slump).slice(0, 2);
    var fs = valj(FARGSAKER, slump), fv = valj(fs.farger, slump);
    var kl = klocka(heltal(1, 12, slump), slump() < 0.5);
    var vanliga = blanda(SAKER.map(sak), slump);
    // 2–4 djur, resten blandat.
    var djur = vanliga.filter(function (x) { return x.grupp === 'djur'; }).slice(0, heltal(2, 4, slump));
    // Tre platser med flera av samma sak (2–4 st), alltid saker som inte är djur.
    var ovriga = vanliga.filter(function (x) { return x.grupp !== 'djur'; });
    var flera = ovriga.filter(function (x) { return x.flera; }).slice(0, 3);
    var ensamma = ovriga.filter(function (x) { return flera.indexOf(x) < 0; }).slice(0, antal - 2 - 2 - djur.length - flera.length);
    flera.forEach(function (x) { x.antal = heltal(2, 4, slump); });
    var lista = [{ kod: kl.kod, namn: 'clock', plural: 'clocks', grupp: 'klocka', typ: 'klocka', tid: kl.tid },
                 { kod: fv[0], namn: fs.namn, plural: fs.namn + 's', grupp: 'farg', typ: 'farg', farg: fv[1] }]
      .concat(arstid, djur, flera, ensamma);
    lista.forEach(function (x) { if (!x.antal) x.antal = 1; });
    var platser = blanda(lista, slump);
    platser.forEach(function (x, i) { x.rad = Math.floor(i / PLATSER); x.plats = i % PLATSER; });
    return { platser: platser, klocka: kl.tid, kvartal: kvartal };
  }

  function sammaSak(a, b) { return a.kod === b.kod; }
  function finns(sc, kod) { return sc.platser.some(function (x) { return x.kod === kod; }); }
  function stor(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function etikett(x) { return stor(x.antal > 1 ? x.plural : x.namn); }

  // ---------- Frågorna ----------
  // Varje fråga: { text, bild (kod eller null), alt: [{ text, bild }], ratt (index), om (platsindex eller null) }.
  function fragor(sc, slump) {
    var P = sc.platser;
    var ut = [];
    function fraga(text, bild, rattAlt, felAlt, om) {
      var alt = blanda([rattAlt].concat(felAlt), slump);
      ut.push({ text: text, bild: bild, alt: alt, ratt: alt.indexOf(rattAlt), om: om });
    }
    function sakAlt(x) { return { text: etikett(x), bild: x.kod }; }
    var vanliga = P.filter(function (x) { return !x.typ; });

    // 1–2. Hur många? Två platser med flera.
    blanda(P.filter(function (x) { return x.antal > 1; }), slump).slice(0, 2).forEach(function (x) {
      var t = talAlternativ(x.antal, slump);
      var ratt = { text: String(x.antal), bild: null };
      fraga('How many ' + x.plural + ' were there?', x.kod, ratt,
        t.filter(function (v) { return v !== ratt.text; }).map(function (v) { return { text: v, bild: null }; }), P.indexOf(x));
    });

    // 3. Klockan.
    var k = P.filter(function (x) { return x.typ === 'klocka'; })[0];
    var h = +k.tid.split(':')[0], m = k.tid.split(':')[1];
    function tid(hh, mm) { hh = ((hh - 1 + 12) % 12) + 1; return hh + ':' + mm; }
    var andraM = m === '00' ? '30' : '00';
    var tider = blanda([tid(h + 1, m), tid(h - 1, m), tid(h, andraM), tid(h + 6, m), tid(h - 1, andraM)], slump).slice(0, 3);
    fraga('What time did the clock show?', null, { text: k.tid, bild: null },
      tider.map(function (v) { return { text: v, bild: null }; }), P.indexOf(k));

    // 4. Färgen.
    var f = P.filter(function (x) { return x.typ === 'farg'; })[0];
    var fel = blanda(ALLA_FARGER.filter(function (c) { return c !== f.farg; }), slump).slice(0, 3);
    fraga('What color was the ' + f.namn + '?', null, { text: stor(f.farg), bild: null },
      fel.map(function (c) { return { text: stor(c), bild: null }; }), P.indexOf(f));

    // 5. Vad fanns INTE med? Tre saker ur bilden och en som inte fanns (gärna av samma sort).
    var tre = blanda(vanliga, slump).slice(0, 3);
    var ejMed = blanda(SAKER.map(sak).concat(ARSTID[sc.kvartal].map(sak)).filter(function (x) { return !finns(sc, x.kod); }), slump);
    var saknas = ejMed.filter(function (x) { return x.grupp === tre[0].grupp; })[0] || ejMed[0];
    saknas.antal = 1;
    fraga('Which of these was NOT in the picture?', null, sakAlt(saknas), tre.map(sakAlt), null);

    // 6. Vad stod längst till vänster/höger på ett hyllplan?
    var rad = heltal(0, RADER - 1, slump), hoger = slump() < 0.5;
    var dar = P[rad * PLATSER + (hoger ? PLATSER - 1 : 0)];
    var andra = blanda(P.filter(function (x) { return x !== dar; }), slump).slice(0, 3);
    fraga('What was on the ' + RADNAMN[rad] + ' shelf, far ' + (hoger ? 'right' : 'left') + '?', null,
      sakAlt(dar), andra.map(sakAlt), P.indexOf(dar));

    // 7. Vad stod precis till höger om X? X får inte vara frågan ovan och inte stå längst till höger.
    var kandidater = P.filter(function (x) { return x.plats < PLATSER - 1 && P[P.indexOf(x) + 1] !== dar; });
    var x7 = valj(kandidater, slump), granne = P[P.indexOf(x7) + 1];
    var andra7 = blanda(P.filter(function (x) { return x !== x7 && x !== granne; }), slump).slice(0, 3);
    fraga('What was just to the right of the ' + x7.namn + '?', x7.kod, sakAlt(granne), andra7.map(sakAlt), P.indexOf(granne));

    // 8. Hur många djur / frukter fanns det sammanlagt?
    var grupp = valj(['djur', 'frukt'], slump);
    var n = P.reduce(function (s, x) { return s + (x.grupp === grupp ? x.antal : 0); }, 0);
    if (n === 0) { grupp = 'djur'; n = P.reduce(function (s, x) { return s + (x.grupp === 'djur' ? x.antal : 0); }, 0); }
    var t8 = talAlternativ(n, slump);
    fraga(grupp === 'djur' ? 'How many animals were there in all?' : 'How many pieces of fruit were there in all?', null,
      { text: String(n), bild: null },
      t8.filter(function (v) { return v !== String(n); }).map(function (v) { return { text: v, bild: null }; }), null);

    return blanda(ut, slump);
  }

  // Hela omgången ur ett frö: samma frö och kvartal ger samma bild och frågor.
  function omgang(fro, kvartal, skapaSlump) {
    var r = skapaSlump(fro);
    var sc = scen(r, kvartal);
    return { scen: sc, fragor: fragor(sc, r) };
  }

  // Alla bildfiler som spelet kan använda (för skriptet som kopierar dem och för testerna).
  function allaKoder() {
    var k = SAKER.map(function (r) { return r[0]; });
    Object.keys(ARSTID).forEach(function (q) { ARSTID[q].forEach(function (r) { k.push(r[0]); }); });
    FARGSAKER.forEach(function (s) { s.farger.forEach(function (f) { k.push(f[0]); }); });
    for (var t = 1; t <= 12; t++) { k.push(klocka(t, false).kod); k.push(klocka(t, true).kod); }
    return k;
  }

  var Minnesbilden = { RADER: RADER, PLATSER: PLATSER, FRAGOR: FRAGOR, RADNAMN: RADNAMN,
    omgang: omgang, allaKoder: allaKoder, etikett: etikett,
    // Veckans omgång (lördag 30 oktober 2027): { fro, kvartal }, förvrängt med Hemlig (js/hemlig.js).
    VECKANS: 'bX3tVgBWoMjCr0cNVdOc/AtmFqEzTm9Lbz0H21Q=' };
  if (typeof module !== 'undefined' && module.exports) module.exports = Minnesbilden;
  else rot.Minnesbilden = Minnesbilden;
})(typeof window !== 'undefined' ? window : globalThis);
