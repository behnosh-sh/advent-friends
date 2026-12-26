# Bygger frågebanken till Who Sells What? ur OEC:s exportdata (BACI, HS4, 2024).
#   curl -o /tmp/oec.json 'https://oec.world/api/olap-proxy/data.jsonrecords?cube=trade_i_baci_a_92&measures=Trade+Value&drilldowns=Exporter+Country,HS4&Year=2024'
#   python3 vecka/spel/who-sells-what/bygg-fragor.py /tmp/oec.json /tmp/kandidater.json
# Skriver alla frågor (båda sorterna) till kandidatfilen utanför repot. valj-veckans.js väljer sedan veckans
# åtta i hemlighet och skriver övningsfrågorna i klartext och veckans förvrängda.
import json, math, random, sys
from collections import defaultdict

AR = 2024
rader = json.load(open(sys.argv[1]))['data']
varde = defaultdict(dict)          # land -> hs4 -> USD
namn_hs = {}
for r in rader:
    varde[r['Exporter Country ID']][r['HS4 ID']] = r['Trade Value']
    namn_hs[r['HS4 ID']] = r['HS4']
summa = {c: sum(v.values()) for c, v in varde.items()}
per_vara = defaultdict(dict)
for c, v in varde.items():
    for p, x in v.items():
        per_vara[p][c] = x

# Länder som får vara med (kända, tillräckligt stor export, ingen ren omlastningshamn). OEC-id -> namn på sidan.
LAND = {
    'aschn': 'China', 'nausa': 'United States', 'eudeu': 'Germany', 'askor': 'South Korea', 'asjpn': 'Japan',
    'namex': 'Mexico', 'euita': 'Italy', 'eufra': 'France', 'astwn': 'Taiwan', 'eunld': 'Netherlands',
    'nacan': 'Canada', 'asvnm': 'Vietnam', 'asind': 'India', 'asmys': 'Malaysia', 'eugbr': 'United Kingdom',
    'euche': 'Switzerland', 'euesp': 'Spain', 'eubel': 'Belgium', 'eurus': 'Russia', 'ocaus': 'Australia',
    'sabra': 'Brazil', 'astha': 'Thailand', 'eupol': 'Poland', 'asare': 'United Arab Emirates',
    'assau': 'Saudi Arabia', 'asidn': 'Indonesia', 'astur': 'Turkey', 'euirl': 'Ireland', 'eucze': 'Czechia',
    'euaut': 'Austria', 'euswe': 'Sweden', 'eunor': 'Norway', 'afzaf': 'South Africa', 'euhun': 'Hungary',
    'eudnk': 'Denmark', 'asirq': 'Iraq', 'eusvk': 'Slovakia', 'eurou': 'Romania', 'sachl': 'Chile',
    'asphl': 'Philippines', 'askaz': 'Kazakhstan', 'asqat': 'Qatar', 'euprt': 'Portugal', 'eufin': 'Finland',
    'saper': 'Peru', 'saarg': 'Argentina', 'asisr': 'Israel', 'askwt': 'Kuwait', 'afnga': 'Nigeria',
    'afmar': 'Morocco', 'asbgd': 'Bangladesh', 'afegy': 'Egypt', 'sacol': 'Colombia', 'eugrc': 'Greece',
    'eubgr': 'Bulgaria', 'afdza': 'Algeria', 'euukr': 'Ukraine', 'ocnzl': 'New Zealand', 'afago': 'Angola',
    'askhm': 'Cambodia', 'saecu': 'Ecuador', 'aspak': 'Pakistan', 'afcod': 'DR Congo', 'nacri': 'Costa Rica',
    'afciv': 'Côte d’Ivoire', 'saguy': 'Guyana', 'aftun': 'Tunisia', 'euhrv': 'Croatia', 'euest': 'Estonia',
    'afgha': 'Ghana', 'nagtm': 'Guatemala', 'asmng': 'Mongolia', 'afzmb': 'Zambia', 'aslka': 'Sri Lanka',
    'ocpng': 'Papua New Guinea', 'saury': 'Uruguay', 'aftza': 'Tanzania', 'sapry': 'Paraguay', 'sabol': 'Bolivia',
    'afken': 'Kenya', 'afnam': 'Namibia', 'euisl': 'Iceland', 'afbwa': 'Botswana', 'afmdg': 'Madagascar',
    'afeth': 'Ethiopia', 'asgeo': 'Georgia', 'eulux': 'Luxembourg', 'assgp': 'Singapore',
}
DEL = {c[:2] for c in LAND}  # af as eu na oc sa

