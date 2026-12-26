# Fuse / Stubinen (vännernas veckokalender 2027, Q2, lördag 12 juni)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/bracket-city-plan.md`. Veckan var tänkt som länkvecka med Bracket City,
men The Atlantic kräver konto, så det här är ett eget spel med ord i ord och en tvist: en brinnande stubin.

- En engelsk gåta med ledtrådar i ledtrådar i hakparenteser. Svaret på en inre ledtråd fälls in i den yttre,
  och hela gåtan är en enda yttre ledtråd (slutsvaret).
- Lugna versionen (Behnosh 2026-12-27: en stubin per ledtråd var för stressigt, man såg inte helheten):
  en enda stubin på 6 minuter för hela gåtan (`STUBIN` i `stubinen.js`). Alla ledtrådar som går att lösa lyser
  i texten. Tryck på en och skriv svaret i svarsrutan (rutorna visar antal bokstäver). När rutorna är fulla rättas
  svaret. Efter ett rätt svar väljs den yttre ledtråden om den nu går att lösa, annars nästa i läsordning.
- Fel gissning bränner 10 s (`FEL_STRAFF`). Reveal visar svaret och bränner 30 s (`VISA_STRAFF`), inte på slutsvaret.
- Poäng 0–100 = hur stor del av stubinen som är kvar när slutsvaret är löst. Brinner stubinen ut blir det 0 och
  resten visas i rött. Högst poäng vinner, sedan lägst tid. Jämförbart värde `Stubinen.varde` (lägre är bättre).
- Medaljer (gissade): guld ≥ 60, silver ≥ 40, brons ≥ 20 (`GULD`, `SILVER`, `BRONS` i index.html).
- Stubinen räknas i spelets tid och står still under pausen (`Advent.pausKlocka`, pausrutan täcker gåtan).
- Efter rundan visas hela gåtan uppvecklad, `[ledtråd → SVAR]`, accent = löst, gult = visat (Reveal) eller facit, rött = brann ut.
- Startskärm med fällbara regler och Start. Övning före och efter veckans gåta, inte mitt i. `?gata=N` öppnar
  övningsgåta N (1–8) först. Veckans omgång bara med `?vecka=1`.
- Sparas i telefonen med prefixet `friends:` (`stubinen2:<lördagens datum>`) vid varje händelse.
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
