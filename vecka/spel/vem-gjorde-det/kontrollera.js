// Kontrollerar fallen i Who Did It?:  node vecka/spel/vem-gjorde-det/kontrollera.js [fil.json]
//
// Utan argument: övningsfallen och veckans fall (om det finns) ur fall.js.
// Med en JSON-fil (ett fall eller en lista): de fallen, t.ex. ett nytt riktigt fall innan det förvrängs.
//
// Går igenom alla världar (var varje misstänkt var, och alla extra sant/falskt-värden). En misstänkt C kan vara
// skyldig om det finns en värld där C var på scen, C:s vittnesmål är falskt, alla andras är sanna och alla
// ledtrådar stämmer. Fallet godkänns om exakt en kan vara skyldig och det är den som står i skyldig.
// Dessutom: utan ledtrådar ska fler än en vara möjliga, och varje ledtråd som inte behövs ger en varning.
'use strict';
var fs = require('fs');
var path = require('path');
var V = require(path.join(__dirname, 'fall.js'));

function kompilera(uttryck) {
  // eslint-disable-next-line no-new-func
  return new Function('v', 'x', 'C', 'nagon', 'return (' + uttryck + ');');
}

function mojligaSkyldiga(fall, ledtradar) {
  var ids = fall.misstankta.map(function (m) { return m.id; });
  var hund = {}; fall.misstankta.forEach(function (m) { if (m.hund) hund[m.id] = true; });
  var platser = Object.keys(fall.platser), extra = fall.extra || [];
  var sager = fall.misstankta.map(function (m) { return kompilera(m.logik); });
  var ledf = ledtradar.map(function (l) { return kompilera(l.logik); });
  var mojliga = {};
  var antalVarldar = Math.pow(platser.length, ids.length) * Math.pow(2, extra.length);
  for (var n = 0; n < antalVarldar; n++) {
    var v = {}, x = {}, k = n;
    ids.forEach(function (id) { v[id] = platser[k % platser.length]; k = Math.floor(k / platser.length); });
    extra.forEach(function (e) { x[e] = !!(k % 2); k = Math.floor(k / 2); });
    var nagon = function (plats, utom) {
      return ids.some(function (id) { return id !== utom && !hund[id] && v[id] === plats; });
    };
    ids.forEach(function (C, ci) {
      if (mojliga[C] || v[C] !== fall.scen) return;
      for (var i = 0; i < ids.length; i++) {
        var sant = !!sager[i](v, x, C, nagon);
        if (i === ci ? sant : !sant) return;
      }
      for (var j = 0; j < ledf.length; j++) if (!ledf[j](v, x, C, nagon)) return;
      mojliga[C] = true;
    });
  }
  return ids.filter(function (id) { return mojliga[id]; });
}

function kontrollera(fall) {
  var fel = [], varningar = [];
  var ids = fall.misstankta.map(function (m) { return m.id; });
  if (ids.indexOf(fall.skyldig) === -1) fel.push('skyldig ' + fall.skyldig + ' finns inte bland de misstänkta');
  if (!fall.platser[fall.scen]) fel.push('scen ' + fall.scen + ' finns inte bland platserna');
  var alla = mojligaSkyldiga(fall, fall.ledtradar);
  if (alla.length !== 1) fel.push('möjliga skyldiga: [' + alla.join(', ') + '], ska vara exakt en');
  else if (alla[0] !== fall.skyldig) fel.push('lösningen är ' + alla[0] + ', men skyldig säger ' + fall.skyldig);
  var utan = mojligaSkyldiga(fall, []);
  if (utan.length < 2) fel.push('går att lösa utan ledtrådar (bara vittnesmålen ger [' + utan.join(', ') + '])');
  fall.ledtradar.forEach(function (l, i) {
    var andra = fall.ledtradar.filter(function (_, j) { return j !== i; });
    if (mojligaSkyldiga(fall, andra).length === 1) varningar.push('ledtråd ' + (i + 1) + ' behövs inte: ' + l.text);
  });
  return { fel: fel, varningar: varningar, utanLedtradar: utan };
}

var fallen;
if (process.argv[2]) {
  var data = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  fallen = Array.isArray(data) ? data : [data];
} else {
  fallen = V.OVNING.slice();
  var veckans = V.veckans();
  if (veckans) fallen.push(veckans);
}

var allaOk = true;
fallen.forEach(function (fall) {
  var r = kontrollera(fall);
  // Skriv inte ut veckans svar: Behnosh kan köra skriptet.
  console.log((r.fel.length ? 'FEL ' : 'OK  ') + fall.id + (r.fel.length ? '' : ' (utan ledtrådar möjliga: ' + r.utanLedtradar.length + ')'));
  r.fel.forEach(function (f) { console.log('     ' + f); allaOk = false; });
  r.varningar.forEach(function (w) { console.log('     varning: ' + w); });
});
process.exit(allaOk ? 0 : 1);
