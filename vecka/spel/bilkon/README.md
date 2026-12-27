# Gridlock / Bilkön (vännernas veckokalender 2027, Q2 vecka 8)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Skjut bilar och lastbilar fram och tillbaka i sina filer så att den röda bilen kommer ut genom luckan till höger
  (till färjan, vårtema). 6×6 rutor. Fem banor i rad som blir svårare: 4, 8, 12, 17 och 22 drag som bäst.
- Ett drag = en bil flyttas, hur långt som helst. Flyttas samma bil igen direkt efter är det samma drag.
  Undo ställer tillbaka den senast flyttade bilen och räknas precis som om man flyttat den själv.
  Start over ställer tillbaka hela banan, dragen finns kvar. "Best" visar färsta möjliga drag för banan.
- Färst drag totalt vinner, vid lika snabbast tid. Klockan startar med Start (och Next board), står still mellan
  banorna och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Medaljer (gissade): guld högst 3 drag över bästa möjliga totalt, silver 10, brons 20. Ändras i `GULD`, `SILVER`, `BRONS`.
- Dra med fingret eller musen. Tangentbord: Tab till en bil, pilarna flyttar den en ruta. Ctrl/Cmd+Z ångrar.
- Veckans banor är valda i förväg och står i `bilkon.js` (`VECKANS`), samma för alla. Där finns också 30 övningsbanor
  (`OVNING`, sex per nivå); en övningsrunda tar en ur varje nivå. Övning går före och efter veckans omgång, inte mitt i.
- Välj nya banor med `node vecka/spel/bilkon/valj-banor.js [frö]` (standardfrö `bilkon-2027-05-22`, tar ett par minuter).
  Veckans och övningens nuvarande banor (2026-12-26) är valda med ett hemligt frö, eftersom Behnosh kan ha sett de förra.
  Programmet letar upp svåra uppsättningar fordon med bergsklättring, går igenom alla lägen fordonen kan nå och tar
  ett läge med precis rätt antal drag till målet för varje nivå. Varje bana kontrolleras sedan av lösaren `los()`.
  Banorna är egna, inga kopior av ett köpespel.
- Sparas i telefonen med prefixet `friends:` (`bilkon:<lördagens datum>`) efter varje drag, så att man kan fortsätta.
- Fungerar i Mästarprovet (`?prov=1`): en övningsrunda, och `Advent.Prov.runda(drag * 100000 + tiondelar, text)`
  rapporteras när femte banan är klar (lägre är bättre).
- Kvartalets tema som i Crowns (`?kvartal=1–4`). Fordonens färger är egna, allt annat följer `--himmel`/`--accent`.
- Ge upp via `Advent.fraga`. Då, och med "Show the solution" i övningen, kör bilarna den kortaste vägen ut.
- `?bara-logik=1` laddar bara logiken (`window.Bilkon`) för tester. Testerna ligger i projektmappen
  `vanner/vecka/bilkon/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
