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
    // Finalens omgång (The Final Countdown 25 dec 2027, Play it again), tagen ur övningen och förvrängd.
    final: function () { return Hemlig.las('TSSpU01OuJyY8RNDF4rLqUshDvV+HmsIOT1TgFzt/eTc9wItFFO54A7XeazM7d8AZUohg/DhXw0BpMcmPOeRRB2kXSyzt5Ck63oA/1SHXI0aOEG9wNQmTAGS0eySmsVsmyqpVULaSc5mUNVGYjgSCjEZfx+n++125dePlZS5sap37Bb6pjuaS910qxScaGX8DlTl5FBEVIkFxAd/oIgvai9zhP9YYbWYL/8VkPoJUFi4j+CbEpnW16NGNRqeyJQMU/MH9A4RKd4qJVyuu0K8B0YdYelGXSnOh7TGrcspZYyELCObnS+C/ktu2wND4xEsJRwp53r/E1dGa1xHajX3FZOAMqbHG1TzC4H6CF4W51IJ0fYuUwTcS4RdIJZPpW8lphbEZLTYXLiR9oDXVbqkk3+yk2g5CuOKleC/cW5mBEjlat+DwnpfHuzLyI//+bVg8o5a5RGkadK+RJxnYPsarBUJVbKNVamn0aBgnMV5v8I5PQGCuQGbT3DciwuXEIIlNZvtN94E0BXPIj3fCksX0Bw2VnovmL8Q78smQpeOjpdAnd6FjvyvVBOrcRLAScuCiplvQj6PfeWLksi+yC0cTsv5YZM5/+nOPafgpaNg4OULzwABhFKpJATSm8tpfF3Ok6RWg4Cbl+EArHhCsgoi9gBtC9gB3daUIXpEzD9MQKWjzJGEFR5wz9hHtonR8gOs5gxi0PzQb6JIUibOATOvcwC8P4lRd34tcgtuHuiFbGCOexqgk9AYApPSoI3n24KtS4Pz3lsRe12qILZuwkwWRCUC3LJaQ+y+zimJZC1Tuhtyv011o4CgQBFHRwfBii7asbPSZhz4j7zxSk62icgp48XkEJw33lzX8kjmSSHrX0LQ5TN05EQH4bdUIY79TlytDMSUG1iLFuJTA9RlQm9XYJPPIrA0ScozNUl8bZAGJ5ctGd85pSe0tA9+7jzjd/coeGgGoLMy9l7NZk7Dzt0rolzLEaRRPDIZ+TXVgWX+VS7m1ahA1/B61A+xPAW+Or9qNBdFrrxiGhpN525WjpfVJejZ/7LxC61RSKuf7BgPElbeC+ebAdruJdnppHbkdtwK5YOEPAG6WKaFZiDDdtdrzoA/UOUg+9tJ8YA4/45UqMifuteL/HhOrU7HUkah9Aqe4uDpQVEJx7jeh7H8ZLp0/zXt5kAZLSPflLJWYYowd3yFAzM3hDYDjvKrOpPsKxgLuQva8OdCOZSUZCoo7vVcx7rrEFn/k4nxaARo1vmIwUmrz/U5jSfRgHac46cgf4l57E/zFv87rRRUqcROns5nE5XhHMwb0lDXV0GHv8s9Qo5H2AHbaSSmFUsGa3YFF5gCVEz15/6ZtFeHLsex3i2vzoBtCBoXlZboF0Xjq7L3zdwHXaFJsuWnGFTEbJ00k2YtZwb/xKSGk56tfl6zDsVeVkUuM1fO/iZYV1SIrirGXHB0FKnvUIhNLE0qYL3L4CFbmHW8p4mpAlpHRrtPL/smQuV1aeUMrJ72G2LBkymbiAYVD4AWUK0FABZyIWNzjFn0MCAhfTVUJ3Zu+3i+7fYuylswo8FniksoEajrtruzgvEtUUGdNCMQ84hehra1EnIGg1ZjyHQjqrJIMRJxn3rAKeNDltczzD9rnJQ5tkN+NiCpSLnnQRvEhZ+KPT7+Zz2AA8G6enMNDPKJvnkCZMUD7OK4homMN6FxqgiGfC4Pqxmj+fd9m7NHJ8ObgwzKqVi8m6GVrZcg5BiqmtksU+IGsyGS/9F/8w3lBG8RTOwZGjGHlCFpJqmSIKu+NKxCxkb6+qqyUSxR/E8pjOWP3uCE/QwsD3azJ0a032L8p3V//XELQXg7vP18L41LyNh0LWXBVFrGRJ4nsL1ClgiAeZvLnKpeFLMcIY8W9ahwUGFabHE='); },
    ovningsRunda: ovningsRunda,
    rattSvar: rattSvar,
    ratt: ratt,
    // Jämförbart värde: flest rätt, sedan lägst tid (tiondelar). Lägre är bättre.
    varde: function (antalRatt, ms) { return (ANTAL - antalRatt) * 100000 + Math.min(Math.floor(ms / 100), 99999); }
  };
  if (nod) module.exports = S;
  else rot.RealFake = S;
})(typeof window !== 'undefined' ? window : globalThis);
