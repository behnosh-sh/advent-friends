// Kronorna (Crowns): banor och lösare, utan något som ritar. Laddas av index.html och av testerna (node).
// En bana är N×N rutor uppdelade i N färgade fält. Lösningen har en krona i varje rad, kolumn och fält,
// och inga kronor rör varandra, inte ens snett.
// Banorna skapas från ett frö: samma frö ger alltid samma bana. En bana godkänns bara om den går att lösa
// helt med logik (då har den också exakt en lösning), och svårigheten mäts med vilka steg som behövs.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  // Nivåerna i lösaren, lättast först. Svårigheten är den svåraste nivån som behövdes.
  // 1 = bara en plats kvar i en rad, kolumn eller ett fält.
  // 2 = ett fält ligger helt i en rad eller kolumn (eller tvärtom), så resten av den raden är tom.
  // 3 = en krona i rutan skulle ta bort alla platser i ett annat fält, rad eller kolumn.
  // 4 = två eller fler fält ligger helt inom lika många rader eller kolumner.
  var NIVA_NAMN = ['', 'singles', 'confined', 'blocks', 'groups'];

  // De tre banorna i veckans omgång, lättast först. min/max är tillåten svåraste nivå,
  // minSteg = hur många steg på den nivån som krävs (så att den svåra banan inte bara råkar ha ett).
  var OMGANG = [
    { n: 6, min: 2, max: 2, minSteg: 1 },
    { n: 7, min: 3, max: 3, minSteg: 2 },
    { n: 8, min: 4, max: 4, minSteg: 1 }
  ];
  var MIN_FALT = 2;   // inget fält får vara en enda ruta (det vore en gratis krona)

  // Veckans tre banor, valda i förväg med valj-banor.js (samma för alla). En rad per rad i rutnätet,
  // en bokstav per ruta: A = fält 0, B = fält 1 osv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TQSpZywx37qyv1MYI6bsjmIBX/twf19sRVl7zQWhnIy612ZRFB670jj6UInpp5JBTG1P59vVXTENkYARD82ndHLHGWzkgqGE2kBj2hPOEqU3HCDSpuImWhL/ssz25KN63GfnNSPMfeVAc5UGOV4yPhgyGL8FS6xfz/iqMVNjs5Y10xRbZeCqY/hRgFNSyr6Uam6O2DV0VJ8F6i5bhKMNWgcyw/88BYf8V5w6vq1LUDzcqYTjcry3me4KCTeu4PYtdsBXsUk9Qf4RR3nKkQn3TXp1XspwegTmxIe5'
    // VECKANS-SLUT
  );

  function blanda(lista, slump) {
    for (var a = lista.length - 1; a > 0; a--) { var b = Math.floor(slump() * (a + 1)); var t = lista[a]; lista[a] = lista[b]; lista[b] = t; }
    return lista;
  }

  // Kolumnen för kronan i varje rad, så att ingen kolumn upprepas och grannrader skiljer minst 2.
  function slumpaKronor(n, slump) {
    var kol = [], anvand = [];
    function steg(r) {
      if (r === n) return true;
      var val = blanda(Array.from({ length: n }, function (_, i) { return i; }), slump);
      for (var k = 0; k < n; k++) {
        var c = val[k];
        if (anvand[c] || (r > 0 && Math.abs(kol[r - 1] - c) < 2)) continue;
        anvand[c] = true; kol[r] = c;
        if (steg(r + 1)) return true;
        anvand[c] = false;
      }
      return false;
    }
    steg(0);
    return kol;
  }

  function grannar4(n, i) {
    var r = Math.floor(i / n), c = i % n, ut = [];
    if (r > 0) ut.push(i - n);
    if (r < n - 1) ut.push(i + n);
    if (c > 0) ut.push(i - 1);
    if (c < n - 1) ut.push(i + 1);
    return ut;
  }

  // Fälten växer ut från kronorna, en ruta i taget, tills alla rutor hör till ett fält.
  // Små fält växer oftare, så att storlekarna inte blir för olika.
  // Fält nummer i innehåller kronan i rad i. Numren blandas sedan, så att färgerna inte följer raderna.
  function slumpaFalt(n, kol, slump) {
    var falt = new Array(n * n).fill(-1), storlek = new Array(n).fill(1), grans = [];
    for (var r = 0; r < n; r++) { falt[r * n + kol[r]] = r; }
    var kvar = n * n - n;
    while (kvar > 0) {
      grans.length = 0;
      var vikt = 0;
      for (var i = 0; i < n * n; i++) {
        if (falt[i] !== -1) continue;
        var g = grannar4(n, i);
        for (var k = 0; k < g.length; k++) {
          var f = falt[g[k]];
          if (f !== -1) { var v = 1 / storlek[f]; grans.push([i, f, v]); vikt += v; }
        }
      }
      var x = slump() * vikt, val = grans[grans.length - 1];
      for (var j = 0; j < grans.length; j++) { x -= grans[j][2]; if (x <= 0) { val = grans[j]; break; } }
      falt[val[0]] = val[1];
      storlek[val[1]]++;
      kvar--;
    }
    var nya = blanda(Array.from({ length: n }, function (_, i) { return i; }), slump);
    return falt.map(function (f) { return nya[f]; });
  }

  // Alla lösningar (högst max stycken), som listor med rutnummer. Prövar rad för rad.
  function losningar(n, falt, max) {
    var ut = [], kol = [], anvKol = new Array(n).fill(false), anvFalt = new Array(n).fill(false);
    function steg(r) {
      if (ut.length >= max) return;
      if (r === n) { ut.push(kol.map(function (c, rr) { return rr * n + c; })); return; }
      for (var c = 0; c < n; c++) {
        var f = falt[r * n + c];
        if (anvKol[c] || anvFalt[f] || (r > 0 && Math.abs(kol[r - 1] - c) < 2)) continue;
        anvKol[c] = anvFalt[f] = true; kol[r] = c;
        steg(r + 1);
        anvKol[c] = anvFalt[f] = false;
      }
    }
    steg(0);
    return ut;
  }

  // Hänger fältet ihop om ruta bort tas ut?
  function hangerIhop(n, falt, f, bort) {
    var celler = [];
    for (var i = 0; i < n * n; i++) if (falt[i] === f && i !== bort) celler.push(i);
    if (!celler.length) return false;
    var sett = {}, ko = [celler[0]], antal = 0;
    sett[celler[0]] = true;
    while (ko.length) {
      var x = ko.pop(); antal++;
      grannar4(n, x).forEach(function (y) { if (!sett[y] && y !== bort && falt[y] === f) { sett[y] = true; ko.push(y); } });
    }
    return antal === celler.length;
  }

  // Gör lösningen unik: så länge det finns en annan lösning flyttas en av dess kronrutor
  // (som inte är en krona i den riktiga lösningen) till ett grannfält. Då går den andra lösningen sönder,
  // medan den riktiga står kvar. Returnerar false om det inte gick.
  function gorUnik(n, falt, ratt, slump) {
    var iRatt = {};
    ratt.forEach(function (i) { iRatt[i] = true; });
    for (var varv = 0; varv < 80; varv++) {
      var l = losningar(n, falt, 2);
      if (l.length === 1) return true;
      var annan = l[0].join() === ratt.join() ? l[1] : l[0];
      var lista = blanda(annan.filter(function (i) { return !iRatt[i]; }), slump), flyttad = false;
      for (var k = 0; k < lista.length && !flyttad; k++) {
        var c = lista[k], f = falt[c];
        if (!hangerIhop(n, falt, f, c)) continue;
        var nya = blanda(grannar4(n, c).map(function (y) { return falt[y]; }).filter(function (g) { return g !== f; }), slump);
        if (!nya.length) continue;
        falt[c] = nya[0];
        flyttad = true;
      }
      if (!flyttad) return false;
    }
    return false;
  }

  // Enheterna: n rader, n kolumner och n fält, var och en en lista med rutor.
  function enheter(n, falt) {
    var u = [], i;
    for (i = 0; i < 3 * n; i++) u.push([]);
    for (i = 0; i < n * n; i++) {
      u[Math.floor(i / n)].push(i);
      u[n + i % n].push(i);
      u[2 * n + falt[i]].push(i);
    }
    return u;
  }

  function rorVarandra(n, a, b) {
    return a !== b && Math.abs(Math.floor(a / n) - Math.floor(b / n)) <= 1 && Math.abs(a % n - b % n) <= 1;
  }

  // Rutor som inte kan ha en krona om ruta i har en: samma rad, kolumn, fält eller granne.
  function traffar(n, falt) {
    var t = [];
    for (var i = 0; i < n * n; i++) {
      t[i] = [];
      for (var j = 0; j < n * n; j++) {
        if (j === i) continue;
        if (Math.floor(j / n) === Math.floor(i / n) || j % n === i % n || falt[j] === falt[i] || rorVarandra(n, i, j)) t[i].push(j);
      }
    }
    return t;
  }

  // Löser banan med mänsklig logik. Returnerar { niva, steg: [antal per nivå], losning } eller niva 0 om den
  // fastnar (eller motsäger sig själv). Varje steg är säkert, så en bana som löses har exakt en lösning.
  function los(n, falt) {
    var N2 = n * n, E = 3 * n, U = enheter(n, falt), T = traffar(n, falt), i, e, k;
    var tar = new Uint8Array(N2 * N2);                 // tar[i * N2 + j] = 1 om en krona i i stryker j
    for (i = 0; i < N2; i++) for (k = 0; k < T[i].length; k++) tar[i * N2 + T[i][k]] = 1;
    var av = [];                                       // enheterna som ruta i hör till: rad, kolumn, fält
    for (i = 0; i < N2; i++) av.push([Math.floor(i / n), n + i % n, 2 * n + falt[i]]);
    var kand = new Uint8Array(N2).fill(1), krona = new Uint8Array(N2), klara = new Uint8Array(E), kvar = new Array(E);
    for (e = 0; e < E; e++) kvar[e] = U[e].length;
    var antalKronor = 0, niva = 0, steg = [0, 0, 0, 0, 0];

    function stryk(j) { if (kand[j]) { kand[j] = 0; var a = av[j]; kvar[a[0]]--; kvar[a[1]]--; kvar[a[2]]--; } }
    function satt(i) {
      stryk(i);
      krona[i] = 1; antalKronor++;
      for (var k = 0; k < T[i].length; k++) stryk(T[i][k]);
      var a = av[i]; klara[a[0]] = klara[a[1]] = klara[a[2]] = 1;
    }
    function platser(e) { var p = []; for (var k = 0; k < U[e].length; k++) if (kand[U[e][k]]) p.push(U[e][k]); return p; }
    function anvand(nv) { steg[nv]++; if (nv > niva) niva = nv; }
    function motsagelse() {
      for (var e = 0; e < E; e++) if (!klara[e] && !kvar[e]) return true;
      return false;
    }

    // Nivå 1: bara en plats kvar i en enhet.
    function singel() {
      for (var e = 0; e < E; e++) {
        if (!klara[e] && kvar[e] === 1) { satt(platser(e)[0]); anvand(1); return true; }
      }
      return false;
    }
    // Nivå 2: alla platser i enhet A ligger i enhet B (av ett annat slag), så B:s övriga rutor kan strykas.
    function inlast() {
      for (var a = 0; a < E; a++) {
        if (klara[a]) continue;
        var p = platser(a), slagA = Math.floor(a / n);
        for (var s2 = 0; s2 < 3; s2++) {
          if (s2 === slagA) continue;
          var b = av[p[0]][s2], alla = true;
          for (var k = 1; k < p.length && alla; k++) if (av[p[k]][s2] !== b) alla = false;
          if (!alla || kvar[b] === p.length) continue;
          var ia = {}; p.forEach(function (j) { ia[j] = true; });
          U[b].forEach(function (j) { if (!ia[j]) stryk(j); });
          anvand(2);
          return true;
        }
      }
      return false;
    }
    // Nivå 3: en krona i rutan skulle tömma en annan enhet.
    function blockerar() {
      for (var i = 0; i < N2; i++) {
        if (!kand[i]) continue;
        var a = av[i], bas = i * N2;
        for (var e = 0; e < E; e++) {
          if (klara[e] || e === a[0] || e === a[1] || e === a[2]) continue;
          var u = U[e], tom = true;
          for (var k = 0; k < u.length; k++) if (kand[u[k]] && !tar[bas + u[k]]) { tom = false; break; }
          if (tom) { stryk(i); anvand(3); return true; }
        }
      }
      return false;
    }
    // Nivå 4: k fält vars platser ligger helt inom k rader (eller kolumner): de raderna är fulla.
    // Och tvärtom: k rader (eller kolumner) inom k fält. Prövas för k = 2 till antalet öppna − 2.
    function grupper() {
      var slag = [[2, 0], [2, 1], [0, 2], [1, 2]];   // [enhetsslag som ska rymmas, slag de ryms i]
      for (var s = 0; s < slag.length; s++) {
        var fran = slag[s][0], till = slag[s][1], oppna = [], malMask = [];
        for (var e = fran * n; e < fran * n + n; e++) {
          if (klara[e]) continue;
          var m2 = 0;
          platser(e).forEach(function (j) { m2 |= 1 << (av[j][till] - till * n); });
          oppna.push(e); malMask.push(m2);
        }
        var m = oppna.length;
        for (var mask = 1; mask < (1 << m); mask++) {
          var kk = 0; for (var q = mask; q; q &= q - 1) kk++;
          if (kk < 2 || kk > m - 2) continue;
          var mal = 0, inne = 0;
          for (var x = 0; x < m; x++) if (mask & (1 << x)) { mal |= malMask[x]; inne |= 1 << (oppna[x] - fran * n); }
          var ma = 0; for (q = mal; q; q &= q - 1) ma++;
          if (ma !== kk) continue;
          var tog = false;
          for (var t = 0; t < n; t++) {
            if (!(mal & (1 << t))) continue;
            U[till * n + t].forEach(function (j) {
              if (kand[j] && !(inne & (1 << (av[j][fran] - fran * n)))) { stryk(j); tog = true; }
            });
          }
          if (tog) { anvand(4); return true; }
        }
      }
      return false;
    }

    while (antalKronor < n) {
      if (motsagelse()) return { niva: 0, steg: steg };
      if (singel() || inlast() || blockerar() || grupper()) continue;
      return { niva: 0, steg: steg };
    }
    var losning = [];
    for (i = 0; i < N2; i++) if (krona[i]) losning.push(i);
    return { niva: niva, steg: steg, losning: losning };
  }

  function minstaFalt(n, falt) {
    var st = new Array(n).fill(0);
    falt.forEach(function (f) { st[f]++; });
    return Math.min.apply(null, st);
  }

  // Skapar en bana efter kraven { n, min, max, minSteg }. Försöker tills den hittar en som passar
  // (högst maxForsok försök, annars den närmaste som gick att lösa). Övningsbanor tar ca 1 sekund.
  function skapaBana(krav, slump, maxForsok) {
    var basta = null;
    maxForsok = maxForsok || 300;
    for (var forsok = 0; forsok < maxForsok || !basta; forsok++) {
      var kol = slumpaKronor(krav.n, slump);
      var falt = slumpaFalt(krav.n, kol, slump);
      var ratt = kol.map(function (c, r) { return r * krav.n + c; });
      if (!gorUnik(krav.n, falt, ratt, slump) || minstaFalt(krav.n, falt) < MIN_FALT) continue;
      var r = los(krav.n, falt);
      if (!r.niva) continue;
      var bana = { n: krav.n, falt: falt, losning: r.losning, niva: r.niva, steg: r.steg, forsok: forsok + 1 };
      if (r.niva >= krav.min && r.niva <= krav.max && r.steg[r.niva] >= krav.minSteg) return bana;
      if (!basta || Math.abs(r.niva - krav.max) < Math.abs(basta.niva - krav.max)) basta = bana;
    }
    return basta;
  }

  // Tre övningsbanor från en slumpgenerator (Advent.nySlump() i sidan).
  function skapaOmgang(slump, maxForsok) {
    return OMGANG.map(function (krav) { return skapaBana(krav, slump, maxForsok); });
  }

  // Bana <-> text, t.ex. ['AAB', 'ACB', 'CCB'].
  function tillText(n, falt) {
    var rader = [];
    for (var r = 0; r < n; r++) rader.push(falt.slice(r * n, r * n + n).map(function (f) { return String.fromCharCode(65 + f); }).join(''));
    return rader;
  }
  function franText(rader) {
    var n = rader.length, falt = [];
    rader.forEach(function (rad) { for (var c = 0; c < n; c++) falt.push(rad.charCodeAt(c) - 65); });
    var r = los(n, falt);
    return { n: n, falt: falt, losning: r.losning, niva: r.niva, steg: r.steg };
  }
  function veckansBanor() { return VECKANS.map(franText); }

  // Vilka kronor som krockar: samma rad, kolumn, fält eller rör varandra. kronor = lista med rutnummer.
  function krockar(n, falt, kronor) {
    var fel = {};
    for (var a = 0; a < kronor.length; a++) {
      for (var b = a + 1; b < kronor.length; b++) {
        var i = kronor[a], j = kronor[b];
        if (Math.floor(i / n) === Math.floor(j / n) || i % n === j % n || falt[i] === falt[j] || rorVarandra(n, i, j)) {
          fel[i] = true; fel[j] = true;
        }
      }
    }
    return fel;
  }

  function arLost(n, falt, kronor) {
    return kronor.length === n && !Object.keys(krockar(n, falt, kronor)).length;
  }

  rot.Kronorna = {
    OMGANG: OMGANG, NIVA_NAMN: NIVA_NAMN, MIN_FALT: MIN_FALT,
    slumpaKronor: slumpaKronor, slumpaFalt: slumpaFalt, los: los, losningar: losningar, gorUnik: gorUnik, minstaFalt: minstaFalt,
    skapaBana: skapaBana, skapaOmgang: skapaOmgang, tillText: tillText, franText: franText, veckansBanor: veckansBanor,
    krockar: krockar, arLost: arLost
  };
})(typeof window !== 'undefined' ? window : globalThis);
