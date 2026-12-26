// Ordkedjans övningskedjor i klartext (Behnosh får se dem). Byggs av valj-kedjor.py, ändra inte för hand.
// Varje par grannord blir ett sammansatt ord. Veckans kedja står förvrängd i ordkedjan.js.
(function (rot) {
  var OVNING = [
    'cook book case work bench mark down turn',
    'cap stone wall paper back ground nut shell',
    'toe nail brush wood land fall out put',
    'show man power house boat yard stick pin',
    'cup cake walk way side kick stand still',
    'steak house fly wheel chair lift off shoot',
    'wish bone head land lady bird bath tub',
    'chain saw horse fly over lap top coat',
    'sword fish tail pipe work day light house',
    'ant hill side arm pit fall back stop',
    'bitter sweet bread box car pool side light',
    'arrow head lock out field work week end',
    'stage hand out door stop watch dog leg',
    'feed back street lamp post card board walk',
    'ginger snap shot gun fire trap door man',
    'hack saw dust pan handle bar bell hop',
    'ten pin head long hand gun man hole',
    'pull over coat tail wind break fast ball',
    'sea coast guard rail road kill joy ride',
    'spit fire cracker jack pot belly button hole'
  ].map(function (k) { return k.split(' '); });
  if (typeof module !== 'undefined' && module.exports) module.exports = OVNING;
  else rot.ORDKEDJAN_OVNING = OVNING;
})(typeof window !== 'undefined' ? window : globalThis);
