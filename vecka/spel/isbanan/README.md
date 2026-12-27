# Ice Slide / Isbanan (vännernas veckokalender 2027, Q1, lördag 23 januari)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- En kälke på en frusen sjö. Svep, tryck åt det håll man vill eller använd pilarna (även piltangenter/WASD).
  Kälken glider rakt fram tills nästa ruta är en sten eller kanten, och kan inte stanna mitt på isen (inte heller
  på flaggan om inget stoppar den där). Banan är klar när kälken stannar på flaggan.
- Fem banor i rad: 6×6, 7×7, 8×8, 9×9 och 10×10, de två sista med tunn is (4 och 5 flak, Behnoshs önskan). Tunn is spricker till vatten när kälken har lämnat den
  (inte rutan den står på). Glider kälken ut i vattnet plaskar den i, och banan börjar om (draget räknas, klockan går).
- Undo och Restart är gratis (Ctrl/Cmd+Z ångrar), men klockan går. Dragen visas, och färsta möjliga visas efter varje bana.
- Snabbast sammanlagd tid vinner. Klockan startar med Start (och Next board), står still mellan banorna och pausas när
  man lämnar sidan (`Advent.pausKlocka`). Medaljer (gissade): guld ≤ 3:00, silver ≤ 5:00, brons ≤ 8:00. Ändras i
  `GULD`, `SILVER`, `BRONS`.
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Reglerna är öppna tills man har tryckt
  Start en gång (`friends:isbanan:regler-sedda`), sedan fällda under banan.
- Banorna (`isbanan.js`): stenar och tunn is slumpas, kälkens start också. Bredden först räknar ut alla rutor kälken kan
  stanna på, och flaggan läggs där kortaste lösningen är längst inom nivåns gränser (`NIVAER`: 6–7, 7–9, 9–11, 10–12,
  11–14 drag) och där det finns högst 2 (de två sista 3) olika kortaste lösningar. På de två sista banorna ska tunna isen spela roll:
  utan sprickor vore den kortare, och lösningen passerar minst två flak.
- I övningen visar "Show the way" vägen härifrån som en streckad linje med numrerade stopp, och banan märks "with help".
  Ge upp (veckans omgång) visar vägen från start.
- Veckans fem banor står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), valda med
  `node vecka/spel/isbanan/valj-banor.js` (hemligt frö, tio kandidater per nivå, skriver aldrig ut banorna). Nuvarande
  banor (2026-12-26) är valda så, så inte heller Claude vet vilka det är. Övningsbanor slumpas i telefonen (aldrig veckans).
  Provsidan öppnar övningen, veckans omgång bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med
  `?vecka=1`, och visa bara övningsbanor på skärmdumpar.
- Sparas i telefonen med prefixet `friends:` (`isbanan:<lördagens datum>`) efter varje drag, som en lista drag sedan
  senaste omstart. Första försöket räknas. Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1`): övning, och `Advent.Prov.runda(tiondelar, text)` (lägre är bättre).
- Kvartalets tema (`?kvartal=1–4`). Isen är ljus i alla kvartal, kälken röd, flaggan i `--accent`.
- Testerna ligger i projektmappen `vanner/vecka/isbanan/tester/` (`node e2e.js` från repots rot).
