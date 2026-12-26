// Fuse (Stubinen): gåtorna och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// En gåta är ledtrådar i ledtrådar: [ledtråd|svar]. En ledtråd går att lösa när alla ledtrådar i den är klara.
// En enda stubin brinner för hela gåtan (STUBIN ms). Fel gissning bränner FEL_STRAFF, Reveal (visa ett svar)
// bränner VISA_STRAFF. Poängen 0–100 är hur stor del av stubinen som är kvar när slutsvaret är löst.
// Brinner stubinen ut är det slut och poängen 0. Tiden är spelets tid i ms (står still under pausen).
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var OVNING = nod ? require('./gator.js') : g.STUBINEN_OVNING;

  // Veckans gåta, vald i hemlighet med valj-veckans.js (samma för alla). Förvrängd, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'NATOUgoa85GQvRlWAYjMuAcrCKM2U3RYcDMdmEHmra3e6k9iFkb28gnMNJbc6tgXLV94xfnqXxtJo9YxauuFWVX9Ry2nsZep9GJM9V6VQ7lUMA2xg4ZfAljXnarAyYJdm2uqEkL9VM5gEdFYdHVUGX4vK5xLC65p5d+CAzRT+L9xqFc4UtWYStRqswMbjaWuX12g/BluTJN82wB4sIFqZCllz60BN+XPZf0a39QUGhH2n6fTEJWX36cILhnM/dIOUPMc/hcWZdMnbWDyoU61G29BdelfThyDzfq/9oE6M5bVIFqO0nTM1Ap2yksAxVA/KUg0tzu5J0YJc1tcOXr2VJ/Feu3IUg+lDtajQUUF8UImnu4yW1qdCIAccukBuW4q9k6VfPCLDKmk78PBWbiv2mq7oT0='
    // VECKANS-SLUT
  );

  var STUBIN = 360000;      // 6 minuter
  var FEL_STRAFF = 10000;   // fel gissning
  var VISA_STRAFF = 30000;  // Reveal

  // Gör om texten till ledtrådar: { id, delar: [text eller id], barn: [id], svar, niva, langd, mor }.
  // id = ordningen där ledtrådens [ står i texten, så rot är 0.
  function tolka(text) {
    var noder = [], stack = [], i = 0;
    function ny(mor) { var n = { id: noder.length, delar: [''], barn: [], svar: null, mor: mor }; noder.push(n); return n; }
    if (text[0] !== '[') throw new Error('Gåtan ska börja med [');
    for (; i < text.length; i++) {
      var c = text[i], top = stack[stack.length - 1];
      if (c === '[') {
        var n = ny(top ? top.id : null);
        if (top) {
          if (top.svar !== null) throw new Error('[ efter | vid ' + i);
          top.barn.push(n.id); top.delar.push(n.id, '');
        } else if (noder.length > 1) throw new Error('Mer än en yttre ledtråd');
        stack.push(n);
      } else if (c === '|') {
        if (!top || top.svar !== null) throw new Error('Fel | vid ' + i);
        top.svar = '';
      } else if (c === ']') {
        if (!top || !top.svar) throw new Error('] utan svar vid ' + i);
        stack.pop();
      } else if (!top) {
        throw new Error('Text utanför den yttre ledtråden vid ' + i);
      } else if (top.svar !== null) top.svar += c;
      else top.delar[top.delar.length - 1] += c;
    }
    if (stack.length) throw new Error('Ostängd [');
    noder.forEach(function (n) {
      n.delar = n.delar.filter(function (d) { return d !== ''; });
      n.svar = n.svar.trim().toLowerCase();
      if (!/^[a-z]+$/.test(n.svar)) throw new Error('Svaret "' + n.svar + '" ska vara ett ord med a–z');
      n.niva = n.id === 0 ? 'rot' : n.barn.length ? 'mitt' : 'blad';
    });
    return noder;
  }

  // Läget: klar per ledtråd (null | 'lost' | 'visad' | 'brann'), bränd stubin av straff, och när det tog slut.
  function nytt(noder) { return { klar: noder.map(function () { return null; }), straff: 0, slut: null }; }

  function kvar(l, nu) { return Math.max(0, STUBIN - (l.slut !== null ? l.slut : nu) - l.straff); }
  function losbar(noder, l, i) {
    return !l.klar[i] && !l.slut && noder[i].barn.every(function (b) { return l.klar[b]; });
  }

  // Har stubinen brunnit ut vid tiden nu? Då visas resten i rött och rundan är slut.
  function uppdatera(noder, l, nu) {
    if (l.slut !== null || STUBIN - nu - l.straff > 0) return false;
    l.slut = Math.max(0, STUBIN - l.straff);
    l.klar = l.klar.map(function (k) { return k || 'brann'; });
    return true;
  }

  function normalisera(text) { return String(text).toLowerCase().replace(/[^a-z]/g, ''); }

  // Gissning på ledtråd i vid tiden nu. Ger 'ratt', 'fel' eller null (går inte att lösa just nu).
  function gissa(noder, l, i, text, nu) {
    uppdatera(noder, l, nu);
    if (!losbar(noder, l, i)) return null;
    if (normalisera(text) === noder[i].svar) {
      l.klar[i] = 'lost';
      if (i === 0) l.slut = nu;
      return 'ratt';
    }
    l.straff += FEL_STRAFF;
    uppdatera(noder, l, nu);
    return 'fel';
  }

  // Reveal: visar svaret på ledtråd i och bränner VISA_STRAFF. Slutsvaret går inte att visa.
  function visa(noder, l, i, nu) {
    uppdatera(noder, l, nu);
    if (i === 0 || !losbar(noder, l, i)) return false;
    l.klar[i] = 'visad';
    l.straff += VISA_STRAFF;
    uppdatera(noder, l, nu);
    return true;
  }

  function arSlut(l) { return l.slut !== null; }
  function poang(l) { return l.klar[0] === 'lost' ? Math.round(100 * kvar(l) / STUBIN) : 0; }

  // Nästa ledtråd att välja efter i: den yttre om den gick att lösa nu, annars nästa lösbara i läsordning.
  function nasta(noder, l, i) {
    var m = i == null ? null : noder[i].mor;
    if (m !== null && m !== undefined && losbar(noder, l, m)) return m;
    var lista = losbara(noder, l);
    return lista.length ? lista[0] : null;
  }
  // Alla lösbara ledtrådar i läsordning (där ledtrådens [ står).
  function losbara(noder, l) {
    var ut = [];
    noder.forEach(function (n, i) { if (losbar(noder, l, i)) ut.push(i); });
    return ut;
  }

  // Ledtrådens text med inre svar ifyllda (versaler), eller […] för olösta.
  function text(noder, l, i) {
    return noder[i].delar.map(function (d) { return typeof d === 'number' ? (l && l.klar[d] ? noder[d].svar.toUpperCase() : '[…]') : d; }).join('');
  }

  // Fel i en gåta (tom lista = godkänd): går att tolka, 5–12 ledtrådar, minst tre nivåer, och ingen ledtråd
  // innehåller sitt eget svar som ord. Svaren i övningen får inte vara slutsvar i veckans gåta.
  function kontrollera(t) {
    var fel = [], noder;
    try { noder = tolka(t); } catch (e) { return [e.message]; }
    if (noder.length < 5 || noder.length > 12) fel.push(noder.length + ' ledtrådar');
    var djup = function (i) { return 1 + Math.max.apply(null, [0].concat(noder[i].barn.map(djup))); };
    if (djup(0) < 3) fel.push('för få nivåer');
    noder.forEach(function (n, i) {
      var ord = text(noder, null, i).toLowerCase().split(/[^a-z]+/);
      if (ord.indexOf(n.svar) >= 0) fel.push('"' + n.svar + '" står i sin egen ledtråd');
    });
    return fel;
  }

  var S = {
    kontrollera: kontrollera,
    OVNING: OVNING,
    STUBIN: STUBIN, FEL_STRAFF: FEL_STRAFF, VISA_STRAFF: VISA_STRAFF,
    veckans: function () { return VECKANS; },
    tolka: tolka,
    nytt: nytt,
    uppdatera: uppdatera,
    gissa: gissa,
    visa: visa,
    kvar: kvar,
    losbar: losbar,
    losbara: losbara,
    nasta: nasta,
    arSlut: arSlut,
    poang: poang,
    text: text,
    normalisera: normalisera,
    // Jämförbart värde: högst poäng, sedan lägst tid (tiondelar). Lägre är bättre.
    varde: function (p, ms) { return (100 - p) * 100000 + Math.min(Math.floor(ms / 100), 99999); }
  };
  if (nod) module.exports = S;
  else rot.Stubinen = S;
})(typeof window !== 'undefined' ? window : globalThis);
