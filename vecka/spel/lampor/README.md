# Lanterns / Släck lamporna (vännernas veckokalender 2027, Q3, lördag 31 juli)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Släck alla lyktor. Tre brädor i rad, var och en med en ny twist:
  1. 5×5, plus: ett tryck växlar lyktan och de fyra rakt intill.
  2. 6×6, diagonaler: ett tryck växlar lyktan och de fyra diagonala grannarna.
  3. 7×7, tre lägen (stark, svag, släckt): ett tryck sänker lyktan och de fyra rakt intill ett steg, släckt blir stark.
- Varje tryck räknas. Det finns ingen Undo. Start over ställer tillbaka brädan, men trycken räknas fortfarande.
- Färst tryck totalt vinner, vid lika snabbast tid. Klockan startar med Start (och Next board), står still mellan
  brädorna och pausas när man lämnar sidan (`Advent.pausKlocka`). Efter varje bräda visas färsta möjliga tryck,
  och mellanrutan visar nästa brädas regel med ett litet mönster.
- Färsta tryck räknas exakt i `lampor.js` (`los`): A·x = läget mod 2 eller 3, Gauss-elimination, sedan prövas hela
  nollrummet (5×5 plus har fyra lösningar, de andra är entydiga).
- Medaljer (gissade): guld högst 2 tryck över bästa möjliga totalt, silver 6, brons 14. Ändras i `GULD`, `SILVER`, `BRONS`.
- Brädorna slumpas genom att trycka på några lyktor och behålla brädan om färsta tryck blir 7–8, 9–10 och 10–11
  (`NIVAER` i `lampor.js`). Övningsbrädor slumpas varje gång (aldrig veckans). Övning går före och efter veckans omgång,
  inte mitt i. I övningen visar "Show the solution" ringar på lyktorna man ska trycka på (×2 för två tryck), och brädan
  märks "with help".
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Ingen bräda syns och klockan står still tills
  man trycker Start. Reglerna är öppna tills man har tryckt Start en gång (`friends:lampor:regler-sedda`), sedan fällda.
  Tryck på lyktorna räknas på `click`, så ett finger som scrollar trycker inte.
- Sparas i telefonen med prefixet `friends:` (`lampor:<lördagens datum>`) efter varje tryck.
- Fungerar i Mästarprovet (`?prov=1`): övning, och `Advent.Prov.runda(tryck * 100000 + tiondelar, text)` (lägre är bättre).
- Kvartalets tema (`?kvartal=1–4`). Lyktorna lyser i `--accent`.
- Ge upp via `Advent.fraga`: lösningen från början visas som ringar.
- Testerna ligger i projektmappen `vanner/vecka/lampor/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans tre brädor står förvrängda i koden (`Hemlig.las`, `js/hemlig.js`), valda med
  `node vecka/spel/lampor/valj-brador.js` (hemligt frö, skriver aldrig ut brädorna). Provsidan öppnar övningen, veckans
  omgång bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsbrädor
  på skärmdumpar.
