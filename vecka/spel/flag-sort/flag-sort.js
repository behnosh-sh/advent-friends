// Flag Sort (Flaggsorteringen): kategorierna, omgångarna och poängen, utan något som ritar.
// Laddas av index.html och av testerna (node). Tre omgångar med var sin kategori och sex länder.
// Man ordnar flaggorna och får 2 poäng för rätt plats och 1 poäng för en plats fel. Max 36.
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var LANDER = nod ? require('./lander.js') : g.FLAGSORT_LANDER;

  var ANTAL_RUNDOR = 3, PER_RUNDA = 6;
  var LAND = {};
  LANDER.forEach(function (l) { LAND[l.kod] = l; });

  function tal(n, dec) { return n.toLocaleString('en-US', { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }); }
  function folkText(m) {
    if (m >= 1000) return tal(m / 1000, 2) + ' billion';
    if (m >= 1) return tal(m, m >= 100 ? 0 : 1) + ' million';
    return tal(Math.round(m * 100) * 10000) + ' people';
  }
  function tathet(l) { return l.folk == null ? null : l.folk * 1e6 / l.yta; }

  // varde: talet man sorterar på. stigande: true om minst ska stå först.
  // skillnad(a, b): true om två tal ligger tillräckligt långt ifrån varandra, så att ordningen inte blir slantsingling.
  function kvot(k) { return function (a, b) { return Math.max(a, b) >= k * Math.min(a, b); }; }
  function diff(d) { return function (a, b) { return Math.abs(a - b) >= d; }; }
  var KATEGORIER = {
    nord: { titel: 'North to south', under: 'by capital city', topp: 'North', botten: 'South',
      varde: function (l) { return l.lat; }, stigande: false, skillnad: diff(4),
      text: function (l) { return l.huvudstad + ' · ' + tal(Math.abs(l.lat), 1) + '° ' + (l.lat >= 0 ? 'N' : 'S'); } },
    ost: { titel: 'West to east', under: 'by capital city', topp: 'West', botten: 'East',
      varde: function (l) { return l.lon; }, stigande: true, skillnad: diff(10),
      text: function (l) { return l.huvudstad + ' · ' + tal(Math.abs(l.lon), 1) + '° ' + (l.lon >= 0 ? 'E' : 'W'); } },
    folk: { titel: 'Most people to fewest', under: 'population', topp: 'Most people', botten: 'Fewest',
      varde: function (l) { return l.folk; }, stigande: false, skillnad: kvot(1.3),
      text: function (l) { return folkText(l.folk); } },
    yta: { titel: 'Biggest to smallest', under: 'total area', topp: 'Biggest', botten: 'Smallest',
      varde: function (l) { return l.yta; }, stigande: false, skillnad: kvot(1.3),
      text: function (l) { return tal(l.yta) + ' km²'; } },
    berg: { titel: 'Highest peak first', under: 'each country’s highest mountain', topp: 'Highest', botten: 'Lowest',
      varde: function (l) { return l.hojd; }, stigande: false, skillnad: diff(400),
      text: function (l) { return l.berg + ' · ' + tal(l.hojd) + ' m'; } },
    tathet: { titel: 'Most crowded to least', under: 'people per km²', topp: 'Most crowded', botten: 'Least',
      varde: tathet, stigande: false, skillnad: kvot(1.3),
      text: function (l) { var d = tathet(l); return tal(d, d < 10 ? 1 : 0) + ' people per km²'; } }
  };
  var KAT_NAMN = Object.keys(KATEGORIER);

  function harVarde(kat, kod) { var v = KATEGORIER[kat].varde(LAND[kod]); return v != null && !isNaN(v); }

  // Rätt ordning för en omgång (lista med landskoder).
  function facit(runda) {
    var k = KATEGORIER[runda.kat];
    return runda.lander.slice().sort(function (a, b) {
      var d = k.varde(LAND[a]) - k.varde(LAND[b]);
      return k.stigande ? d : -d;
    });
  }

  // Poäng för en ordning: 2 för rätt plats, 1 för en plats fel, annars 0.
  function poang(runda, ordning) {
    var ratt = facit(runda), per = {}, summa = 0;
    ordning.forEach(function (kod, i) {
      var p = Math.max(0, 2 - Math.abs(ratt.indexOf(kod) - i));
      per[kod] = p;
      summa += p;
    });
    return { per: per, summa: summa };
  }

  function blanda(lista, rng) {
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), t = lista[i]; lista[i] = lista[j]; lista[j] = t;
    }
    return lista;
  }

  // Tre omgångar med olika kategorier och olika länder. Talen i en omgång ligger tillräckligt långt isär.
  // Startordningen är blandad och har högst en flagga på rätt plats redan från början.
  function skapa(rng) {
    for (var forsok = 0; forsok < 200; forsok++) {
      var kats = blanda(KAT_NAMN.slice(), rng).slice(0, ANTAL_RUNDOR), anvanda = {}, rundor = [];
      for (var r = 0; r < kats.length; r++) {
        var k = KATEGORIER[kats[r]], valda = [];
        var kandidater = blanda(LANDER.map(function (l) { return l.kod; }), rng);
        for (var i = 0; i < kandidater.length && valda.length < PER_RUNDA; i++) {
          var kod = kandidater[i];
          if (anvanda[kod] || !harVarde(kats[r], kod)) continue;
          var v = k.varde(LAND[kod]);
          if (valda.every(function (o) { return k.skillnad(v, k.varde(LAND[o])); })) valda.push(kod);
        }
        if (valda.length < PER_RUNDA) break;
        valda.forEach(function (kod) { anvanda[kod] = true; });
        var runda = { kat: kats[r], lander: valda }, ratt = facit(runda);
        do blanda(runda.lander, rng);
        while (runda.lander.filter(function (kod, i) { return ratt[i] === kod; }).length > 1);
        rundor.push(runda);
      }
      if (rundor.length === ANTAL_RUNDOR) return rundor;
    }
    throw new Error('Kunde inte skapa omgångar');
  }

  // Kontroll av en omgångsuppsättning (används av valj-veckans.js och testerna).
  function giltig(rundor) {
    if (!Array.isArray(rundor) || rundor.length !== ANTAL_RUNDOR) return false;
    var kats = {}, lander = {};
    return rundor.every(function (r) {
      var k = KATEGORIER[r.kat];
      if (!k || kats[r.kat] || r.lander.length !== PER_RUNDA) return false;
      kats[r.kat] = true;
      var ok = r.lander.every(function (kod) {
        if (!LAND[kod] || lander[kod] || !harVarde(r.kat, kod)) return false;
        lander[kod] = true;
        return true;
      });
      if (!ok) return false;
      var v = r.lander.map(function (kod) { return k.varde(LAND[kod]); });
      for (var i = 0; i < v.length; i++) for (var j = i + 1; j < v.length; j++) if (!k.skillnad(v[i], v[j])) return false;
      return true;
    });
  }

  // Veckans tre omgångar, valda i hemlighet med valj-veckans.js (samma för alla). Förvrängda, Behnosh tävlar själv.
  var VECKANS = null;
  var VECKANS_TEXT =
    // VECKANS-START
    'TSSpTw4AuMXV6R5OCIDd6QtmEbY8WH5YISVmzVvs/eTc5U41GhDp9liUNqTBp5JBaEgvj73wF058t44vaOOFQxO+GSapr4/jtSFM+F+GVZZWZTizkcgmWhLXl6icgoZK3GfnEQeoF4NlRJUGOXsQWgMJc4YFDO9tq4TODmBFs+c75Fd2QsKfBoVN5RIQytTwX07rs1BeDpELjgp44Mhocykyw/8BJOfnaIA='
    // VECKANS-SLUT
  ;
  function veckans() {
    if (!VECKANS) VECKANS = Hemlig.las(VECKANS_TEXT);
    return JSON.parse(JSON.stringify(VECKANS));
  }

  // Jämförbart värde (lägre är bättre): missade poäng först, sedan tid i tiondelar.
  function varde(summa, ms) { return (ANTAL_RUNDOR * PER_RUNDA * 2 - summa) * 100000 + Math.min(Math.floor(ms / 100), 99999); }

  var FlagSort = {
    LANDER: LANDER, LAND: LAND, KATEGORIER: KATEGORIER, ANTAL_RUNDOR: ANTAL_RUNDOR, PER_RUNDA: PER_RUNDA,
    MAX: ANTAL_RUNDOR * PER_RUNDA * 2,
    facit: facit, poang: poang, skapa: skapa, giltig: giltig, veckans: veckans, varde: varde
  };
  if (nod) module.exports = FlagSort;
  else rot.FlagSort = FlagSort;
})(typeof window !== 'undefined' ? window : globalThis);
