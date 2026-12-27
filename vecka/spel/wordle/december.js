// Bara för node (valj-ord.js och testerna): läser decemberspelets ordlista och tävlingsord (spel/wordle/),
// så att veckans ord kan kontrolleras mot dem. Skriver aldrig ut något.
var fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = function () {
  var rot = path.join(__dirname, '..', '..', '..');
  var ctx = { window: {}, location: { search: '' }, document: { addEventListener: function () {} }, navigator: {}, localStorage: null, console: console };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(rot, 'js', 'gemensam.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(rot, 'spel', 'wordle', 'ord.js'), 'utf8'), ctx);
  var html = fs.readFileSync(path.join(rot, 'spel', 'wordle', 'index.html'), 'utf8');
  var m = /var FORVRANGT =([\s\S]*?);/.exec(html);
  var text = (m[1].match(/'[^']*'/g) || []).map(function (s) { return s.slice(1, -1); }).join('');
  var bin = Buffer.from(text, 'base64'), slump = ctx.Advent.skapaSlump('wordle-forvrangning');
  for (var i = 0; i < bin.length; i++) bin[i] ^= Math.floor(slump() * 256);
  var godkanda = {};
  ctx.WORDLE_ORD.forEach(function (o) { godkanda[o] = true; });
  return { godkanda: godkanda, antal: ctx.WORDLE_ORD.length, tavling: JSON.parse(bin.toString('utf8')) };
};
