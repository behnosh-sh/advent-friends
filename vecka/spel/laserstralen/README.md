# Laser Beam / Laserstrålen (vännernas veckokalender 2027, Q2 vecka 1, lördag 3 april)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- En laser på kanten skjuter in en stråle i rutnätet. Speglar står snett (/ eller \); ett tryck vänder spegeln.
  Strålen ritas om direkt. Väggar stoppar strålen. En fast stråldelare (streckad, i en ruta) släpper igenom strålen
  och speglar den samtidigt. Banan är klar så fort strålen går genom alla mål (kristallerna tänds).
- Fem banor i rad som blir svårare (`OMGANG` i `laserstralen.js`): 5×5 (2 mål, 4 speglar), 6×6 (3, 6),
  6×6 (3, 7, 3 väggar), 7×7 (4, 9, 3 väggar, stråldelare), 8×8 (5, 11, 4 väggar, stråldelare). Några speglar behövs inte.
- Snabbast sammanlagd tid vinner (beslut 2026-12-26: tid i stället för tryck). Antal tryck och färsta möjliga visas
  efter varje bana men räknas inte. Undo (även Ctrl/Cmd+Z) och Start over (frågar först, klockan går vidare).
- Klockan startar med Start (och Next board), står still mellan banorna och pausas när man lämnar sidan
  (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the solution" i övningen (speglarna som skulle vändas färgas).
- Medaljer (gissade): guld ≤ 3:00, silver ≤ 6:00, brons ≤ 10:00 sammanlagt. Ändras i `GULD`, `SILVER`, `BRONS`.
- Banbygget (`skapaBana`): slumpa laser, väggar, stråldelare och speglar, slumpa en rätt ställning och följ strålen.
  Den måste gå via tillräckligt många speglar, genom stråldelaren och täcka nästan hela planen. Målen väljs ett i taget
  bland rutorna strålen går genom: den ruta som färst andra ställningar också träffar. Alla 2^speglar ställningar prövas,
  och banan godkänns bara om exakt en väg når alla mål. Startläget slumpas så att banan inte är klar och minst hälften
  av speglarna på vägen står fel. Banorna är egna, inga kopior ur kända samlingar.
- Veckans banor står i `laserstralen.js` (`VECKANS`), samma för alla. Välj nya med
  `node vecka/spel/laserstralen/valj-banor.js [frö]` (utan frö ett hemligt slumpat frö, tar ca 5 s). Bästa av 60 per nivå
  (flest speglar på vägen och flest som står fel). Nuvarande banor (2026-12-26) är valda med ett hemligt frö.
  Första försöket sparas och räknas. Övning med nya banor som skapas i telefonen (under 0,3 s, aldrig veckans)
  går före och efter, inte mitt i.
- Sparas i telefonen med prefixet `friends:` (`laserstralen:<lördagens datum>`) efter varje tryck.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(tiondelar, text)` när femte
  banan är klar (lägre är bättre).
- Kvartalets tema (`?kvartal=1–4`). Strålen och tända mål följer `--accent` (rosa i Q2), speglarna är silvriga.
- `?bara-logik=1` laddar bara logiken (`window.Laserstralen`). Testerna ligger i projektmappen
  `vanner/vecka/laserstralen/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.
