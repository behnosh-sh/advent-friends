# Light Mix / Ljusblandningen (vännernas veckokalender 2027, Q1, lördag 30 januari)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Ersätter Color Sort (Färgsorteringen), som Behnosh tyckte var för likt vanliga sorteringsspel och för lätt.

- Rutnät med en lampa till vänster om varje rad och en ovanför varje kolumn. En lampa är röd, grön, blå eller släckt.
  Varje ruta lyses av sin rads och sin kolumns lampa och ljuset blandas: röd + grön = gul, röd + blå = rosa,
  grön + blå = turkos, samma färg två gånger = den färgen, inget = svart.
- Några rutor har en ring i den färg rutan ska ha. Ställ lamporna så att alla ringar får sin färg. Det finns alltid exakt
  en lösning, så det går att resonera sig fram (som sudoku). Ringen får en bock när rutan har rätt färg.
- Tryck på en lampa och välj färg under rutnätet (på dator: r, g, b, 0/x, Escape). Varje byte av en lampa räknas.
- Tre banor: 4×4, 5×5 och 6×6 (`NIVAER` i `ljusblandningen.js`).
- Poäng: byten sammanlagt, färst vinner, vid lika lägst sammanlagd tid. Färsta möjliga = antal tända lampor i lösningen.
  Värde för tavlan senare (och Mästarprovet): byten · 100000 + tiondelar (lägre är bättre).
- Medaljer (gissade): guld högst 2 byten över färsta möjliga totalt, silver 5, brons 10. Ändras i `GULD`, `SILVER`, `BRONS`.
- Banorna: lamporna slumpas (alla tre färgerna med, högst två släckta). Alla rutor som ledtrådar, sedan tas ledtrådar bort
  i slumpad ordning så länge det fortfarande finns exakt en lösning (`antalLosningar`). 4×4 får tillbaka 2 ledtrådar,
  5×5 en, 6×6 ingen (minsta möjliga, svårast).
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Inget rutnät syns före Start. Reglerna är öppna
  tills man har tryckt Start en gång (`friends:ljusblandningen:regler-sedda`), sedan fällda under rutnätet. Klockan startar
  bara med Start (och Next board), står still mellan banorna och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Övningen: "Show the answer" ställer lamporna som i lösningen (bytena räknas, banan märks "with help").
  Ge upp (veckans omgång): svaret på banan visas.
- Veckans tre banor står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), valda med
  `node vecka/spel/ljusblandningen/valj-banor.js` (hemligt frö, fem kandidater per nivå, den med färst ledtrådar väljs,
  skriver aldrig ut banorna). Nuvarande banor (2026-12-27) är valda så, så inte heller Claude vet vilka det är.
  Övningsbanor slumpas i telefonen (aldrig veckans). Provsidan öppnar övningen, veckans omgång bara med `?vecka=1`.
  Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsbanor på skärmdumpar.
- Sparas i telefonen med prefixet `friends:` (`ljusblandningen:<lördagens datum>`) efter varje byte. Första försöket räknas.
  Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1`). Kvartalets tema (`?kvartal=1–4`); ljusets färger är desamma i alla kvartal.
- Testerna ligger i projektmappen `vanner/vecka/ljusblandningen/tester/` (`node e2e.js [bildmapp]` från repots rot,
  med `python3 -m http.server 8123` igång).
