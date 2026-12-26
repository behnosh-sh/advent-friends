// Color Sort (Färgsorteringen): banor och logik, utan något som ritar. Laddas av index.html och av valj-banor.js/testerna (node).
// En bana är { niva, ror: ['abca', 'dd', '', …] }: ett rör per sträng, en bokstav per lager vatten, nerifrån och upp.
// Bokstäverna a–h är färgerna (FARGER i index.html). Varje rör rymmer HOJD lager.
// En hällning flyttar det översta sammanhängande lagret av en färg till ett annat rör, så mycket som får plats,
// men bara till ett tomt rör eller ovanpå samma färg. Klart när varje rör är tomt eller fullt med en enda färg.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  var HOJD = 4;
  var BOKSTAVER = 'abcdefgh';
  // De tre banorna i en runda. minst = kortaste lösningen ska vara minst så många hällningar.
  var NIVAER = [
    { farger: 4, tomma: 2, minst: 8, namn: '4 colors' },
    { farger: 6, tomma: 2, minst: 13, namn: '6 colors' },
    { farger: 8, tomma: 2, minst: 18, namn: '8 colors' }
  ];

  // Veckans tre banor, valda i förväg med valj-banor.js (samma för alla). Varje bana har också bast (färsta hällningar).
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpSgYC+93NrVMYEorb6R0fX7UzWHgILz1cjE3h/eTc8kR1VRC1sRvad6mNqZxBIQ0v/rOxHQ1SvoBue7yZG0qmVSmwosb7qC8C616QEt4vfQfwhscmWhLfluvSgsscmimmEUCmGcNiV9QINzoSGjgRfdEFBOt96pzAVTYIs+lEpBR6R9SZBoUn/gxSk9q8RV+ovUgBWpFVwxo/+L9oeiV1h/9YYaDcdL5Z060AExf4ye6DVpmT2eAEYxePwtNNHqMU+Q0RK5BxZ1jmtwn3TVRafuwQEmOByvjG3MV5JdfHdCPHjSLd5Q=='
    // VECKANS-SLUT
  );

  function topp(r) {
    if (!r.length) return null;
    var f = r[r.length - 1], n = 1;
    while (n < r.length && r[r.length - 1 - n] === f) n++;
    return { farg: f, antal: n };
  }

  // Går det att hälla från rör a till rör b? Ger antalet lager som flyttas, eller 0.
  function kanHalla(ror, a, b) {
    if (a === b) return 0;
    var t = topp(ror[a]);
    if (!t) return 0;
    var plats = HOJD - ror[b].length;
    if (plats <= 0) return 0;
    if (ror[b].length && ror[b][ror[b].length - 1] !== t.farg) return 0;
    return Math.min(plats, t.antal);
  }
  // Häller och ger de nya rören (rören ändras inte), eller null om det inte går.
  function hall(ror, a, b) {
    var n = kanHalla(ror, a, b);
    if (!n) return null;
    var ny = ror.slice();
    var f = ny[a][ny[a].length - 1];
    ny[a] = ny[a].slice(0, -n);
    ny[b] = ny[b] + new Array(n + 1).join(f);
    return ny;
  }
  function arKlar(ror) {
    return ror.every(function (r) { return !r.length || (r.length === HOJD && /^(.)\1*$/.test(r)); });
  }
  function rorKlart(r) { return r.length === HOJD && /^(.)\1*$/.test(r); }

  // Spelar en lista hällningar [a, b] från början.
  function spela(bana, lista) {
    var ror = bana.ror.slice();
    lista.forEach(function (h) { var ny = hall(ror, h[0], h[1]); if (ny) ror = ny; });
    return ror;
  }

  // Undre gräns för sökningen: varje hällning slår ihop högst två lager till ett.
  function lager(ror) {
    var n = 0;
    ror.forEach(function (r) { for (var i = 0; i < r.length; i++) if (i === 0 || r[i] !== r[i - 1]) n++; });
    return n;
  }
  function antalFarger(ror) {
    var f = {};
    ror.forEach(function (r) { for (var i = 0; i < r.length; i++) f[r[i]] = 1; });
    return Object.keys(f).length;
  }
  // Rören i ordning, så att lägen som bara skiljer i rörens plats räknas som samma.
  function nyckel(ror) { return ror.slice().sort().join('|'); }

  // Färsta hällningar från rören till klart (A* med undre gränsen ovan). Ger { drag: [[a, b], …] } eller null
  // om det inte går, eller om sökningen blir för stor (tak lägen).
  function los(ror, tak) {
    tak = tak || 400000;
    var C = antalFarger(ror);
    function h(r) { return lager(r) - C; }
    // Enkel binär hög på f = g + h, vid lika störst g (djupast först).
    var hog = [], sedda = {}, antal = 0;
    function lagg(x) {
      hog.push(x);
      var i = hog.length - 1;
      while (i > 0) {
        var p = (i - 1) >> 1;
        if (battre(hog[p], hog[i])) break;
        var t = hog[p]; hog[p] = hog[i]; hog[i] = t; i = p;
      }
    }
    function battre(x, y) { return x.f < y.f || (x.f === y.f && x.g >= y.g); }
    function ta() {
      var top = hog[0], sist = hog.pop();
      if (hog.length) {
        hog[0] = sist;
        var i = 0;
        for (;;) {
          var l = 2 * i + 1, r = l + 1, m = i;
          if (l < hog.length && !battre(hog[m], hog[l])) m = l;
          if (r < hog.length && !battre(hog[m], hog[r])) m = r;
          if (m === i) break;
          var t = hog[m]; hog[m] = hog[i]; hog[i] = t; i = m;
        }
      }
      return top;
    }
    lagg({ ror: ror, g: 0, f: h(ror), fran: null, drag: null });
    sedda[nyckel(ror)] = 0;
    while (hog.length) {
      var x = ta();
      if (arKlar(x.ror)) {
        var lista = [];
        for (var p = x; p.fran; p = p.fran) lista.unshift(p.drag);
        return { drag: lista };
      }
      if (++antal > tak) return null;
      var r = x.ror, tomtSett = false;
      for (var a = 0; a < r.length; a++) {
        if (!r[a].length || rorKlart(r[a])) continue;
        var ta_ = topp(r[a]), helt = ta_.antal === r[a].length;
        tomtSett = false;
        for (var b = 0; b < r.length; b++) {
          var n = kanHalla(r, a, b);
          if (!n) continue;
          if (!r[b].length) {
            // Ett rör med bara en färg till ett tomt rör ändrar ingenting. Alla tomma rör är likadana.
            if (helt || tomtSett) continue;
            tomtSett = true;
          }
          var ny = hall(r, a, b), k = nyckel(ny), g = x.g + 1;
          if (sedda[k] !== undefined && sedda[k] <= g) continue;
          sedda[k] = g;
          lagg({ ror: ny, g: g, f: g + h(ny), fran: x, drag: [a, b] });
        }
      }
    }
    return null;
  }
  function bast(bana) {
    if (bana.bast) return bana.bast;
    var l = los(bana.ror);
    return l ? l.drag.length : null;
  }

  // En slumpad bana på nivån: färgerna blandas i rören, plus tomma rör. Inget rör får vara klart eller nästan klart
  // från början, och kortaste lösningen ska vara minst nivåns minst.
  function generera(niva, slump) {
    var N = NIVAER[niva];
    for (var forsok = 0; forsok < 500; forsok++) {
      var lagren = [];
      for (var f = 0; f < N.farger; f++) for (var k = 0; k < HOJD; k++) lagren.push(BOKSTAVER[f]);
      for (var i = lagren.length - 1; i > 0; i--) { var j = Math.floor(slump() * (i + 1)); var t = lagren[i]; lagren[i] = lagren[j]; lagren[j] = t; }
      var ror = [];
      for (var r = 0; r < N.farger; r++) ror.push(lagren.slice(r * HOJD, (r + 1) * HOJD).join(''));
      if (ror.some(function (x) { return /(.)\1\1/.test(x); })) continue;
      for (var e = 0; e < N.tomma; e++) ror.push('');
      var l = los(ror);
      if (!l || l.drag.length < N.minst) continue;
      return { niva: niva, ror: ror, bast: l.drag.length };
    }
    throw new Error('ingen bana hittades på nivå ' + niva);
  }

  function veckansBanor() { return VECKANS.map(function (b) { return { niva: b.niva, ror: b.ror.slice(), bast: b.bast }; }); }
  // En övningsrunda: tre nya banor (aldrig någon av veckans).
  function ovningsBanor(slump) {
    var veckans = VECKANS.map(function (b) { return nyckel(b.ror); });
    return NIVAER.map(function (_, niva) {
      var b;
      do b = generera(niva, slump); while (veckans.indexOf(nyckel(b.ror)) !== -1);
      return b;
    });
  }

  rot.Fargsorteringen = { HOJD: HOJD, NIVAER: NIVAER, VECKANS: VECKANS, topp: topp, kanHalla: kanHalla, hall: hall,
    arKlar: arKlar, rorKlart: rorKlart, spela: spela, los: los, bast: bast, generera: generera,
    veckansBanor: veckansBanor, ovningsBanor: ovningsBanor };
  if (typeof module !== 'undefined' && module.exports) module.exports = rot.Fargsorteringen;
})(typeof window !== 'undefined' ? window : globalThis);
