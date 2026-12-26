#!/usr/bin/env python3
"""Bygger övningskedjorna (kedjor.js) och kandidaterna till veckans kedja för Ordkedjan.

Körs:  python3 valj-kedjor.py <enable1.txt> <mapp med wordlist-english> <kandidater.json utanför repot>
  enable1.txt:        ENABLE-ordlistan (public domain), t.ex. github.com/dolph/dictionary
  wordlist-english:   npm-paketet wordlist-english (SCOWL, se ../ordhjulet/SCOWL-Copyright.txt)
Sedan:  node valj-veckans.js <kandidater.json>   (väljer veckans kedja i hemlighet och skriver in den förvrängd)

En kedja är 8 ord där varje par grannord blir ett ihopskrivet sammansatt ord (snow+ball, ball+room ...).
Paren står i par.txt, handplockade bland ord där båda halvorna är vanliga ord (SCOWL nivå 10–35) och hela ordet
finns i ENABLE eller SCOWL. Paren ska vara "riktiga" sammansättningar (inte car+pet, sea+son).

Varje gömt ord (de sex i mitten) måste vara det enda ordet med samma längd och första bokstav som bildar ett
ord med båda grannarna. Här räknas alla ord i ENABLE och SCOWL upp till nivå 70, också ovanliga, så att
spelaren aldrig kan ha ett annat rätt svar än det som står i kedjan.
"""
import collections, json, os, random, re, sys

enable_fil, scowl_mapp, kand_fil = sys.argv[1], sys.argv[2], sys.argv[3]
ut = os.path.dirname(os.path.abspath(__file__))
rot = os.path.abspath(os.path.join(ut, '..', '..', '..'))
if os.path.abspath(kand_fil).startswith(rot + os.sep):
    sys.exit('Kandidaterna ska ligga utanför repot (de innehåller veckans kedja i klartext).')

ANTAL_OVNING = 20
HUBBAR = {'out', 'off', 'down', 'up', 'side', 'back', 'over', 'way', 'in', 'house', 'man', 'work', 'board', 'set',
          'hand', 'ball'}   # vanliga småord, högst två per kedja så att kedjorna inte blir lika varandra

with open(enable_fil) as f:
    ordbok = {x.strip() for x in f if re.fullmatch('[a-z]+', x.strip())}
for v in ('english', 'american', 'british'):
    for n in (10, 20, 35, 40, 50, 55, 60, 70):
        p = os.path.join(scowl_mapp, '%s-words-%d.json' % (v, n))
        if os.path.exists(p):
            with open(p) as f:
                ordbok |= {w for w in json.load(f) if re.fullmatch('[a-z]+', w)}

with open(os.path.join(ut, 'par.txt')) as f:
    par = [rad.strip().split('+') for rad in f if '+' in rad]
saknas = [a + b for a, b in par if a + b not in ordbok]
if saknas:
    sys.exit('Finns inte i ordlistorna: ' + ' '.join(saknas))

efter = collections.defaultdict(set)
for a, b in par:
    efter[a].add(b)
alla_ord = sorted(set(a for a, b in par) | set(b for a, b in par))
grupp = collections.defaultdict(set)
for w in ordbok:
    if 3 <= len(w) <= 8:
        grupp[(len(w), w[0])].add(w)


def entydig(k, i):
    w, v, h = k[i], k[i - 1], k[i + 1]
    return [x for x in grupp[(len(w), w[0])] if v + x in ordbok and x + h in ordbok] == [w]


def godkand(k):
    return (len(k) == 8 and len(set(k)) == 8 and all(len(w) <= 8 for w in k) and all(len(w) <= 7 for w in k[1:7])
            and sum(w in HUBBAR for w in k) <= 2 and all(entydig(k, i) for i in range(1, 7)))


def kedja(r):
    while True:
        k = [r.choice(alla_ord)]
        while len(k) < 8:
            n = sorted(efter[k[-1]] - set(k))
            if not n:
                break
            k.append(r.choice(n))
        if godkand(k):
            return tuple(k)


def valj(r, antal, max_per_ord, forbjudna_ord=(), forbjudna_par=()):
    pool = sorted({kedja(r) for _ in range(20000)})
    r.shuffle(pool)
    anv, anv_par, res = collections.Counter(), set(), []
    for k in pool:
        if len(res) >= antal:
            break
        paren = [k[i] + k[i + 1] for i in range(7)]
        if any(anv[w] >= max_per_ord for w in k) or any(x in anv_par for x in paren) or any(w in forbjudna_ord for w in k[1:7]):
            continue
        if any(k[i] + k[i + 1] in forbjudna_par for i in range(7)):
            continue
        res.append(list(k))
        anv.update(k)
        anv_par.update(paren)
    return res


ovning = valj(random.Random('ordkedjan-ovning-2027'), ANTAL_OVNING, 3)
if len(ovning) < ANTAL_OVNING:
    sys.exit('Bara %d övningskedjor.' % len(ovning))
ovningspar = {k[i] + k[i + 1] for k in ovning for i in range(7)}
# Veckans: inga sammansatta ord som finns i övningen, så att övningen inte hjälper, och inget ord två gånger.
kandidater = valj(random.Random(os.urandom(16)), 10, 1, (), ovningspar)
if not kandidater:
    sys.exit('Inga kandidater till veckans kedja.')

with open(os.path.join(ut, 'kedjor.js'), 'w') as f:
    f.write('// Ordkedjans övningskedjor i klartext (Behnosh får se dem). Byggs av valj-kedjor.py, ändra inte för hand.\n')
    f.write('// Varje par grannord blir ett sammansatt ord. Veckans kedja står förvrängd i ordkedjan.js.\n')
    f.write('(function (rot) {\n  var OVNING = [\n')
    f.write(',\n'.join("    '%s'" % ' '.join(k) for k in ovning))
    f.write('\n  ].map(function (k) { return k.split(\' \'); });\n')
    f.write("  if (typeof module !== 'undefined' && module.exports) module.exports = OVNING;\n")
    f.write('  else rot.ORDKEDJAN_OVNING = OVNING;\n')
    f.write("})(typeof window !== 'undefined' ? window : globalThis);\n")
with open(kand_fil, 'w') as f:
    json.dump(kandidater, f)
print('%d övningskedjor i kedjor.js, %d kandidater till veckans kedja i %s (skrivs inte ut).'
      % (len(ovning), len(kandidater), kand_fil))
