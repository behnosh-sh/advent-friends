# Picture Cross / Bildkrysset (vännernas veckokalender 2027, Q1 vecka 10, lördag 6 mars)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Nonogram: siffrorna vid varje rad och kolumn säger hur långa de fyllda följderna är, i ordning. När alla
  rader och kolumner stämmer visas bilden i färg, med originalet från Wikimedia Commons och upphovsperson.
- Två bilder i rad: 10×10 och 15×15. Sammanlagd tid vinner. Klockan står still mellan bilderna och pausas när
  man lämnar sidan (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the picture" i övningsläget.
- Tryck fyller (eller kryssar, med knappen Cross out eller tangenten X). Dra längs en rad eller kolumn för att
  fylla eller kryssa flera; draget låses till den riktning man först rör sig. Börjar draget på en ruta som redan
  har verktygets läge suddas rutorna i stället. Undo/Redo (även Ctrl/Cmd+Z, Shift för Redo) och Clear all.
- Ingen rättning mot bilden under spelet. Varje siffra blir blek när dess följd är fylld och avgränsad av kanten
  eller kryss, räknat från radens början eller slut. Kan raden inte längre stämma med sina siffror (för många
  fyllda, för lång följd, kryss i vägen) blir siffrorna röda (`Bildkrysset.linjeLage`). Siffrorna har en svag rand
  per rad/kolumn. Bilden räknas som löst när alla siffror stämmer (`Bildkrysset.stammer`).
- "First time? Try a tiny one": en 5×5-bild (ett hjärta) utan klocka.
- Medaljer (gissade): guld ≤ 6:00, silver ≤ 10:00, brons ≤ 15:00 sammanlagt. Ändras i `GULD`, `SILVER`, `BRONS`.
- Bilderna står i `bilder.js`: veckans två (samma för alla), övningsbilder och förklaringsbilden.
  De är gjorda av emojier från Twemoji (CC BY 4.0) och siluetter från Wikimedia Commons: ett skript har krympt
  formen till rutnätet och gjort den svartvit. Originalen ligger i `original/` med neutrala namn (`bild-xxxxxx.png`), så att filnamnen inte avslöjar veckans bilder och visas när bilden är löst,
  med länk, upphovsperson och licens. Behnosh tävlar själv och har inte sett veckans bilder, så titta inte i
  `bilder.js` eller `original/` för hennes räkning.
- `node vecka/spel/bildkrysset/kontrollera.js` kontrollerar alla bilder: rätt form, och att de löses med bara
  radlogik (`Bildkrysset.los`). Då har bilden exakt en lösning och man behöver aldrig gissa.
- Sparas i telefonen med prefixet `friends:` (`bildkrysset:<lördagens datum>`) efter varje drag.
- Kvartalets tema som i Crowns (`?kvartal=1–4`). Rutorna är vita och mörka, allt annat följer `--himmel`/`--accent`.
- Logiken ligger i `bildkrysset.js` (`window.Bildkrysset`, eller `require` i node).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
