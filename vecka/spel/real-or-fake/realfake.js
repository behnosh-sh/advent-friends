// Real or Fake? (Riktigt eller påhittat?): orden och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// Ett ord: { w: ordet, p: ordklass, d: förklaring, r: 1 riktigt / 0 påhittat, f: texten efter svaret }
// Ett svar: 1 = spelaren sa Real, 0 = Fake.
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var OVNING = nod ? require('./ord.js') : g.REALFAKE_OVNING;
  var ANTAL = 10, MIN_RIKTIGA = 3, MAX_RIKTIGA = 7;

  // Veckans 10 ord, valda i hemlighet med valj-ord.js (samma för alla). Förvrängda, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpU01OuJmF9BhVEI3Ap0JmUfUiHiEIbXBIgQuv/azcqQJ2Fl725R/KNKLJpd0MYUst1PryCwREuIB4aPrGDQGoGSbk+caH+GhFuBGvUYARfwXjjcskOlHKmuSQxpVXmT62VErpVM1gGJdLdXxUPywROpYHSv5x4NKJVzxI/r18+h82BNrBX51h5Utcio2/Slyz5R5WVJ8F3Eon4JIvbyQyw/8QYf+YYbJbnOAJFAHpjuLOQtiQ17dbNRqehJhNQKNPrEdXb55pJ2/rtEf6T3NQc/pbXSDNxruK5ckZNd/AaXKVn3HJ2UZg3VZPjgA6L1499TbgXERGb1hPYHPlGN6Dc/bXF0C3XEFAtloY+kAOzf+5q7veS4lTYZZW6CBp41WIZ/mNBKCc4YKMFrjriTqwk2p3R6mIkq3rJ2ooAEDyd8TNg2tDFL6HwMT44/I08MtI/VLmL4D9EMhrNfxM9V9vVraJAPrK36ol3YNoscF4FlHL/hiZEiCD3QjHCogEJJXsd50ui1zaJSqXZkkC1xN6Gnw72fkbpso8WdOAzZgDk5KWjPe0CEboPQafUYiBzYFhEyDEJKyAj86+j2QcBsuzYd1z9KbdOuK59aJvv64NhxhAhV2tdAqcncssKhmJwe8C1MXXmLdDrllOtAgh+mRtRo8QtYGGYChGfNqxX/Dm4YaFWFFajt9AscPZ8gAgD+IhjfuTbzO8rzaHDCPgfpdIi4lTQyZ2JAk+SrnDfH7LYQDytdUTCZeC+I/2l9yvdpnq3BBLOFdqmg18jDgfQm0m274bUOrjhHTRcC9I9047/FBhp9WjSURADU7DjWWO973BLBD1iKHiTgi6xMorrojwHpA10BCc8EmtEHrnG1adsjFa5FkLrvA5JYvsC1T/DNuUM0uKEedTEd5kB3FWcZrNJuUvBZRtbkI6LsRAVbU+EJtyw3i6tUhb7miiabYiZCBY96J/oVxYxOiF0sErp0DNHqxPKqK7SDmH3nOnGTaxgagJh/02j061cxaid/9kZFRf/7RrABNL52hOyZnbda7B9Ly/BOQOSpja5RFKVXXEC+2Zz3gAaYq25i1g1HsEl4eLNADzcPSfeGWvZMpsw8V6VuQruokZtMNn8U6pGNvYqZLUtm1cKLQtHQq7+l2e5eDpQUsU07uRxPDzZKx05nn3p0YTKz7RmPESM99hfyiHBTNz0zEA3PHiKJX8ZRJEoQuOq6QVa9vPP2Mq/74KidznGle7k7D4ZQ8v0Knf2lT42bhgwTHT1i7bpOHgxTdf+0/yWroWIbSM64ND189qUo6uBcFVwhjZRUGOpNEyQo5BlAPHPWnrBQIOaWdVQtdKdlrz7+2Z+QMAjHfwwWLlmZp7ExdbmcDjFRKuqbg1JiRMD/wWqL65VAnGaJQ7kyk/Ywqzj/XWxsH9dRGkBZMGEVMsYBuPqj1RHkuUr3iAESt1FL/8DogRPlsqVPqQrkYatWLy6uSOFFoJQ6EAMroEV/5pYakB5c33DXXLxjPVgCwdSJUaULFAARt9Oy992ky9azNibz8FeTV9s2r/77h1nFM4oYY/ihcoW6i/+6Cy1bMtGUHDNGpG9YVPxa6wHWZSi1snh39isLlVPhlximeQfepSltA6xHouhpl0vAl+NnP6V77nQ1rej8iGaC23OCzZUYW0YiN9U6LJvT9mLIg8qcy4w4mMN6ty6SzHaS4G/gCu+/ZgjKMHZlNyM0BBXbCkkaGIvIAh/B4gOitsFOxPpGUHXXZzogCmGyAPHLMZVXKU3nIlJqeTK6u+NLhCxkbtv6y4Gm5T+x9m3eXAkerF4QghD3WyckP40SPprGN//moQXHAm6vE2MsMVkZoxayWaFXeFA9l0ssoS3k/GLtHJqKBNWOZUDo5Z/+lRVDsRfwwlrZ0ma1Ak0sxnCxvGGOe73WJvf1LQTf3AciwdzQE2EJB07C9ZRwDIZZqwgrBhovRBTaXB'
    // VECKANS-SLUT
  );

  function blanda(a, slump) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(slump() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // Tio slumpade övningsord (slump = funktion som ger 0–1): 3–7 riktiga, resten påhittade. Ger index i OVNING.
  function ovningsRunda(slump) {
    var riktiga = [], pahittade = [];
    OVNING.forEach(function (o, i) { (o.r ? riktiga : pahittade).push(i); });
    var k = MIN_RIKTIGA + Math.floor(slump() * (MAX_RIKTIGA - MIN_RIKTIGA + 1));
    return blanda(blanda(riktiga, slump).slice(0, k).concat(blanda(pahittade, slump).slice(0, ANTAL - k)), slump);
  }

  function rattSvar(o, svar) { return svar === (o.r ? 1 : 0); }
  function ratt(ord, svar) {
    var n = 0;
    svar.forEach(function (v, i) { if (ord[i] && rattSvar(ord[i], v)) n++; });
    return n;
  }

  var S = {
    ANTAL: ANTAL, MIN_RIKTIGA: MIN_RIKTIGA, MAX_RIKTIGA: MAX_RIKTIGA,
    OVNING: OVNING,
    veckans: function () { return VECKANS; },
    ovningsRunda: ovningsRunda,
    rattSvar: rattSvar,
    ratt: ratt,
    // Jämförbart värde: flest rätt, sedan lägst tid (tiondelar). Lägre är bättre.
    varde: function (antalRatt, ms) { return (ANTAL - antalRatt) * 100000 + Math.min(Math.floor(ms / 100), 99999); }
  };
  if (nod) module.exports = S;
  else rot.RealFake = S;
})(typeof window !== 'undefined' ? window : globalThis);