# Kortare och begripligare namn på varorna i exportkartan.
KORT = {
    'Crude Petroleum': 'Crude oil', 'Refined Petroleum': 'Refined oil', 'Petroleum Gas': 'Natural gas',
    'Integrated Circuits': 'Microchips', 'Broadcasting Equipment': 'Phones & radio gear',
    'Packaged Medicaments': 'Medicines', 'Unpackaged Medicaments': 'Bulk medicines',
    'Motor vehicles; parts and accessories (8701 to 8705)': 'Car parts', 'Office Machine Parts': 'Computer parts',
    'Vaccines, blood, antisera, toxins and cultures': 'Vaccines & blood products',
    'Planes, Helicopters, and/or Spacecraft': 'Aircraft', 'Aircraft parts (gliders, balloons, and powered aircraft)': 'Aircraft parts',
    'Coal, Briquettes and Similar Manufactured Solid Fuels': 'Coal', 'Delivery Trucks': 'Trucks',
    'Hard Liquor': 'Spirits', 'Non-fillet Fresh Fish': 'Fresh fish', 'Non-fillet Frozen Fish': 'Frozen fish',
    'Sulfate Chemical Woodpulp': 'Wood pulp', 'Coconuts, Brazil Nuts, and Cashews': 'Coconuts & cashews',
    'Precious Metal Watches': 'Luxury watches', 'Video and Card Games': 'Video games & cards',
    'Uranium and Thorium Ore': 'Uranium ore', 'Electricity': 'Electricity', 'Gold': 'Gold',
    'Copper Ore': 'Copper ore', 'Refined Copper': 'Copper', 'Raw Aluminium': 'Aluminium',
    'Tropical Fruits': 'Avocados, mangoes & co.', 'Nutmeg, mace and cardamons': 'Nutmeg & cardamom',
    'Bicycles, delivery tricycles, other cycles': 'Bicycles', 'Motorcycles and cycles': 'Motorcycles',
    'Other toys': 'Toys', 'Passenger and Cargo Ships': 'Ships', 'Raw Sugar': 'Sugar', 'Pure Olive Oil': 'Olive oil',
    'Frozen Bovine Meat': 'Frozen beef', 'Bovine Meat': 'Beef', 'Pig Meat': 'Pork', 'Poultry Meat': 'Chicken',
    'Electric Batteries': 'Batteries', 'Video Displays': 'Screens', 'Gas Turbines': 'Jet engines & turbines',
    'Base Metal Watches': 'Watches', 'Rolled Tobacco': 'Cigarettes', 'Knit Sweaters': 'Sweaters',
    'Non-Knit Women\'s Suits': 'Women’s suits', 'Leather Footwear': 'Leather shoes', 'Raw Cotton': 'Cotton',
    'Rubber Tires': 'Tyres', 'Iron Ore': 'Iron ore', 'Diamonds': 'Diamonds', 'Soybeans': 'Soybeans',
    'Cars': 'Cars', 'Computers': 'Computers', 'Semiconductor Devices': 'Solar cells & LEDs',
    'Raw Nickel': 'Nickel', 'Nickel Mattes': 'Nickel', 'Cobalt': 'Cobalt', 'Platinum': 'Platinum',
    'Machinery Having Individual Functions': 'Machinery', 'Nitrogen Heterocyclic Compounds': 'Pharma chemicals',
    'Ethylene Polymers': 'Plastics', 'Propylene Polymers': 'Plastics', 'Acyclic Alcohol Derivatives': 'Chemicals',
    'Radioactive Chemicals': 'Uranium products', 'Hydrogen, rare gases and other non-metals': 'Industrial gases',
    'Mixed Mineral or Chemical Fertilizers': 'Fertilizers', 'Nitrogenous Fertilizers': 'Fertilizers',
    'Crustaceans': 'Shrimp & crabs', 'Seed Oils': 'Sunflower oil', 'Concentrated Milk': 'Milk powder',
    'Other Fruits': 'Berries & kiwifruit', 'Pitted Fruits': 'Cherries & peaches', 'Raw Copper': 'Copper',
    "Non-Knit Men's Suits": 'Men’s suits', "Knit Women's Suits": 'Women’s suits', "Knit Men's Suits": 'Men’s suits',
    "Other Women's Undergarments": 'Underwear', "Knit Women's Undergarments": 'Underwear',
    "Non-Knit Men's Shirts": 'Shirts', 'Knit T-shirts': 'T-shirts',
    'Large Flat-Rolled Stainless Steel': 'Steel', 'Iron Blocks': 'Steel', 'Iron Sheet Piling': 'Steel',
    'Kaolin Coated Paper': 'Paper', 'Trunks and Cases': 'Bags & suitcases', 'House Linens': 'Bed & bath linen',
    'Heavy Pure Woven Cotton': 'Cotton fabric', 'Blank Audio Media': 'Memory cards & disks',
    'Precious Metal Ore': 'Silver & gold ore', 'Railway Cargo Containers': 'Containers',
    'Special Purpose Ships': 'Oil rigs & special ships', 'Broadcasting Accessories': 'Phone parts',
    'Textile Footwear': 'Sneakers', 'Rubber Footwear': 'Rubber shoes', 'Other Furniture': 'Furniture',
    'Scented Mixtures': 'Flavours & fragrances', 'Beauty Products': 'Make-up & skin care',
    'Insulated Wire': 'Cables', 'Electrical Control Boards': 'Control panels', 'Soybean Meal': 'Soy meal',
    'Animal Hair': 'Cashmere', 'Other Oily Seeds': 'Sesame & other seeds', 'Dried Legumes': 'Beans & lentils',
    'Sheep and Goat Meat': 'Lamb', 'Rough Wood': 'Logs', 'Explosive Ammunition': 'Ammunition',
    'Orthopedic Appliances': 'Medical implants', 'Other Edible Preparations': 'Food products',
    'Spark-Ignition Engines': 'Car engines', 'Electrical Transformers': 'Transformers',
    'Large Construction Vehicles': 'Excavators & bulldozers', 'Processed Fish': 'Canned fish',
}
# Samma sak för namn som OEC stavar lite olika (jämförs efter att namnet fått liten bokstav).
KORT2 = {
    'Bovine': 'Cattle', 'Acyclic alcohol derivatives': 'Chemicals', 'Acyclic alcohols derivatives': 'Chemicals',
    'Cyclic hydrocarbons': 'Chemicals', 'Precious metal scraps': 'Gold & silver scrap',
    'Other measuring instruments': 'Measuring instruments', 'Raw tin': 'Tin', 'Tin ores': 'Tin ore',
    'Used rubber tires': 'Used tyres', 'Carbonates': 'Lithium & carbonates',
}
def kort(p):
    n = namn_hs[p]
    if n in KORT: return KORT[n]
    n = n.split(';')[0].split(' (')[0]
    n = n[0] + n[1:].lower()
    return KORT2.get(n, n)

