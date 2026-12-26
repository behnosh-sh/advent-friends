# Crowns / Kronorna (vännernas veckokalender 2027, Q2 vecka 2)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- En krona i varje rad, kolumn och färgat fält. Kronor får inte röra varandra, inte ens snett.
- Tre banor i rad som blir svårare: 6×6, 7×7, 8×8. Sammanlagd tid vinner.
- Tryck: tom → × → krona → tom. Dra över rutor: sätter × på tomma rutor (eller suddar × om draget börjar på ett ×).
  Kronor som krockar blir röda med ränder. Undo (även Ctrl/Cmd+Z) och Clear all (frågar först).
- Klockan startar med Start (och Next board), står still mellan banorna och pausas när man lämnar sidan
  (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the solution" i övningsläget.
- Medaljer (gissade): guld ≤ 4:00, silver ≤ 7:00, brons ≤ 12:00 sammanlagt. Ändras i `GULD`, `SILVER`, `BRONS`.
- Veckans banor är valda i förväg och står i `kronorna.js` (`VECKANS`), samma för alla.
  Välj nya med `node vecka/spel/kronorna/valj-banor.js [frö]` (standardfrö `kronorna-2027-04-10`, tar ca 10 s).
  Veckans nuvarande banor (2026-12-26) är valda med ett hemligt frö, eftersom de första banorna syntes på skärmdumpar.
  Första försöket sparas och räknas. Övning med nya banor som skapas i telefonen (under 0,1 s, aldrig veckans) går före och efter, inte mitt i.
- Banorna: kronorna slumpas först, fälten växer ut från dem, och så länge det finns en annan lösning flyttas en
  ruta till ett grannfält tills lösningen är unik. Sedan löser `los()` banan med mänsklig logik och mäter svårigheten:
  1 en plats kvar, 2 ett fält inom en rad/kolumn, 3 en krona skulle tömma en annan rad/kolumn/fält,
  4 k fält inom k rader/kolumner. Bana 1 kräver nivå 2, bana 2 nivå 3 (minst 2 sådana steg), bana 3 nivå 4.
  Inget fält är en enda ruta. Löses banan med logik har den exakt en lösning, och man behöver aldrig gissa.
- Sparas i telefonen med prefixet `friends:` (`kronorna:<lördagens datum>`).
- Kvartalets tema (vanner/vecka/tema.md) sätts av ett litet skript överst i sidan efter datum, eller `?kvartal=1–4`.
  Det tas bort när veckornas gemensamma temafil finns. Fältens färger är egna, allt annat följer `--himmel`/`--accent`.
- `?bara-logik=1` laddar bara logiken (`window.Kronorna`) för tester.
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.
