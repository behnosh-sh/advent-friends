# Word Search / Ordletaren (vännernas veckokalender 2027, Q1 vecka 3, lördag 16 januari)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Tio engelska ord på ett hemligt tema ligger i ett rutnät på 10×10. Orden ligger i raka linjer: vågrätt, lodrätt
  eller diagonalt, alltid läsbara från vänster till höger eller uppifrån och ner (aldrig baklänges). De kan korsa varandra.
  Övriga rutor är slumpade bokstäver, ungefär så vanliga som i engelsk text.
- Ordlistan syns inte, bara tio rader med rätt antal bokstäver (kortast först). Temat visas som "? ? ?".
- Dra över ett ord (draget följer närmaste raka riktning, åt vilket håll som helst), eller tryck på första och
  sedan sista bokstaven. Hittade ord får var sin färg i rutnätet och i listan. Fel markering kostar inget.
- Ledtrådar, 30 s var: Theme visar temat (en gång). Letter visar första bokstaven i nästa ord i listan som inte är
  hittat och ringar in rutan där det börjar (en gång per ord).
- Lägst tid vinner (klockan + 30 s per ledtråd). Veckans rutnät syns först när man trycker Start, då startar klockan.
  Klockan pausas när man lämnar sidan (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the words" i övningen
  (missade ord gula).
- Medaljer (gissade): guld ≤ 3:00, silver ≤ 5:00, brons ≤ 8:00 inklusive ledtrådar. Ändras i `GULD`, `SILVER`, `BRONS`.
- Temana står i `ordletaren.js`: åtta övningsteman i klartext (`OVNING`), som Behnosh får se, och "First time? Try a
  tiny one" (`LITEN`, 6×6 med fyra ord). Rutnätet byggs av ett frö: `ordletaren-<lördagens datum>` för veckans,
  slumpat för övningen. `?tema=N` öppnar övningstema N först.
- Kontrollen när rutnätet byggs: varje ord finns exakt en gång (i alla åtta riktningar) och inga fula ord bildas åt
  något håll (`FULA`; ett fult ord som bara är en del av ett temaord, som RAPE i GRAPE, räknas inte). Ett tema där ett
  ord står inuti ett annat godkänns inte (`ordFel`).
- Sparas i telefonen med prefixet `friends:` (`ordletaren:<lördagens datum>`) efter varje ord och ledtråd.
  Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(tiondelar, text)` när den är löst.
- Kvartalets tema (`?kvartal=1–4`).
- Testerna ligger i projektmappen `vanner/vecka/ordletaren/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans tema och ord står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar
  övningen. Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`,
  och visa bara övningsinnehåll på skärmdumpar. Nytt tema: lägg kandidater som JSON utanför repot och kör
  `node vecka/spel/ordletaren/valj-tema.js kandidater.json [lördagens datum]`. Skriptet godkänner teman med tio giltiga
  ord som inte är övningsteman och där rutnätet går att bygga, väljer ett med en hemlig slump och skriver det
  förvrängt utan att skriva ut det. Nuvarande tema (2026-12-26) valdes så bland sju kandidater, så inte heller Claude
  vet vilket det är.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
