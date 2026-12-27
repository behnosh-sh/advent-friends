# Cryptogram / Kryptogrammet (vännernas veckokalender 2027, Q3 vecka 11, lördag 11 september)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Ett känt engelskt citat där varje bokstav A–Z bytts mot en annan (ingen bokstav blir sig själv). Mellanrum och
  skiljetecken står kvar. Under varje ruta står den krypterade bokstaven, ovanför det man själv skrivit.
- Tryck på en bokstav i citatet och sedan på en bokstav på tangentbordet (eller skriv på datorn). Den fylls i överallt
  där samma krypterade bokstav står. Står bokstaven redan någon annanstans flyttas den hit. Använda bokstäver är gråa
  på tangentbordet. Delete (Backspace) tömmer, pilarna flyttar markeringen.
- Två bokstäver är ifyllda från start (bokstäver som står minst två gånger). Hint fyller i en rätt bokstav
  (den valda om den är tom eller fel, annars den första tomma eller felaktiga) och lägger till 30 s. Givna och
  ledtrådsbokstäver är i accentfärg och går inte att ändra.
- Fel markeras inte. När allt är ifyllt men något är fel står det "Not quite. At least one letter is wrong."
- Vem som sa det visas när citatet är löst.
- Lägst tid vinner (klockan + 30 s per ledtråd). Veckans citat syns först när man trycker Start, då startar klockan.
  Klockan pausas när man lämnar sidan (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the quote" i övningen
  (fel bokstäver röda, tomma gula).
- Medaljer (gissade): guld ≤ 3:00, silver ≤ 5:00, brons ≤ 8:00 inklusive ledtrådar. Ändras i `GULD`, `SILVER`, `BRONS`.
- Citaten står i `kryptogram.js`: tio övningscitat i klartext (`OVNING`), som Behnosh får se. Chiffret och de givna
  bokstäverna kommer från ett frö: `kryptogram-<lördagens datum>` för veckans, slumpat för övningen.
  `?citat=N` öppnar övningscitat N först.
- Sparas i telefonen med prefixet `friends:` (`kryptogram:<lördagens datum>`) efter varje bokstav.
  Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(tiondelar, text)` när den är löst.
- Kvartalets tema (`?kvartal=1–4`).
- Testerna ligger i projektmappen `vanner/vecka/kryptogram/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans citat står förvrängt i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Nytt citat: lägg kandidater som JSON utanför repot och kör
  `node vecka/spel/kryptogram/valj-citat.js kandidater.json`. Skriptet godkänner citat med 55–100 bokstäver som inte
  är övningscitat, väljer ett med en hemlig slump och skriver det förvrängt utan att skriva ut det.
  Nuvarande citat (2026-12-26) valdes så bland sju kandidater, så inte heller Claude vet vilket det är.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
