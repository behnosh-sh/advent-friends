// Light Mix (Ljusblandningen): banor och logik, utan något som ritar. Laddas av index.html och av valj-banor.js/testerna (node).
// Rutnätet har en lampa till vänster om varje rad och en ovanför varje kolumn. En lampa är släckt (0), röd (1), grön (2)
// eller blå (4). Varje ruta lyses av sin rads och sin kolumns lampa, och ljuset blandas: rutans färg är bitarna i båda
// (röd + grön = gul 3, röd + blå = rosa 5, grön + blå = turkos 6, ingen = svart 0, samma färg två gånger = den färgen).
// En bana är { niva, rader, kolumner, ledtradar: [[rad, kolumn, färg], …], losning: { rad: [...], kol: [...] } }.
// Ledtrådarna är valda så att det finns exakt en inställning av lamporna som ger alla ledtrådarnas färger.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;

  var LAMPOR = [0, 1, 2, 4];
  // De tre banorna i en runda. extra = så många ledtrådar utöver det minsta som behövs (lättare).
  var NIVAER = [
    { rader: 4, kolumner: 4, extra: 2, namn: '4×4' },
    { rader: 5, kolumner: 5, extra: 1, namn: '5×5' },
    { rader: 6, kolumner: 6, extra: 0, namn: '6×6' }
  ];

  // Veckans tre banor, valda i förväg med valj-banor.js (samma för alla).
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpSgYC+93NrVMYEoTNrlVmR+N+HnBFb2pQgUzx/fLKvwJ7U1bt4Rvcdb+Nv+U4PQM8j6vOUzcQ5pJ4edXIbACoCWzwnsiaqy8QtQK/HL9Gc1K90PsoLQOSw6aB/ctlzWf3WFfXF/o3HYQGKEUpVHwYMI5JDuB+q4SXVWZF9ekj0wI0FIvfCI5L61MVh5TwFnL4s0IfQp8V8RVg7p9ocy9mjv9OcumYZ7wfmv1FSEG2yanOXI2b1adaY0XZipYDV+UB7woRaM5xP2bV5QfoQwFgOtMCEnWP1YfI2th3dZqCXS2mjjmTlB9YknlSgkRkdWFwzGi1TAlQQhh1KjmgWMu4MN+JGx79T/7scQ1bpApO48d3CUqfGpoWdNMD8GFp9luCIqy5TODNv5KMBeT47jT8l3B1R7/xwqPjKTkkQQmxWdbej2cJFfedyI2nov5i7Ypf7EGqcZawXMckLuhV+FI9FuPeWKuG1aBxzsJvsd07QCi87EaIBCLy0zXVHJ96cqmsDYxAzRmbEXWkdAZTlURLFlRllKVQsPFibYyMmMZau9Cpn+q+FEWbMyCHBpva3OZvO3qBcuvUoJGL3y0MBt+eHstz9qbbOqn7sOR3/q4exhADzWH6eFDexoF7JASHgZAUx4KakrdD1z8H50g09hMzHc4BrImPXg=='
    // VECKANS-SLUT
  );

  function delmangd(a, b) { return (a & b) === a; }

  // Antal lösningar (högst tak) för ledtrådarna på ett rutnät rader×kolumner.
  // Raderna prövas en i taget; när alla rader är satta räknas varje kolumns möjliga lampor för sig.
  function antalLosningar(rader, kolumner, ledtradar, tak) {
    tak = tak || 2;
    var perRad = [], perKol = [];
    for (var i = 0; i < rader; i++) perRad.push([]);
    for (var j = 0; j < kolumner; j++) perKol.push([]);
    ledtradar.forEach(function (l) { perRad[l[0]].push(l); perKol[l[1]].push(l); });
    // Möjliga lampor per rad: får inte ha någon färg som en ledtråd i raden saknar.
    var radVal = perRad.map(function (ls) { return LAMPOR.filter(function (v) { return ls.every(function (l) { return delmangd(v, l[2]); }); }); });
    var r = new Array(rader), antal = 0;
    function kolumnerna() {
      var prod = 1;
      for (var j = 0; j < kolumner; j++) {
        var n = 0;
        for (var k = 0; k < 4; k++) {
          var v = LAMPOR[k], ok = true;
          for (var q = 0; q < perKol[j].length; q++) { var l = perKol[j][q]; if ((r[l[0]] | v) !== l[2]) { ok = false; break; } }
          if (ok) n++;
        }
        if (!n) return 0;
        prod *= n;
        if (prod >= tak) return tak;
      }
      return prod;
    }
    function steg(i) {
      if (antal >= tak) return;
      if (i === rader) { antal = Math.min(tak, antal + kolumnerna()); return; }
      for (var k = 0; k < radVal[i].length; k++) { r[i] = radVal[i][k]; steg(i + 1); if (antal >= tak) return; }
    }
    steg(0);
    return antal;
  }

  function farg(rad, kol) { return rad | kol; }
  // Stämmer lamporna med alla ledtrådar?
  function arKlar(bana, lampor) {
    return bana.ledtradar.every(function (l) { return farg(lampor.rad[l[0]], lampor.kol[l[1]]) === l[2]; });
  }
  function slackta(bana) {
    return { rad: new Array(bana.rader).fill(0), kol: new Array(bana.kolumner).fill(0) };
  }
  // Färsta lampbyten från alla släckta: lika många som tända lampor i lösningen.
  function bast(bana) {
    return bana.losning.rad.concat(bana.losning.kol).filter(function (v) { return v; }).length;
  }

  function generera(niva, slump) {
    var N = NIVAER[niva];
    function lampa() { var x = slump(); return x < 0.16 ? 0 : x < 0.44 ? 1 : x < 0.72 ? 2 : 4; }
    for (var forsok = 0; forsok < 2000; forsok++) {
      var rad = [], kol = [], i, j;
      for (i = 0; i < N.rader; i++) rad.push(lampa());
      for (j = 0; j < N.kolumner; j++) kol.push(lampa());
      var alla = rad.concat(kol);
      // Alla tre färgerna ska finnas, och högst två släckta lampor.
      if ([1, 2, 4].some(function (f) { return alla.indexOf(f) === -1; })) continue;
      if (alla.filter(function (v) { return !v; }).length > 2) continue;
      var rutor = [];
      for (i = 0; i < N.rader; i++) for (j = 0; j < N.kolumner; j++) rutor.push([i, j, rad[i] | kol[j]]);
      if (antalLosningar(N.rader, N.kolumner, rutor) !== 1) continue;
      // Ta bort ledtrådar i slumpad ordning så länge det fortfarande finns exakt en lösning.
      for (i = rutor.length - 1; i > 0; i--) { var k = Math.floor(slump() * (i + 1)); var t = rutor[i]; rutor[i] = rutor[k]; rutor[k] = t; }
      var kvar = rutor.slice(), borttagna = [];
      for (i = 0; i < rutor.length; i++) {
        var utan = kvar.filter(function (x) { return x !== rutor[i]; });
        if (antalLosningar(N.rader, N.kolumner, utan) === 1) { kvar = utan; borttagna.push(rutor[i]); }
      }
      // Lättare nivåer får tillbaka några ledtrådar.
      kvar = kvar.concat(borttagna.slice(0, N.extra));
      kvar.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      return { niva: niva, rader: N.rader, kolumner: N.kolumner, ledtradar: kvar, losning: { rad: rad, kol: kol } };
    }
    throw new Error('ingen bana hittades på nivå ' + niva);
  }

  function nyckel(b) { return JSON.stringify(b.ledtradar); }
  function veckansBanor() { return JSON.parse(JSON.stringify(VECKANS)); }
  // En övningsrunda: tre nya banor (aldrig någon av veckans).
  function ovningsBanor(slump) {
    var veckans = VECKANS.map(nyckel);
    return NIVAER.map(function (_, niva) {
      var b;
      do b = generera(niva, slump); while (veckans.indexOf(nyckel(b)) !== -1);
      return b;
    });
  }

  rot.Ljusblandningen = { LAMPOR: LAMPOR, NIVAER: NIVAER, VECKANS: VECKANS, antalLosningar: antalLosningar, farg: farg,
    arKlar: arKlar, slackta: slackta, bast: bast, generera: generera, veckansBanor: veckansBanor, ovningsBanor: ovningsBanor };
  if (typeof module !== 'undefined' && module.exports) module.exports = rot.Ljusblandningen;
})(typeof window !== 'undefined' ? window : globalThis);
