// Förvränger veckans riktiga fall:  node vecka/spel/vem-gjorde-det/forvrang.js fall.json
// Kontrollera fallet först med kontrollera.js fall.json. Klistra in raden som skrivs ut som VECKANS i fall.js.
// Fallets JSON har samma fält som övningsfallen i fall.js. Spara inte klartexten i repot.
'use strict';
var fs = require('fs');
var path = require('path');
var V = require(path.join(__dirname, 'fall.js'));

var fil = process.argv[2];
if (!fil) { console.error('Ange en JSON-fil med fallet.'); process.exit(1); }
var fall = JSON.parse(fs.readFileSync(fil, 'utf8'));
var text = V.forvrang(fall);
if (JSON.stringify(V.avkoda(text)) !== JSON.stringify(fall)) { console.error('Avkodningen stämmer inte.'); process.exit(1); }
console.log("var VECKANS = '" + text + "';");
