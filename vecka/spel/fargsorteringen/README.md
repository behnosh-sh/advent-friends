# Color Sort / Färgsorteringen (vännernas veckokalender 2027, Q1, lördag 30 januari)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Glasrör med fyra lager färgat vatten, blandat, plus två tomma rör. Tryck på ett rör (det lyfts) och sedan på ett annat:
  det översta sammanhängande lagret hälls över, så mycket som får plats, men bara ovanpå samma färg eller i ett tomt rör.
  Ogiltig hällning: röret skakar och det räknas inte. Klart när varje rör är tomt eller fullt med en enda färg.
- Tre banor i rad: 4, 6 och 8 färger, var och en med två tomma rör (`NIVAER` i `fargsorteringen.js`).
- Poäng: hällningar sammanlagt, färst vinner, vid lika lägst sammanlagd tid. Undo och Restart finns, men varje hällning
  man har gjort räknas ändå (räknaren går aldrig ner). Färsta möjliga visas efter varje bana.
  Värde för tavlan senare (och Mästarprovet): hällningar · 100000 + tiondelar (lägre är bättre).
- Medaljer (gissade): guld högst 2 hällningar över färsta möjliga totalt, silver 6, brons 12. Ändras i `GULD`, `SILVER`, `BRONS`.
- Lösaren (`los`) är A* med undre gränsen "antal färglager − antal färger" (en hällning slår ihop högst två lager), så
  den ger alltid färsta möjliga hällningar. Testad mot bredden först. En bana med 8 färger löses på några hundradels sekunder.
- Banorna slumpas: inget rör får ha tre lager av samma färg i rad från början, och kortaste lösningen ska vara minst
  8, 13 respektive 18 hällningar.
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Inga rör syns före Start. Reglerna är öppna
  tills man har tryckt Start en gång (`friends:fargsorteringen:regler-sedda`), sedan fällda under rören. Klockan startar
  bara med Start (och Next board), står still mellan banorna och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Övningen: "Show the solution" häller färdigt banan härifrån med färsta hällningar (de räknas, banan märks "with help").
  Ge upp (veckans omgång): lösningen av banan spelas upp från början, och kan ses igen.
- Veckans tre banor står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), valda med
  `node vecka/spel/fargsorteringen/valj-banor.js` (hemligt frö, fem kandidater per nivå, den som kräver flest hällningar
  väljs, skriver aldrig ut banorna). Nuvarande banor (2026-12-27) är valda så, så inte heller Claude vet vilka det är.
  Övningsbanor slumpas i telefonen (aldrig veckans). Provsidan öppnar övningen, veckans omgång bara med `?vecka=1`.
  Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsbanor på skärmdumpar.
- Sparas i telefonen med prefixet `friends:` (`fargsorteringen:<lördagens datum>`) efter varje hällning. Första försöket
  räknas. Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1`): övning, och `Advent.Prov.runda(värde, text)`.
- Kvartalets tema (`?kvartal=1–4`). Glaset och vattnets åtta färger är desamma i alla kvartal.
- Tangenter på dator: 1–9 och 0 väljer rör, Escape lägger ner, Ctrl/Cmd+Z ångrar.
- Testerna ligger i projektmappen `vanner/vecka/fargsorteringen/tester/` (`node e2e.js [bildmapp]` från repots rot,
  med `python3 -m http.server 8123` igång).
