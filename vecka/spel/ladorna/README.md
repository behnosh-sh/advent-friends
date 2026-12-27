# Box Shuffle / Lådorna (vännernas veckokalender 2027, Q4 vecka 2, lördag 9 oktober)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Knuffa alla lådor till kryssen i ett förråd. Man kan knuffa en låda i taget men aldrig dra.
  Tre rum i rad som blir svårare: 2, 3 och 4 lådor.
- Ett drag = ett steg, med eller utan knuff. Dragen är längden på vägen man gått: Undo tar bort det senaste steget
  och dess drag, och Start over ställer tillbaka rummet och sätter dragen för det till 0. Klockan går hela tiden.
  Efter varje rum visas färsta möjliga drag.
- Färst drag totalt vinner, vid lika snabbast tid. Klockan startar med Start (och Next room), står still mellan
  rummen och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Medaljer (gissade): guld högst 4 drag över bästa möjliga totalt, silver 12, brons 25. Ändras i `GULD`, `SILVER`, `BRONS`.
- Dra med fingret eller musen var som helst på rummet: en dryg halv ruta = ett steg åt det hållet. Ett tryck på en ruta
  går dit (utan att knuffa), ett tryck på en låda bredvid figuren knuffar den. Tangentbord: pilarna eller WASD, U eller
  Ctrl/Cmd+Z ångrar.
- Veckans rum är valda i förväg och står i `ladorna.js` (`VECKANS`), samma för alla. Där finns också 18 övningsrum
  (`OVNING`, sex per nivå); en övningsrunda tar ett ur varje nivå. Övning går före och efter veckans omgång, inte mitt i.
- Välj nya rum med `node vecka/spel/ladorna/valj-banor.js [frö]` (standardfrö `ladorna-2027-10-09`, tar ett par minuter).
  Veckans och övningens nuvarande rum (2026-12-26) är valda med ett hemligt frö, eftersom Behnosh kan ha sett de förra.
  Programmet slumpar rum och kryss, ställer lådorna på kryssen och går baklänges (figuren drar lådor) för att hitta
  lägen med rätt antal drag till målet. Det som ger flest lådbyten och knuffar vinner. Varje rum kontrolleras sedan av
  lösaren `los()` (bredden först, färsta steg). Rummen är egna, inga kopior ur kända samlingar.
- Sparas i telefonen med prefixet `friends:` (`ladorna:<lördagens datum>`) efter varje steg, så att man kan fortsätta.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(drag * 100000 + tiondelar, text)`
  rapporteras när tredje rummet är klart (lägre är bättre).
- Kvartalets tema (`?kvartal=1–4`). Lådorna är av trä i alla kvartal, allt annat följer `--himmel`/`--accent`.
- Ge upp via `Advent.fraga`. Då, och med "Show the solution" i övningen, går figuren den kortaste vägen från början.
  I övningen kan man sedan se lösningen igen ("Watch the solution again") eller prova samma rum själv ("Try this room yourself").
- `?bara-logik=1` laddar bara logiken (`window.Ladorna`). Testerna ligger i projektmappen
  `vanner/vecka/ladorna/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
