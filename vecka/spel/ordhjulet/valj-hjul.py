#!/usr/bin/env python3
"""Bygger ordlistan (ord.js) och hjulen (hjul.js) för Ordhjulet.

Körs:  python3 valj-hjul.py <enable1.txt> <mapp med wordlist-english>
  enable1.txt:        ENABLE-ordlistan (public domain), t.ex. github.com/dolph/dictionary
  wordlist-english:   npm-paketet wordlist-english (SCOWL, se SCOWL-Copyright.txt)

Regler i spelet: 3–7 bokstäver, mittenbokstaven måste vara med, varje bokstav en gång.
Därför tas bara ord med sju olika bokstäver eller färre, utan upprepade bokstäver, med.

Godkända ord:  ENABLE + SCOWL nivå 10–50 (engelska, amerikanska, brittiska stavningar), utom stötande ord.
Vanliga ord:   SCOWL nivå 10–35. Bara de visas som "missade" efter rundan, och bara de räknas när hjulen väljs.
Hjulen:        ett mycket vanligt ord på sju olika bokstäver (SCOWL 10–20) och en mittenbokstav där
               hjulet ger 25–50 vanliga ord och högst 110 godkända. Ordningen blandas med ett fast frö,
               så att veckans hjul inte går att läsa ut ur listan utan att räkna.
"""
import json, os, random, re, sys

enable_fil, scowl_mapp = sys.argv[1], sys.argv[2]
ut = os.path.dirname(os.path.abspath(__file__))

def scowl(nivaer):
    s = set()
    for v in ('english', 'american', 'british'):
        for n in nivaer:
            with open(os.path.join(scowl_mapp, '%s-words-%d.json' % (v, n))) as f:
                s |= {w for w in json.load(f) if re.fullmatch('[a-z]+', w)}
    return s

# Stötande ord och svordomar som inte ska godkännas eller visas. Rötterna tar bort alla böjningar.
ROTTER = ('fuck', 'shit', 'cunt', 'bitch', 'whor', 'slut', 'wank', 'twat', 'nigg', 'fagg', 'kike', 'dyke', 'jizz',
          'rapist', 'retard', 'dildo', 'porn', 'pussy', 'dick', 'cock', 'piss')
UNDANTAG = {'dickens', 'dickey', 'dicker', 'cockle', 'cockles', 'cocked', 'cockier', 'cocky', 'cockpit', 'cockade'}
EXAKTA = {'fag', 'fags', 'spic', 'spics', 'chink', 'chinks', 'gook', 'gooks', 'coon', 'coons', 'paki', 'pakis', 'wop',
          'wops', 'homo', 'homos', 'negro', 'rape', 'raped', 'rapes', 'raping', 'tit', 'tits', 'titty', 'cum', 
          'arse', 'arses', 'ass', 'arsed', 'turd', 'turds', 'nazi', 'nazis', 'boob',
          'boobs', 'tranny', 'lesbo', 'boner', 'hooker', 'pimp', 'pimps', 'nympho', 'smut'}

def stotande(w):
    if w in EXAKTA:
        return True
    return w not in UNDANTAG and any(w.startswith(r) for r in ROTTER)

def passar(w):
    return 3 <= len(w) <= 7 and len(set(w)) == len(w) and not stotande(w)

with open(enable_fil) as f:
    enable = {x.strip() for x in f if re.fullmatch('[a-z]+', x.strip())}
vanliga = {w for w in scowl([10, 20, 35]) if passar(w)}
godkanda = {w for w in enable | scowl([40, 50]) if passar(w)} | vanliga
mycket_vanliga = {w for w in scowl([10, 20]) if passar(w)}

hjul = set()
for p in sorted(w for w in mycket_vanliga if len(w) == 7):
    S = set(p)
    del_ord = [w for w in godkanda if set(w) <= S]
    for c in S:
        g = [w for w in del_ord if c in w]
        v = [w for w in g if w in vanliga]
        if 25 <= len(v) <= 50 and len(g) <= 110:
            hjul.add(c + ''.join(sorted(S - {c})))
hjul = sorted(hjul)
random.Random('ordhjulet-2027').shuffle(hjul)

def strang(ord_):
    ord_ = sorted(ord_)
    rader = [' '.join(ord_[i:i + 16]) for i in range(0, len(ord_), 16)]
    return "(\n  '" + "' + ' ' +\n  '".join(rader) + "'\n).split(' ')"

with open(os.path.join(ut, 'ord.js'), 'w') as f:
    f.write('// Ordhjulets ord: 3–7 bokstäver utan upprepade bokstäver. Byggs av valj-hjul.py, ändra inte för hand.\n')
    f.write('// ENABLE (public domain) och SCOWL (se SCOWL-Copyright.txt).\n')
    f.write('// vanliga: SCOWL nivå 10–35, visas som missade ord. ovriga: godkänns också.\n')
    f.write('window.ORDHJUL_ORD = {\n  vanliga: %s,\n  ovriga: %s\n};\n' % (strang(vanliga), strang(godkanda - vanliga)))
with open(os.path.join(ut, 'hjul.js'), 'w') as f:
    f.write('// Ordhjulets hjul: mittenbokstaven först, sedan de sex runt om. Byggs av valj-hjul.py.\n')
    f.write('// Veckans hjul väljs med veckans frö, övningshjulen slumpas bland de andra.\n')
    rader = [' '.join(hjul[i:i + 12]) for i in range(0, len(hjul), 12)]
    f.write("window.ORDHJUL_HJUL = (\n  '" + "' + ' ' +\n  '".join(rader) + "'\n).split(' ');\n")
print('godkända', len(godkanda), 'vanliga', len(vanliga), 'hjul', len(hjul))
