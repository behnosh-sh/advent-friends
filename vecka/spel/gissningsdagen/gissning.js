// Guessing Day (Gissningsdagen), veckokalendern 2027: frågorna och logiken, utan något som ritar.
// Laddas av index.html och av testerna (node). Poängen är desamma som i decemberns lucka 4 (spel/gissning/).
// En fråga: [fråga, rätt svar (positivt tal), enhet, "Did you know?"].
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var OVNING = nod ? require('./fragor.js') : g.GISSNING_OVNING;
  var ANTAL = 5;

  // Veckans fem frågor, valda i hemlighet med valj-fragor.js (samma för alla). Förvrängda, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TQSpbAADupKW8wYaDYzHvlMhDvc2VX8Kd3dYz0Xssa+b4FQ3Qlf3/RPLNKDO8d0LLUZjg/f6DBhOuNt4asKLX1+kcjOoppbh73AA11iBX4gVLEPcg85xAhDfh6rnyYpcki6hGwyqCZE1AZsKd3kHDGFWc8sRUqI75NeCAmBB4uk1qn9sBtOCS9Q2sxkMjZ3ySEiw7FwTIttCjA50rIUmPTV1m/0VL6rUcP0ekesCFlSt2yAho87Ol+JJLxvM0twKEvIW8hkQa9Myd1mupl+0H0JYcqhFUTPIj7SDoYgvZ4KD4oFuiyKOmncp5QArwQdoLV0y7nr9GUIUelFdOVb1GI2MafeaXlzxCMulClEe804eze57X0OdGZENe8BUuH9r4UyDcraQG6+W4cTFUOig3TiNi3p9AOuV1KPiPScqspXDJoeB6mgLE/+Yicf84KIl8Y5fqUf/IsP5RIwiLL1t+kM6WrjIGuyLwuRQzNN4scN4WhqJ/FuCGyKPngCBEMM4YblD89EFlVnPbDCRZnkOetd6W2EzmP4Spp13AomOjrdAvd6gw7PqUBq/PxPcXYqbjtU6QD3MMqmEjp2xmGQeXoGmMYJx86eIEqn7u6cj4bNOi0cSxwr4ZFHe1t4ofVvKwO8Ux72dn+Fe/ytKtwt1rgJwR4cQgpWHbSFG+DVfDOH175GSWA8SmYxevcbN+wvsrytpwP2ZaDPoqyLCDXGvc4ccy8kAYzYzcB1sZr+RbmuZKCW7nNtfApzQxMr7itHhToWokiQRAhvAdeMvwQ0ZXm0Oy7AJFOGiw3rdai1Xuhp85kBlsoCnR0dWEEDNyGuWsKXANVe63pzjRAr0j8kp98X7C5os1xrbtUOhADGoEwSGt3QS9kYGpeQ1YIv2ChqrC9vRMhmMEu0fCZF4TnFTfpfPb744VI4zLEAoY45CaLZ/CNI3pWKwuQw3+3Sqc7Yycy9b5+5y5BvSMFrD/Zge7m3MB+lROC5C9W7Awi2vGyX636oYnfF4pli+eBG0MfMfcRcXrvIvPRdas2Nd2MySMqTDi/C0Ae4FDtmb4xAOdGLNCunewzYTOMS46CM3x3cK55uPOVOgFKrSXDHDd99rjYNtS+Bl6tlP9pA/vowYsIaO4dXGt3ZT6ljfXU/mtFTZ86mgQ1AAkqaZyvD9Zuk4tjmo8V8ZOz7dlo4r'
    // VECKANS-SLUT
  );

  // Hur många gånger fel: 2 betyder dubbelt eller hälften. Noll eller minus är oändligt fel.
  function ggrFel(gissning, svar) {
    if (!(gissning > 0)) return Infinity;
    return Math.max(gissning / svar, svar / gissning);
  }
  // 100 poäng för exakt rätt, 50 färre för varje tiopotens fel.
  function poang(gissning, svar) {
    return Math.max(0, Math.round(100 - 50 * Math.log10(ggrFel(gissning, svar))));
  }
  var ZONGRANS = [1.25, 2, 5, 20];
  function zon(gissning, svar) {
    var r = ggrFel(gissning, svar), z = 0;
    while (z < ZONGRANS.length && r > ZONGRANS[z] * (1 + 1e-9)) z++;
    return z;
  }
  // Markörens plats på skalan i procent. Varje zon tar lika stor del av skalan på var sida om mitten.
  function skalplats(gissning, svar) {
    var r = ggrFel(gissning, svar), granser = [1].concat(ZONGRANS, [200]), del = 1;
    for (var z = 0; z < granser.length - 1; z++) {
      if (r <= granser[z + 1]) {
        del = (z + Math.log(r / granser[z]) / Math.log(granser[z + 1] / granser[z])) / (granser.length - 1);
        break;
      }
    }
    return 50 + (gissning < svar ? -1 : 1) * Math.min(del, 1) * 46;
  }
  function summa(fragor, gissningar) {
    return gissningar.reduce(function (t, x, i) { return t + poang(x, fragor[i][1]); }, 0);
  }
  // Medaljer som i december: guld från 400, silver från 330, brons från 250 (av 500).
  function medalj(sum) { return sum >= 400 ? 'guld' : sum >= 330 ? 'silver' : sum >= 250 ? 'brons' : ''; }

  // Läser en gissning. 1,500 och 2,000,000 är tusental (engelska), annars är kommatecken decimaltecken (2,5).
  function tolka(text) {
    var t = String(text).replace(/[\s\u00a0\u202f]/g, '');
    t = /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) ? t.replace(/,/g, '') : t.replace(',', '.');
    if (!/^\d+(\.\d+)?$|^\.\d+$/.test(t)) return null;
    return Number(t);
  }

  // Övningsrunda: ANTAL olika frågor ur övningsfrågorna (index), med slumpen.
  function ovningsRunda(slump) {
    var idn = OVNING.map(function (_, i) { return i; }), ut = [];
    while (ut.length < ANTAL) ut.push(idn.splice(Math.floor(slump() * idn.length), 1)[0]);
    return ut;
  }

  var G = {
    ANTAL: ANTAL, OVNING: OVNING, ZONGRANS: ZONGRANS,
    veckans: function () { return VECKANS; },
    ggrFel: ggrFel, poang: poang, zon: zon, skalplats: skalplats, summa: summa, medalj: medalj,
    tolka: tolka, ovningsRunda: ovningsRunda,
    // Jämförbart värde för Mästarprovet, lägst vinner: 500 − summan. Lika poäng = delad plats (ingen klocka).
    varde: function (sum) { return ANTAL * 100 - sum; }
  };
  if (nod) module.exports = G; else rot.Gissning = G;
})(typeof window !== 'undefined' ? window : globalThis);
