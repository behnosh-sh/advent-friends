// Ordletaren (Word Search): temana och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// Tio ord på ett hemligt tema ligger i raka linjer i ett rutnät: vågrätt, lodrätt och diagonalt, alltid
// läsbara från vänster till höger eller uppifrån och ner (aldrig baklänges). Övriga rutor är slumpade bokstäver.
// Samma frö ger alltid samma rutnät. Kontrollen ser till att varje ord finns exakt en gång (i alla åtta
// riktningar) och att inga fula ord råkar bildas.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var STORLEK = 10;

  // Riktningarna orden läggs i: höger, ner, snett ner till höger, snett upp till höger.
  var LAGGNING = [[0, 1], [1, 0], [1, 1], [-1, 1]];
  // Alla åtta riktningar, för kontrollen och för det man drar.
  var ALLA = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];

  // Övningsteman i klartext. Behnosh får se dem.
  var OVNING = [
    { tema: 'Fruit', ord: ['APPLE', 'BANANA', 'CHERRY', 'MANGO', 'GRAPE', 'LEMON', 'PEACH', 'KIWI', 'MELON', 'PLUM'] },
    { tema: 'In the kitchen', ord: ['SPOON', 'KETTLE', 'OVEN', 'FORK', 'TOASTER', 'BLENDER', 'SINK', 'LADLE', 'WHISK', 'FRIDGE'] },
    { tema: 'Musical instruments', ord: ['PIANO', 'GUITAR', 'VIOLIN', 'DRUMS', 'FLUTE', 'CELLO', 'HARP', 'TRUMPET', 'BANJO', 'TUBA'] },
    { tema: 'Weather', ord: ['RAIN', 'THUNDER', 'CLOUD', 'SNOW', 'STORM', 'FOG', 'WIND', 'HAIL', 'SUNNY', 'FROST'] },
    { tema: 'Sports', ord: ['TENNIS', 'SOCCER', 'GOLF', 'HOCKEY', 'ROWING', 'BOXING', 'RUGBY', 'SKIING', 'JUDO', 'CYCLING'] },
    { tema: 'Trees', ord: ['OAK', 'BIRCH', 'MAPLE', 'WILLOW', 'PINE', 'CEDAR', 'SPRUCE', 'ELM', 'ASPEN', 'POPLAR'] },
    { tema: 'Colors', ord: ['PURPLE', 'ORANGE', 'YELLOW', 'GREEN', 'SILVER', 'BLACK', 'WHITE', 'INDIGO', 'CORAL', 'BEIGE'] }
  ];
  // Den lilla förklaringsomgången: 6×6 och fyra ord.
  var LITEN = { tema: 'Pets', ord: ['CAT', 'DOG', 'FISH', 'BIRD'], storlek: 6 };

  // Veckans tema { tema, ord }, valt i förväg med valj-tema.js (samma för alla). Förvrängt, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'bX3/QQIVuMXVyhZUFIDb60QoEqM6WWgILz1SnU2h5ZPcwGNWZHS7v1j1XZn7wPAwLwMv5NPcKSly6I52CM2leXjBGWzkgauOzVACtROycbY/HkG9wPVTM3HqttiSjMV7vxmIISTMaIMoE/1rWFMxLHxYfbVoKMpQzJyxCg=='
    // VECKANS-SLUT
  );

  // Fula ord som inte får bildas i rutnätet åt något håll (rötter, så böjningar räknas också).
  // Ett fult ord som bara är en del av ett temaord (RAPE i GRAPE) räknas inte.
  var FULA = ['FUCK', 'SHIT', 'CUNT', 'BITCH', 'WHORE', 'SLUT', 'WANK', 'TWAT', 'NIGG', 'FAG', 'DYKE', 'JIZZ', 'RAPE',
    'PORN', 'PUSSY', 'DICK', 'COCK', 'PISS', 'TIT', 'CUM', 'ASS', 'ARSE', 'NAZI', 'BOOB', 'KIKE', 'SPIC', 'COON',
    'GOOK', 'TURD', 'HOMO', 'PAKI', 'DILDO', 'FART', 'POO', 'SEX', 'NOB', 'WTF', 'KKK'];

  // Bokstäver att fylla med, ungefär som i vanlig engelsk text (så att orden inte sticker ut).
  var FYLL = 'EEEEEEEEEEEETTTTTTTTTAAAAAAAAOOOOOOOIIIIIIINNNNNNNSSSSSSRRRRRRHHHHHLLLLDDDDCCCUUUMMMFFPPGGWWYYBVK';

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
  // Samma som Advent.skapaSlump i js/gemensam.js, så att node och sidan får samma rutnät.
  function skapaSlump(fro) {
    var a = typeof fro === 'number' ? fro >>> 0 : hashStrang(String(fro));
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function heltal(slump, n) { return Math.floor(slump() * n); }
  // Fisher–Yates.
  function blandaFY(lista, slump) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = heltal(slump, i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function normalisera(ord) { return String(ord).toUpperCase().replace(/[^A-Z]/g, ''); }

  // Alla linjer i rutnätet som en text per riktning och startruta, för att leta ord.
  function hitta(rutnat, n, ord) {
    var traffar = [], sedda = {};
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) {
      ALLA.forEach(function (d) {
        var rutor = [];
        for (var i = 0; i < ord.length; i++) {
          var rr = r + d[0] * i, kk = k + d[1] * i;
          if (rr < 0 || kk < 0 || rr >= n || kk >= n || rutnat[rr * n + kk] !== ord[i]) return;
          rutor.push(rr * n + kk);
        }
        var nyckel = rutor.slice().sort(function (a, b) { return a - b; }).join(',');
        if (!sedda[nyckel]) { sedda[nyckel] = true; traffar.push(rutor); }
      });
    }
    return traffar;
  }
  function harFula(rutnat, n, placering) {
    var iOrd = function (rutor) {
      return (placering || []).some(function (p) { return rutor.every(function (c) { return p.rutor.indexOf(c) !== -1; }); });
    };
    return FULA.some(function (f) { return hitta(rutnat, n, f).some(function (r) { return !iOrd(r); }); });
  }
  // Ett temaord som innehåller ett annat går inte att lägga så att det finns en gång. Fel ordlängd går inte heller.
  function ordFel(ord, n) {
    var fel = [];
    ord.forEach(function (o, i) {
      if (o.length < 3 || o.length > (n || STORLEK)) fel.push(o + ' har fel längd');
      ord.forEach(function (p, j) {
        if (i !== j && (p.indexOf(o) !== -1 || p.split('').reverse().join('').indexOf(o) !== -1)) fel.push(p + ' innehåller ' + o);
      });
    });
    return fel;
  }

  // Lägger orden i rutnätet. Returnerar { rutnat, n, placering: [{ ord, rutor }] } eller null.
  function forsokLagga(ord, n, slump) {
    var rutnat = new Array(n * n).fill('');
    var ordning = blandaFY(ord.map(function (o, i) { return i; }), slump).sort(function (a, b) { return ord[b].length - ord[a].length; });
    var placering = new Array(ord.length);
    for (var x = 0; x < ordning.length; x++) {
      var o = ord[ordning[x]], lagd = false;
      for (var f = 0; f < 300 && !lagd; f++) {
        var d = LAGGNING[heltal(slump, LAGGNING.length)];
        var r = heltal(slump, n), k = heltal(slump, n), rutor = [], ok = true;
        for (var i = 0; i < o.length; i++) {
          var rr = r + d[0] * i, kk = k + d[1] * i;
          if (rr < 0 || kk < 0 || rr >= n || kk >= n) { ok = false; break; }
          var t = rutnat[rr * n + kk];
          if (t && t !== o[i]) { ok = false; break; }
          rutor.push(rr * n + kk);
        }
        // Ett ord får korsa andra men inte ligga helt ovanpå ett.
        if (ok && rutor.every(function (c) { return rutnat[c]; })) ok = false;
        if (!ok) continue;
        rutor.forEach(function (c, i) { rutnat[c] = o[i]; });
        placering[ordning[x]] = { ord: o, rutor: rutor };
        lagd = true;
      }
      if (!lagd) return null;
    }
    return { rutnat: rutnat, n: n, placering: placering };
  }

  // Bygger omgången för ett tema och ett frö. Samma frö ger samma rutnät.
  function skapa(tema, fro) {
    var ord = tema.ord.map(normalisera), n = tema.storlek || STORLEK;
    var slump = skapaSlump(fro);
    for (var forsok = 0; forsok < 400; forsok++) {
      var l = forsokLagga(ord, n, slump);
      if (!l) continue;
      for (var fyll = 0; fyll < 40; fyll++) {
        var rutnat = l.rutnat.map(function (t) { return t || FYLL[heltal(slump, FYLL.length)]; });
        if (harFula(rutnat, n, l.placering)) continue;
        if (!ord.every(function (o) { return hitta(rutnat, n, o).length === 1; })) continue;
        return { tema: tema.tema, ord: ord, n: n, rutnat: rutnat, placering: l.placering };
      }
    }
    throw new Error('Kunde inte bygga rutnätet för ' + tema.tema);
  }

  // Rutorna på en rak linje från a till b (vågrätt, lodrätt eller exakt diagonalt), annars null.
  function linje(a, b, n) {
    var r1 = Math.floor(a / n), k1 = a % n, r2 = Math.floor(b / n), k2 = b % n;
    var dr = r2 - r1, dk = k2 - k1;
    if (dr && dk && Math.abs(dr) !== Math.abs(dk)) return null;
    var steg = Math.max(Math.abs(dr), Math.abs(dk)), ut = [];
    for (var i = 0; i <= steg; i++) ut.push((r1 + Math.sign(dr) * i) * n + k1 + Math.sign(dk) * i);
    return ut;
  }
  // Närmaste raka linje från a mot (rad, kolumn) i flyttal, för när man drar lite snett.
  function narmasteLinje(a, rad, kol, n) {
    var r1 = Math.floor(a / n), k1 = a % n, dr = rad - r1, dk = kol - k1;
    var langd = Math.sqrt(dr * dr + dk * dk);
    if (langd < 0.5) return [a];
    var vinkel = Math.round(Math.atan2(dr, dk) / (Math.PI / 4));
    var d = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]][((vinkel % 8) + 8) % 8];
    var steg = Math.round(d[0] && d[1] ? langd / Math.SQRT2 : langd), ut = [];
    for (var i = 0; i <= steg; i++) {
      var rr = r1 + d[0] * i, kk = k1 + d[1] * i;
      if (rr < 0 || kk < 0 || rr >= n || kk >= n) break;
      ut.push(rr * n + kk);
    }
    return ut;
  }

  // Vilket ord (index) rutorna är, åt något håll, eller -1.
  function vilketOrd(omg, rutor) {
    if (!rutor || rutor.length < 2) return -1;
    var fram = rutor.join(','), bak = rutor.slice().reverse().join(',');
    for (var i = 0; i < omg.placering.length; i++) {
      var p = omg.placering[i].rutor.join(',');
      if (p === fram || p === bak) return i;
    }
    return -1;
  }

  var O = {
    // Finalens omgång (The Final Countdown 25 dec 2027, Play it again), tagen ur övningen och förvrängd.
    final: function () { return Hemlig.las('bX3/QQIVuMXV1BEaFI3M60gnGLY8HjcIbG1ZzRPY/Zu20nJcFB67xDL5WIiNqZwgQn1M772/XT9wn+sQaKTGc37IawiPjcbtu0xjzX6yZbdWc0HFt/RQOnWc36jz8qZ83GfnJyfLd4MoE/hzSEwxKnwpIg=='); },
    OVNING: OVNING, LITEN: LITEN, STORLEK: STORLEK, FULA: FULA,
    skapaSlump: skapaSlump, normalisera: normalisera, hitta: hitta, harFula: harFula, ordFel: ordFel,
    skapa: skapa, linje: linje, narmasteLinje: narmasteLinje, vilketOrd: vilketOrd,
    veckans: function () { return VECKANS; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = O;
  else rot.Ordletaren = O;
})(typeof window !== 'undefined' ? window : globalThis);
