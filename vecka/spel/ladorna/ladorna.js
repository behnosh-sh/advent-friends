// Lådorna (Box Shuffle): banor och logik, utan något som ritar. Laddas av index.html och av valj-banor.js/testerna (node).
// En bana skrivs som rader med tecken:
//   '#' vägg, ' ' golv, '.' kryss, '$' låda, '*' låda på kryss, '@' figuren, '+' figuren på kryss, '_' utanför banan.
// Figuren går ett steg i taget och kan knuffa en låda (aldrig dra, aldrig två i rad). Alla lådor på kryss = klar.
// Ett drag = ett steg, med eller utan knuff. En väg skrivs som bokstäver u r d l (stort = knuff).
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var RIKT = [[-1, 0], [0, 1], [1, 0], [0, -1]];   // upp, höger, ner, vänster
  var BOKST = 'urdl';

  // Veckans tre banor, valda i förväg med valj-banor.js (samma för alla). bast = färsta möjliga drag.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpRg4H7t3Nr0YWQpfIr0I2X+0JHjgJIDwezAqh8+rdvQA3Fhy6sVaaN+2PpZ1ALg0hgbyzW0wB6YF2ZqrHFBWkG2Dl4cjjukMAuRLCE8ZYfUCywoYnVROc36jvg8Qd3RSaVj/3F9omU9ZZbzpOTGdYfY9GA+trq4S3VUt7sug6qxU7BIvPe+A151JextvwAAuWvFETVpcHj0ox4MdpM2Ywz/NXYemYNv1b369HVle4x+CCE9vVmOZoYl3AhOswEaFVvUtWK5BxWmKt9gj4TBEfS/UeRWPBh6mQo9NjdJqWcmCZ2meCgnEnnQFAjVNrYx9+u3i6XAtCXxQOOje8Vt3FPKqeFwzyXo/iCRlXsAVbnbl5BwTTSddfOZcB6ThnphnGILbBXuzasYyCF+bqlzj+3Dw7SaeJ2K/xJigoUwesJoiAgD8IWL3Ii/LgzQ=='
    // VECKANS-SLUT
  );

  // Övningsbanor: en lista per nivå. En övningsrunda tar en bana ur varje lista.
  var OVNING = [
    // OVNING-START
    // Nivå 1: 2 lådor
    [
      { bast: 30, rader: ['___####', '___# @#', '___# $#', '___#  #', '_###  #', '## $  #', '# .  .#', '#######'] },
      { bast: 30, rader: ['###____', '# ###__', '#   #__', '#. $###', '#     #', '# .$@ #', '#######'] },
      { bast: 30, rader: ['#####__', '#   ###', '#@  # #', '#   $ #', '#. $  #', '#   ###', '# .##__', '####___'] },
      { bast: 30, rader: ['_#######', '_#   . #', '###$ ###', '# @ .  #', '# $  ###', '# #  #__', '######__'] },
      { bast: 30, rader: ['######_', '#    #_', '### $##', '##    #', '# @ $ #', '# .  ##', '#.  ##_', '#####__'] }
    ],
    // Nivå 2: 3 lådor
    [
      { bast: 44, rader: ['########', '#+    .#', '#   .  #', '##  $ ##', '_# $$# #', '_##    #', '__#    #', '__######'] },
      { bast: 52, rader: ['########', '# $.   #', '#  #$  #', '#. # $ #', '#    @##', '#.  ###_', '#  ##___', '####____'] },
      { bast: 52, rader: ['____#####', '###_#  +#', '# ###$  #', '#     $ #', '#### . ##', '# ## #$##', '#.      #', '#########'] },
      { bast: 52, rader: ['########', '# +    #', '#    ###', '##. $#__', '##   ###', '#   $$ #', '### .  #', '__######'] },
      { bast: 47, rader: ['__#####_', '_##@ .##', '## $ . #', '#   $ ##', '#. $# ##', '#   #  #', '########'] },
    ],
    // Nivå 3: 4 lådor
    [
      { bast: 85, rader: ['#####___', '#   ###_', '##    ##', '#  #$  #', '#. #   #', '#.. # ##', '#  $ $ #', '# #  $+#', '########'] },
      { bast: 84, rader: ['########', '#.     #', '### $###', '#  $ $ #', '#      #', '# . #$ #', '#.##  .#', '#@###  #', '###_####'] },
      { bast: 82, rader: ['#######_', '#  .  #_', '#  .$##_', '#.   #__', '#   $###', '# # $  #', '# . $# #', '####@  #', '___#####'] },
      { bast: 68, rader: ['######__', '#  ..###', '# .#  .#', '#  #   #', '# $    #', '## $$$@#', '_##   ##', '__#  ##_', '__####__'] },
      { bast: 85, rader: ['___#####', '_###.. #', '## #   #', '#   @ $#', '#      #', '#$$ $ .#', '#. #####', '#  #____', '####____'] }
    ]
    // OVNING-SLUT
  ];

  // Läser en bana från text. Ger { b, h, rader, golv: [ruta], index: {ruta: nr}, granne: [[nr|-1 ×4]], kryss: [nr],
  // start: { spelare: nr, lador: [nr] } }. ruta = r * b + c. nr = golvrutans nummer.
  function franText(rader) {
    var h = rader.length, b = Math.max.apply(null, rader.map(function (r) { return r.length; }));
    var golv = [], index = {}, kryss = [], lador = [], spelare = -1;
    for (var r = 0; r < h; r++) for (var c = 0; c < b; c++) {
      var t = rader[r][c] || '_';
      if (t === '#' || t === '_') continue;
      if ('  .$*@+'.indexOf(t) === -1) throw new Error('Okänt tecken "' + t + '" i rad ' + (r + 1));
      var nr = golv.length;
      index[r * b + c] = nr;
      golv.push(r * b + c);
      if (t === '.' || t === '*' || t === '+') kryss.push(nr);
      if (t === '$' || t === '*') lador.push(nr);
      if (t === '@' || t === '+') { if (spelare !== -1) throw new Error('Två figurer'); spelare = nr; }
    }
    if (spelare === -1) throw new Error('Figuren (@) saknas');
    if (!lador.length || lador.length !== kryss.length) throw new Error('Lika många lådor som kryss behövs');
    var granne = golv.map(function (ruta) {
      var r0 = Math.floor(ruta / b), c0 = ruta % b;
      return RIKT.map(function (d) {
        var r1 = r0 + d[0], c1 = c0 + d[1];
        if (r1 < 0 || c1 < 0 || r1 >= h || c1 >= b) return -1;
        var n = index[r1 * b + c1];
        return n === undefined ? -1 : n;
      });
    });
    // Golvet måste vara instängt av väggar (inga golvrutor i kanten).
    golv.forEach(function (ruta) {
      var r0 = Math.floor(ruta / b), c0 = ruta % b;
      if (r0 === 0 || c0 === 0 || r0 === h - 1 || c0 === b - 1) throw new Error('Golv i kanten');
    });
    return { b: b, h: h, rader: rader.slice(), golv: golv, index: index, granne: granne, kryss: kryss,
      start: { spelare: spelare, lador: lador.slice().sort(function (x, y) { return x - y; }) } };
  }

  function kopia(l) { return { spelare: l.spelare, lador: l.lador.slice() }; }

  // Ett steg i riktning d (0–3). Ger { lage, knuff, fran, till } eller null om det inte går.
  function steg(bana, lage, d) {
    var p = bana.granne[lage.spelare][d];
    if (p === -1) return null;
    var k = lage.lador.indexOf(p);
    if (k === -1) return { lage: { spelare: p, lador: lage.lador }, knuff: false };
    var q = bana.granne[p][d];
    if (q === -1 || lage.lador.indexOf(q) !== -1) return null;
    var lador = lage.lador.slice();
    lador[k] = q;
    return { lage: { spelare: p, lador: lador }, knuff: true, lada: k, fran: p, till: q };
  }

  function arKlar(bana, lage) { return lage.lador.every(function (l) { return bana.kryss.indexOf(l) !== -1; }); }

  // Spelar en väg från startläget. Ger läget, eller null om vägen inte går.
  function spela(bana, vag, lage) {
    lage = kopia(lage || bana.start);
    for (var i = 0; i < vag.length; i++) {
      var d = BOKST.indexOf(vag[i].toLowerCase());
      var s = d === -1 ? null : steg(bana, lage, d);
      if (!s || s.knuff !== (vag[i] !== vag[i].toLowerCase())) return null;
      lage = s.lage;
    }
    return lage;
  }

  // Bokstaven för ett steg i riktning d (stor om lådan knuffas).
  function bokstav(d, knuff) { return knuff ? BOKST[d].toUpperCase() : BOKST[d]; }

  // Kortaste väg för figuren till golvruta mal utan att knuffa något. Ger en väg (små bokstäver) eller null.
  function gaTill(bana, lage, mal) {
    if (mal === lage.spelare) return '';
    var fran = {}, ko = [lage.spelare], k = 0;
    fran[lage.spelare] = -1;
    while (k < ko.length) {
      var p = ko[k++];
      for (var d = 0; d < 4; d++) {
        var q = bana.granne[p][d];
        if (q === -1 || q in fran || lage.lador.indexOf(q) !== -1) continue;
        fran[q] = [p, d];
        if (q === mal) {
          var vag = '';
          for (var x = q; fran[x] !== -1; x = fran[x][0]) vag = BOKST[fran[x][1]] + vag;
          return vag;
        }
        ko.push(q);
      }
    }
    return null;
  }

  function nyckel(spelare, lador) { return String.fromCharCode.apply(null, [spelare].concat(lador)); }

  // Färsta drag från lage (bredden först, varje steg kostar 1). Ger { drag, knuffar, vag } eller null.
  function los(bana, lage, maxLagen) {
    lage = lage || bana.start;
    maxLagen = maxLagen || 3000000;
    var arKryss = new Uint8Array(bana.golv.length);
    bana.kryss.forEach(function (k) { arKryss[k] = 1; });
    // Döda rutor: en låda där kan aldrig komma till ett kryss (hörn och liknande). Räknas ut genom att dra från kryssen.
    var levande = new Uint8Array(bana.golv.length), ko = bana.kryss.slice();
    ko.forEach(function (k) { levande[k] = 1; });
    for (var i = 0; i < ko.length; i++) for (var d = 0; d < 4; d++) {
      var a = bana.granne[ko[i]][d], b2 = a === -1 ? -1 : bana.granne[a][d];
      if (a !== -1 && b2 !== -1 && !levande[a]) { levande[a] = 1; ko.push(a); }
    }
    var start = nyckel(lage.spelare, lage.lador.slice().sort(function (x, y) { return x - y; }));
    var fran = new Map([[start, null]]), lista = [start], k = 0;
    function klar(lador) { for (var i = 0; i < lador.length; i++) if (!arKryss[lador[i]]) return false; return true; }
    if (klar(lage.lador)) return { drag: 0, knuffar: 0, vag: '' };
    while (k < lista.length) {
      if (lista.length > maxLagen) return null;
      var nu = lista[k++], sp = nu.charCodeAt(0), lador = [];
      for (var j = 1; j < nu.length; j++) lador.push(nu.charCodeAt(j));
      for (var d2 = 0; d2 < 4; d2++) {
        var p = bana.granne[sp][d2];
        if (p === -1) continue;
        var li = lador.indexOf(p), ny = lador, knuff = false;
        if (li !== -1) {
          var q = bana.granne[p][d2];
          if (q === -1 || !levande[q] || lador.indexOf(q) !== -1) continue;
          ny = lador.slice(); ny[li] = q; ny.sort(function (x, y) { return x - y; });
          knuff = true;
        }
        var key = nyckel(p, ny);
        if (fran.has(key)) continue;
        fran.set(key, [nu, bokstav(d2, knuff)]);
        if (knuff && klar(ny)) {
          var vag = '';
          for (var x = key; fran.get(x); x = fran.get(x)[0]) vag = fran.get(x)[1] + vag;
          return { drag: vag.length, knuffar: vag.replace(/[a-z]/g, '').length, vag: vag };
        }
        lista.push(key);
      }
    }
    return null;
  }

  // Hur många gånger man byter låda i en väg (för att bedöma hur klurig en bana är).
  function byten(bana, vag) {
    var lage = kopia(bana.start), sista = -1, n = 0, vilken = lage.lador.map(function (_, i) { return i; });
    for (var i = 0; i < vag.length; i++) {
      var s = steg(bana, lage, BOKST.indexOf(vag[i].toLowerCase()));
      if (s.knuff) { if (vilken[s.lada] !== sista) { n++; sista = vilken[s.lada]; } }
      lage = s.lage;
    }
    return n;
  }

  function veckansBanor() { return VECKANS.slice(); }
  // En bana per nivå, slumpad med slump().
  function ovningsBanor(slump) { return OVNING.map(function (lista) { return lista[Math.floor(slump() * lista.length)]; }); }

  // Finalens omgång (The Final Countdown, 25 dec 2027, Play it again): en per nivå, tagen ur övningen och förvrängd.
  var FINAL = 'TSSpRg4H7t3Nrk8WQpfIr0I2X+0JHjgJIDwezAqh8+rdswA3FnK6sVaaN+2MpZpDLg0hgbywXEwB6oF2ZqrHGRGkH2Pl4cjjuiADtxHCE8ZYfTzOwYUnVhOc36jv/7hh3WjmVj/3F9omU9ZZbzpOTWxYfY9GA+trq4S3VTcHsug6qxU7BIvPB5E15F9eyNvwAAvqv1JzWJMHj0ox4MdqOWYwz/5XYemYNv1f26xHUVe4x+CCE9vWmOIIYl3AhOtMEqFVvUtWK5BxWh6t9gj4TBEfS/UeRWPBh6mQo9NjcpqWcmCZ2meCgnEn4X1AjVNrYx9/tXa7I3pFXxQOOTWzVtLHQ9uZFA/1XIfjCBVVtwVYnrp/DwjTS9hdOZQP6jprpBnFIrrAXezZs4CDF+uWkTT83z83RaaJqdCOJycqUwWgJIWA/EN0WbLJioy+s/FjwLRkq271Fg==';
  function finalBanor() { return Hemlig.las(FINAL); }

  rot.Ladorna = { RIKT: RIKT, BOKST: BOKST, VECKANS: VECKANS, OVNING: OVNING, franText: franText, steg: steg, arKlar: arKlar,
    spela: spela, gaTill: gaTill, bokstav: bokstav, los: los, byten: byten, kopia: kopia,
    veckansBanor: veckansBanor, ovningsBanor: ovningsBanor, finalBanor: finalBanor };
})(typeof window !== 'undefined' ? window : globalThis);
