# Bridges / Broarna (vännernas veckokalender 2027, Q4 vecka 1, lördag 2 oktober)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Öar med tal 1–8. Bygg raka broar (vågrätt eller lodrätt) till närmaste ö, högst två mellan samma par.
  Broar får inte korsa varandra. Varje ö ska ha lika många broar som sitt tal, och alla öar ska hänga ihop.
- Tre banor i rad som blir svårare: 7×7 (11 öar), 9×9 (17), 10×10 (22). Sammanlagd tid vinner.
- Dra från en ö mot en annan, eller tryck på vattnet mellan dem: 0 → 1 → 2 → 0 broar. En bro som skulle korsa
  en annan byggs inte, bron i vägen blinkar rött. Mitt i en korsning väljs bron som redan finns.
  Ön blir i accentfärgen när den har rätt antal, röd med för många. Talet står kvar (ingen nedräkning).
  Undo (även Ctrl/Cmd+Z) och Clear all (frågar först).
- Klockan startar med Start (och Next board), står still mellan banorna och pausas när man lämnar sidan
  (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the solution" i övningen (saknade broar streckade).
- Medaljer (gissade): guld ≤ 5:00, silver ≤ 9:00, brons ≤ 15:00 sammanlagt. Ändras i `GULD`, `SILVER`, `BRONS`.
- Banorna (`broarna.js`): öar växer ut från en första ö med en bro i taget, sedan några extra broar för slingor.
  Öarna ska nå alla fyra kanterna och aldrig ligga kant i kant. `los()` löser med mänsklig logik och mäter svårigheten:
  1 räkna (talet och grannarna, korsningar), 2 hänga ihop (ingen sluten grupp, enda vägen ut),
  3 pröva ett steg (ett antal broar som leder till motsägelse med nivå 1–2). Bana 1 kräver bara nivå 1,
  bana 2 nivå 2 (minst 2 steg), bana 3 nivå 3. Löses banan med logik har den exakt en lösning
  (kontrolleras också med `antalLosningar`), och man behöver aldrig gissa.
- Veckans banor står i `broarna.js` (`VECKANS`), samma för alla. Välj nya med
  `node vecka/spel/broarna/valj-banor.js [frö]` (tar ca 20 s). Nuvarande banor (2026-12-26) är valda med ett hemligt frö.
  Första försöket sparas och räknas. Övning med nya banor som skapas i telefonen (oftast under 0,1 s, aldrig veckans)
  går före och efter, inte mitt i.
- Sparas i telefonen med prefixet `friends:` (`broarna:<lördagens datum>`) efter varje bro.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(tiondelar, text)` när tredje
  banan är klar (lägre är bättre).
- Kvartalets tema (`?kvartal=1–4`). Öar och broar är sandfärgade, klara öar följer `--accent`.
- `?bara-logik=1` laddar bara logiken (`window.Broarna`). Testerna ligger i projektmappen
  `vanner/vecka/broarna/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.