# "the United States", "the Netherlands" … i löptext.
MED_THE = {'United States', 'United Kingdom', 'Netherlands', 'United Arab Emirates', 'Philippines', 'DR Congo'}
NAMN_OEC = {r['Exporter Country ID']: r['Exporter Country'] for r in rader}
def landnamn(c, borjan=False):
    n = LAND.get(c) or NAMN_OEC[c]
    if n in MED_THE: n = ('The ' if borjan else 'the ') + n
    return n
def genitiv(n): return n + ('’' if n.endswith('s') else '’s')
def liten_bokstav(n): return n if n[:2].isupper() else n[0].lower() + n[1:]

# Sort 2: "Who sells the most …?" Varan (som den står i frågan), emoji och OEC-id.
VAROR = [
    (20901, 'coffee', '☕'), (20803, 'bananas', '🍌'), (42204, 'wine', '🍷'), (41801, 'cocoa beans', '🫘'),
    (178703, 'cars', '🚗'), (52603, 'copper ore', '⛏️'), (52601, 'iron ore', '⛏️'), (52709, 'crude oil', '🛢️'),
    (147102, 'diamonds', '💎'), (147108, 'gold', '🥇'), (21201, 'soybeans', '🫛'), (21006, 'rice', '🍚'),
    (20603, 'cut flowers', '💐'), (41806, 'chocolate', '🍫'), (209504, 'video games', '🎮'), (63002, 'vaccines', '💉'),
    (41701, 'sugar', '🍬'), (31511, 'palm oil', '🌴'), (31509, 'olive oil', '🫒'), (20804, 'avocados and mangoes', '🥑'),
    (20805, 'citrus fruit', '🍊'), (42203, 'beer', '🍺'), (42208, 'spirits (whisky, tequila …)', '🥃'),
    (115201, 'cotton', '☁️'), (115101, 'wool', '🐑'), (74001, 'natural rubber', '🌳'), (94407, 'sawn wood', '🪵'),
    (126403, 'leather shoes', '👞'), (189101, 'luxury watches', '⌚'), (178712, 'bicycles', '🚲'),
    (63303, 'perfume', '🌸'), (147101, 'pearls', '🦪'), (20906, 'cinnamon', '🌿'), (20904, 'pepper', '🌶️'),
    (20905, 'vanilla', '🍦'), (20907, 'cloves', '🌿'), (20908, 'nutmeg and cardamom', '🌰'),
    (20801, 'coconuts and cashews', '🥥'), (20808, 'apples and pears', '🍎'), (20702, 'tomatoes', '🍅'),
    (20701, 'potatoes', '🥔'), (20703, 'onions', '🧅'), (41902, 'pasta', '🍝'), (10405, 'butter', '🧈'),
    (10407, 'eggs', '🥚'), (10207, 'chicken', '🍗'), (10202, 'frozen beef', '🥩'), (10306, 'shrimp and crabs', '🦐'),
    (10304, 'fish fillets', '🐟'), (10302, 'fresh fish (mostly salmon)', '🐟'), (219701, 'paintings', '🖼️'),
    (189207, 'electric guitars and keyboards', '🎸'), (52612, 'uranium ore', '☢️'), (158105, 'cobalt', '🔋'),
    (147110, 'platinum', '💍'), (147106, 'silver', '🥈'), (52701, 'coal', '⚫'), (52711, 'natural gas', '🔥'),
    (21202, 'peanuts', '🥜'), (20807, 'melons', '🍈'), (178701, 'tractors', '🚜'), (178711, 'motorcycles', '🏍️'),
    (116110, 'sweaters', '🧶'), (209503, 'toys', '🧸'), (20813, 'dried fruit', '🍇'), (52716, 'electricity', '⚡'),
    (20806, 'grapes', '🍇'), (10203, 'pork', '🥓'), (189102, 'everyday watches', '⌚'),
]

