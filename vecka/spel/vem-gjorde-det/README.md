# Who Did It? / Vem gjorde det? (vännernas veckokalender 2027, Q3 vecka 10, lördag 4 september)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Ett litet, mysigt och fånigt mysterium med förhör. En kort berättelse och fem påhittade misstänkta som var och en
  säger var de var (gratis). Sedan kan man ställa två frågor till var och en (samma två frågor till alla i ett fall,
  så att frågan inte avslöjar vad som är viktigt) och titta på fyra platser. Varje fråga och plats lägger till 15 s.
- Regeln: alla talar sanning utom den skyldige, som kan ljuga. Platserna ljuger aldrig. Ledtrådarna ska gå att se
  (lera, fotspår, blöta stövlar), inga påhittade regler om figurerna, och en misstänkt ska se skyldig ut utan att vara det.
- "Cross out" på ett kort stryker personen (bara en anteckning). Svaren står kvar på korten.
- Anklaga genom att trycka på ett namn under "Who did it?". Ett försök, med "Are you sure?"-ruta (`Advent.fraga`).
  Sedan visas upplösningen.
- Löst fall först, sedan lägst tid (klockan + 15 s per fråga/plats). Klockan startar med "Open the case" och pausas när
  man lämnar sidan (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show who did it" i övningen.
- Medaljer (gissade, bara om fallet är löst): guld ≤ 3:00, silver ≤ 5:00, brons ≤ 8:00. Ändras i `GULD`, `SILVER`, `BRONS`.
- Fallen står i `fall.js`: två övningsfall i klartext (`OVNING`). Övning går före och efter veckans fall, inte mitt i. Veckans riktiga fall står förvrängt i `VECKANS`
  så att det inte går att läsa i källkoden. Behnosh tävlar och ska inte se det. Veckans fall är skrivet och
  förvrängt (lördag 4 september 2027, `VECKANS_DATUM`). Provsidan öppnar övningen; veckans fall nås bara med `?vecka=1`.
  `?fall=N` öppnar övningsfall N direkt.
  Klartexten finns inte sparad någonstans; `V.avkoda(VECKANS)` i node ger tillbaka den om fallet behöver ändras.
- Varje påstående och plats har ett `logik`-uttryck om världen (vem var inne, extra sant/falskt-värden).
  `node vecka/spel/vem-gjorde-det/kontrollera.js` går igenom alla världar och kollar att exakt en kan vara skyldig när
  man vet allt, att det de säger först inte räcker, och att man behöver minst två frågor/platser. Den skriver ut hur få
  som räcker. Svaret skrivs bara ut med `--visa`.
- Nytt riktigt fall: skriv det som JSON utanför repot, kör `kontrollera.js fall.json`, sedan
  `forvrang.js fall.json` och klistra in raden som `VECKANS` i `fall.js`.
- Sparas i telefonen med prefixet `friends:` (`vemgjordedet:<lördagens datum>`). Övningsfallen sparas inte.
- Kvartalets tema som i Crowns (`?kvartal=1–4`). Allt följer `--himmel`/`--accent`.
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.
