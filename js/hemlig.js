// Hemlig: veckans riktiga innehåll i veckospelen (banor, bilder, frön) står förvrängt i källkoden,
// så att det inte går att läsa av misstag (Behnosh tävlar själv). Det är ingen kryptering, bara ett skydd
// mot att råka se det. Samma metod som Who Did It? (vecka/spel/vem-gjorde-det/fall.js).
//   Hemlig.gom(värde)  -> text (base64)   används av valj-banor.js och vid byte av innehåll (node)
//   Hemlig.las(text)   -> värdet
//   Hemlig.vecka       -> true om sidan öppnats med ?vecka=1 eller ?vecka=<lördagens datum>. Utan den öppnar provsidorna bara övningen,
//                         så att en testlänk aldrig visar veckans omgång.
(function (rot) {
  var NYCKEL = 'veckospelen-2027';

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

  var Hemlig = {
    gom: function (varde) { return tillBase64(blanda(new TextEncoder().encode(JSON.stringify(varde)))); },
    las: function (text) { return JSON.parse(new TextDecoder().decode(blanda(franBase64(text)))); },
    vecka: typeof location !== 'undefined' && /[?&]vecka=(1|\d{4}-\d{2}-\d{2})(&|$)/.test(location.search)
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Hemlig;
  else rot.Hemlig = Hemlig;
})(typeof window !== 'undefined' ? window : globalThis);