slump = random.Random(2027)

def blanda(ratt, fel):
    alt = [ratt] + fel
    slump.shuffle(alt)
    return alt, alt.index(ratt)

def pct(x): return round(x * 100)

fragor = []

# Sort 1: "Who sells this?" Landets sex största varor och resten som "Other".
vektor = {}
for c in LAND:
    v = varde[c]; t = summa[c]
    vektor[c] = {p: x / t for p, x in v.items()}
def likhet(a, b):
    va, vb = vektor[a], vektor[b]
    s = sum(x * vb.get(p, 0) for p, x in va.items())
    return s / math.sqrt(sum(x * x for x in va.values()) * sum(x * x for x in vb.values()))

for c, n in LAND.items():
    t = summa[c]
    # Sex största varorna. Varor som fått samma korta namn slås ihop (t.ex. Plastics).
    bitar = []
    for p, x in sorted(varde[c].items(), key=lambda x: -x[1])[:20]:
        k = kort(p)
        for b in bitar:
            if b[0] == k: b[1] += x; break
        else:
            if len(bitar) < 6: bitar.append([k, x])
    bitar.sort(key=lambda b: -b[1])
    bitar = [[k, round(x / t * 100, 1)] for k, x in bitar]
    if bitar[0][1] < 4:   # för spretig export, kartan säger inget
        continue
    ovrigt = round(100 - sum(b[1] for b in bitar), 1)
    # Tre lurendrejare: de mest lika länderna, högst ett från samma världsdel.
    # Bara länder med export av ungefär samma storlek (inom en faktor 10), så att svaret inte sticker ut.
    kandidater = sorted((d for d in LAND if d != c and t / 10 <= summa[d] <= t * 10), key=lambda d: -likhet(c, d))
    fel, samma = [], 0
    for d in kandidater:
        if d[:2] == c[:2]:
            if samma: continue
            samma += 1
        fel.append(LAND[d])
        if len(fel) == 3: break
    alt, ratt = blanda(n, fel)
    storst = bitar[0]
    fragor.append({
        'typ': 'land', 'id': c, 'bitar': bitar, 'ovrigt': ovrigt, 'alternativ': alt, 'ratt': ratt,
        'fakta': f"{genitiv(landnamn(c, True))} biggest export is {liten_bokstav(storst[0])}: "
                 f"{pct(storst[1] / 100)}% of the ${t / 1e9:,.0f} billion it sold abroad in {AR}.",
    })

# Sort 2: bara där ettan är klart störst (minst 1,3 gånger tvåan), så att svaret inte hänger på decimaler.
for p, vara, emoji in VAROR:
    v = per_vara[p]; t = sum(v.values())
    alla = [c for c, _ in sorted(v.items(), key=lambda x: -x[1])]
    topp = [c for c in alla if c in LAND][:8]
    if len(topp) < 4 or topp[0] != alla[0] or v[alla[0]] < 1.3 * v[alla[1]]:
        continue
    andra = alla[1]
    fel = slump.sample(topp[1:], 3)
    alt, ratt = blanda(LAND[topp[0]], [LAND[d] for d in fel])
    fragor.append({
        'typ': 'vara', 'id': p, 'vara': vara, 'emoji': emoji, 'alternativ': alt, 'ratt': ratt, 'svar': topp[0],
        'fakta': f"{landnamn(topp[0], True)} sells {pct(v[topp[0]] / t)}% of all the {vara.split(' (')[0]} exported in the world. "
                 f"Next comes {landnamn(andra)} with {pct(v[andra] / t)}%.",
    })

json.dump(fragor, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
print(sum(f['typ'] == 'land' for f in fragor), 'landfrågor,', sum(f['typ'] == 'vara' for f in fragor), 'varufrågor')
