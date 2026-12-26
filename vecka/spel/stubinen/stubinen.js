// Fuse (Stubinen): gåtorna och logiken, utan något som ritar. Laddas av index.html och av testerna (node).
// En gåta är ledtrådar i ledtrådar: [ledtråd|svar]. En ledtråd går att lösa när alla ledtrådar i den är klara.
// Varje lösbar ledtråd får en egen brinnande stubin, högst TANDA_MAX åt gången. Poängen är hur mycket stubin
// som var kvar när man löste den. Brinner stubinen ut visas svaret och ledtråden ger 0.
// All tid är spelets tid i millisekunder (klockan står still under pausen), så läget går att spara och fortsätta.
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

  // Stubinens längd: slutsvaret, ledtrådar med ledtrådar i, och de innersta.
  var LANGD = { rot: 120000, mitt: 70000, blad: 40000 };
  var TANDA_MAX = 3;     // så många stubiner brinner samtidigt
  var FEL_STRAFF = 5000; // en fel gissning bränner så här mycket stubin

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
      n.langd = LANGD[n.niva];
    });
    return noder;
  }

  // Läget: per ledtråd { tand: tidpunkt eller null, straff: ms, klar: null | 'lost' | 'brann', andel: 0–1 }.
  function nytt(noder) {
    return noder.map(function () { return { tand: null, straff: 0, klar: null, andel: 0 }; });
  }

  function brinner(l, i) { return l[i].tand !== null && !l[i].klar; }
  function slutTid(noder, l, i) { return l[i].tand + noder[i].langd - l[i].straff; }
  function kvar(noder, l, i, nu) {
    if (!brinner(l, i)) return 0;
    return Math.max(0, Math.min(noder[i].langd, slutTid(noder, l, i) - nu));
  }
  function losbar(noder, l, i) {
    return !l[i].klar && noder[i].barn.every(function (b) { return l[b].klar; });
  }

  // Tänder lösbara ledtrådar (i läsordning) tills TANDA_MAX brinner. Ger de tända.
  function tand(noder, l, nu) {
    var antal = l.filter(function (x, i) { return brinner(l, i); }).length, kandidater = [], tanda = [];
    noder.forEach(function (n, i) { if (l[i].tand === null && losbar(noder, l, i)) kandidater.push(i); });
    kandidater.sort(function (a, b) { return textOrdning(noder, a) - textOrdning(noder, b); });
    for (var k = 0; k < kandidater.length && antal < TANDA_MAX; k++) { l[kandidater[k]].tand = nu; antal++; tanda.push(kandidater[k]); }
    return tanda;
  }

  // Var ledtråden slutar i texten (inre ledtrådar före den yttre), så att de tänds i läsordning.
  function textOrdning(noder, i) {
    if (noder._ordning) return noder._ordning[i];
    var ord = [], pos = 0;
    (function gå(j) { noder[j].delar.forEach(function (d) { if (typeof d === 'number') gå(d); }); ord[j] = pos++; })(0);
    Object.defineProperty(noder, '_ordning', { value: ord });
    return ord[i];
  }

  // För fram läget till tiden nu: stubiner som brunnit ut i tur och ordning, och nya som tänds.
  // Ger händelser: [{ typ: 'brann' | 'tand', id, tid }].
  function uppdatera(noder, l, nu) {
    var h = [];
    for (;;) {
      var forst = null;
      noder.forEach(function (n, i) { if (brinner(l, i) && slutTid(noder, l, i) <= nu && (forst === null || slutTid(noder, l, i) < slutTid(noder, l, forst))) forst = i; });
      if (forst === null) break;
      var t = slutTid(noder, l, forst);
      l[forst].klar = 'brann'; l[forst].andel = 0;
      h.push({ typ: 'brann', id: forst, tid: t });
      if (forst === 0) break;
      tand(noder, l, t).forEach(function (i) { h.push({ typ: 'tand', id: i, tid: t }); });
    }
    return h;
  }
  function normalisera(text) { return String(text).toLowerCase().replace(/[^a-z]/g, ''); }

  // Gissning på ledtråd i vid tiden nu. Ger 'ratt', 'fel' eller null (ledtråden brinner inte).
  function gissa(noder, l, i, text, nu) {
    uppdatera(noder, l, nu);
    if (!brinner(l, i)) return null;
    if (normalisera(text) === noder[i].svar) {
      l[i].andel = kvar(noder, l, i, nu) / noder[i].langd;
      l[i].klar = 'lost';
      if (i !== 0) tand(noder, l, nu);
      return 'ratt';
    }
    l[i].straff += FEL_STRAFF;
    uppdatera(noder, l, nu);
    return 'fel';
  }

  function arSlut(l) { return !!l[0].klar; }
  // 0–100: medelvärdet av hur mycket stubin som var kvar.
  function poang(l) {
    var s = 0; l.forEach(function (x) { s += x.andel; });
    return Math.round(100 * s / l.length);
  }
  // Hela svaret på ledtråd i som text, med inre svar ifyllda (för att visa en löst ledtråd i sin helhet).
  function text(noder, l, i) {
    return noder[i].delar.map(function (d) { return typeof d === 'number' ? (l && l[d].klar ? noder[d].svar.toUpperCase() : '[…]') : d; }).join('');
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
    LANGD: LANGD, TANDA_MAX: TANDA_MAX, FEL_STRAFF: FEL_STRAFF,
    veckans: function () { return VECKANS; },
    tolka: tolka,
    nytt: nytt,
    // Rundan börjar: de första stubinerna tänds vid tiden t (oftast 0).
    borja: function (noder, l, t) { return tand(noder, l, t || 0); },
    uppdatera: uppdatera,
    gissa: gissa,
    brinner: brinner,
    kvar: kvar,
    losbar: losbar,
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
