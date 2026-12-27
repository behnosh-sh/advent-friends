# Sudoku (vännernas veckokalender 2027, Q3, lördag 24 juli)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än. Plan: `vanner/vecka/sudoku-plan.md`.

- En klassisk sudoku 9 × 9 på medelnivå (30 givna, löses med bara singlar, alltid exakt en lösning). Samma pussel för alla hela veckan.
  Snabbast tid vinner. Klockan startar med Start och står still när man lämnar sidan (`Advent.pausKlocka`).
- Motorn (`sudoku.js`, `window.Sudoku` eller `require` i node) är spelsamlingens (adventskalender, `spelsamling/spel/sudoku/`),
  bara 9 × 9 och med slumpfunktionen som parameter. Rutnätet, knappsatsen, Notes, Erase och röd krockmarkering kommer också därifrån.
- Hint fyller i en rätt siffra (vald cell om den är tom eller fel, annars första felaktiga, annars första tomma) och ger 30 sekunder
  (`TIPS_STRAFF`). Bara krockar markeras röda, inte siffror som är fel mot facit.
- Give up (veckans omgång): lösningen visas och försöket räknas som givet upp, sist. Practice har Show the solution i stället.
- Medaljer (gissade): guld högst 8:00, silver 15:00, brons 25:00 med straff. Ändras i `GULD`, `SILVER`, `BRONS`.
- Startskärm med reglerna och Start. Inget rutnät syns och klockan står still tills man trycker Start. Reglerna är öppna tills man
  har tryckt Start en gång (`friends:sudoku9:regler-sedda`).
- Practice: ett nytt slumpat pussel på medelnivå varje gång, före och efter veckans omgång, inte mitt i.
- Sparas i telefonen med prefixet `friends:` (`sudoku9:<lördagens datum>`) efter varje siffra.
- Mästarprovet (`?prov=1`): övning, `Advent.Prov.runda(tiondelar, text)` (lägre är bättre; ge upp = 60 minuter).
- Kvartalets tema, Q3 Skymning som standard, `?kvartal=1–4` för test. Cellernas färger blandas från `--accent` och `--himmel`.
- Hemligt: veckans pussel står förvrängt i `sudoku.js` (`Hemlig.las`) och väljs med `node vecka/spel/sudoku/valj-pussel.js [frö]`
  (skriptet kontrollerar pusslet och skriver aldrig ut det). Provsidan öppnar övningen, veckans omgång bara med `?vecka=1`.
  Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningspussel på skärmdumpar.
- Tester: projektmappen `vanner/vecka/sudoku/tester/` (`node e2e.js` från repots rot).
