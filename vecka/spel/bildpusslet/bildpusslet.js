// Picture Swap / Bildpusslet: logiken, utan sidan. window.Bildpusslet, eller require i node.
// Brädet är en lista där bradet[ruta] = vilken bit som ligger där. Bit t hör hemma på ruta t,
// så bilden är löst när bradet[i] === i överallt.
(function (rot) {
  // Minsta antal byten för att lösa brädet: antal rutor minus antal cykler (en bit som redan ligger rätt
  // är en egen cykel). Varje byte som lägger minst en bit rätt minskar avståndet med ett.
  function minstaByten(bradet) {
    var sedd = new Array(bradet.length).fill(false), cykler = 0;
    for (var i = 0; i < bradet.length; i++) {
      if (sedd[i]) continue;
      cykler++;
      for (var j = i; !sedd[j]; j = bradet[j]) sedd[j] = true;
    }
    return bradet.length - cykler;
  }

  function lost(bradet) {
    for (var i = 0; i < bradet.length; i++) if (bradet[i] !== i) return false;
    return true;
  }

  // Två bitar som ligger bredvid varandra (eller ovanpå) på brädet på samma sätt som i bilden, ger en gratis
  // ledtråd. Blandningen undviker det, och ingen bit får ligga rätt från början.
  function brakigt(bradet, n) {
    for (var i = 0; i < bradet.length; i++) {
      var t = bradet[i];
      if (t === i) return true;
      if (i % n < n - 1 && t % n < n - 1 && bradet[i + 1] === t + 1) return true;
      if (i + n < bradet.length && t + n < bradet.length && bradet[i + n] === t + n) return true;
    }
    return false;
  }

  // Blandar en n×n-bild med slump() (0–1). Samma slump ger samma blandning.
  function blanda(n, slump) {
    var b = [];
    for (var i = 0; i < n * n; i++) b.push(i);
    for (var forsok = 0; forsok < 10000; forsok++) {
      for (var k = b.length - 1; k > 0; k--) {
        var j = Math.floor(slump() * (k + 1)), x = b[k]; b[k] = b[j]; b[j] = x;
      }
      if (!brakigt(b, n)) return b;
    }
    throw new Error('Hittade ingen blandning');
  }

  // Byter plats på bitarna på ruta a och b. Svarar med vilka av dem som nu ligger rätt.
  function byt(bradet, a, b) {
    var x = bradet[a]; bradet[a] = bradet[b]; bradet[b] = x;
    return [a, b].filter(function (i) { return bradet[i] === i; });
  }

  // Vilka bitar som sitter ihop som i bilden, var de än ligger på brädet: höger[ruta] = biten till höger är
  // bildens granne till höger, under[ruta] = biten under är bildens granne under.
  function ihop(bradet, n) {
    var hoger = [], under = [];
    for (var i = 0; i < bradet.length; i++) {
      var t = bradet[i];
      hoger.push(i % n < n - 1 && t % n < n - 1 && bradet[i + 1] === t + 1);
      under.push(i + n < bradet.length && t + n < bradet.length && bradet[i + n] === t + n);
    }
    return { hoger: hoger, under: under };
  }

  var Bildpusslet = { minstaByten: minstaByten, lost: lost, brakigt: brakigt, blanda: blanda, byt: byt, ihop: ihop };
  if (typeof module !== 'undefined' && module.exports) module.exports = Bildpusslet;
  else rot.Bildpusslet = Bildpusslet;
})(typeof window !== 'undefined' ? window : globalThis);
