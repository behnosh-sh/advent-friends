# Fuse / Stubinen (vännernas veckokalender 2027, Q2, lördag 12 juni)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/bracket-city-plan.md`. Veckan var tänkt som länkvecka med Bracket City,
men The Atlantic kräver konto, så det här är ett eget spel med ord i ord och en tvist: brinnande stubiner.

- En engelsk gåta med ledtrådar i ledtrådar i hakparenteser. Svaret på en inre ledtråd fälls in i den yttre,
  och hela gåtan är en enda yttre ledtråd (slutsvaret).
- Varje lösbar ledtråd har en egen brinnande stubin: 40 s för de innersta, 70 s för dem med ledtrådar i,
  2 min för slutsvaret (`LANGD` i `stubinen.js`). Högst tre brinner samtidigt (`TANDA_MAX`). De tänds i
  läsordning; övriga lösbara står dämpade och väntar.
- Tryck på en brinnande ledtråd (i texten eller på kortet) och skriv på tangentbordet. När rutorna är fulla rättas
  svaret. Fel bränner 5 s av stubinen (`FEL_STRAFF`). Brinner stubinen ut visas svaret i rött och ger 0.
- Poäng 0–100: medelvärdet av hur stor del av stubinen som var kvar för varje ledtråd. Högst poäng vinner,
  sedan lägst tid. Jämförbart värde `Stubinen.varde` (lägre är bättre).
- Medaljer (gissade): guld ≥ 80, silver ≥ 65, brons ≥ 50 (`GULD`, `SILVER`, `BRONS` i index.html).
- All tid räknas i spelets tid. Stubinerna står still under pausen (`Advent.pausKlocka`, pausrutan täcker gåtan).
  `Stubinen.uppdatera` för fram läget händelse för händelse, så ett sparat läge fortsätter exakt efter omladdning.
- Efter rundan visas hela gåtan uppvecklad, `[ledtråd → SVAR]`, grönt/accent = löst, rött = brann ut, gult = facit.
- Startskärm med fällbara regler och Start. Övning före och efter veckans gåta, inte mitt i. `?gata=N` öppnar
  övningsgåta N (1–8) först. Veckans omgång bara med `?vecka=1`.
- Sparas i telefonen med prefixet `friends:` (`stubinen:<lördagens datum>`) vid varje händelse.
- Fungerar i Mästarprovet (`?prov=1` i en ram): övning, och `Advent.Prov.runda(poäng, 'N points')`.
- Kvartalets tema (`?kvartal=1–4`). Allt följer `--himmel`/`--accent`.
- Testerna ligger i projektmappen `vanner/vecka/stubinen/tester/` (`node e2e.js` från repots rot).

## Gåtorna

- `gator.js`: 8 övningsgåtor i klartext, format `[ledtråd|svar]`, svar ett ord a–z.
- `Stubinen.kontrollera(text)` godkänner en gåta: 5–12 ledtrådar, minst tre nivåer, och ingen ledtråd innehåller
  sitt eget svar som ord. Antalet rutor visar svarets längd, vilket skiljer t.ex. autumn/fall.
- Veckans gåta valdes med en hemlig slump bland fyra sommargåtor och står förvrängd i `stubinen.js`
  (ingen, inte heller Claude, vet vilken):

      node vecka/spel/stubinen/valj-veckans.js kandidater.json   # ["[…|…]", …], utanför repot
