# Sink the Fleet / Sänka skepp (vännernas veckokalender 2027, Q1 vecka 5, lördag 30 januari)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Ett hav på 10 × 10 rutor (A–J, 1–10) med fem skepp: 5, 4, 3, 3 och 2 rutor, vågräta eller lodräta.
  Skeppen rör aldrig varandra, inte ens snett.
- Tryck på en ruta för att skjuta: vit prick = miss, eld = träff. När ett skepp är sänkt syns hela skrovet,
  det stryks i flottan under havet och rutorna runt det gråas (säkert vatten). Grå rutor och redan skjutna rutor
  räknas inte som skott.
- Färst skott vinner, lika är lika (ingen klocka). Medaljer: guld högst 40, silver 48, brons 58. Ändras i `GULD`, `SILVER`, `BRONS`.
  Datorspelare på 300 hav: på måfå median 88, "van människa" (schackrutigt, sedan runt träffen) median 46
  (25 % ≤ 40, 90 % ≤ 53), en som räknar alla möjliga lägen median 38.
- Logiken ligger i `sanka-skepp.js` (`window.SankaSkepp`) utan ritning, så att den kan testas i node.
  Läget räknas alltid fram ur fröet och listan med skott.
- Veckans hav kommer från `VECKANS_FRO`, samma för alla. Syns först när man trycker Start. Practice ger ett nytt
  slumpat hav. Övning går före och efter veckans runda, inte mitt i. Behnosh tävlar själv, så skärmdumpar visar bara övningshav.
- Sparas i telefonen med prefixet `friends:` (`sanka-skepp:<lördagens datum>`) efter varje skott. Övning sparas inte.
- Kvartalets tema som i Crowns (`?kvartal=1–4`). Havet har egna färger, allt runt om följer `--himmel`/`--accent`.
- Testerna ligger i projektmappen `vanner/vecka/sanka-skepp/tester/` (kör från repots rot):
  `robot.js` (datorspelare, för medaljerna) och `e2e.js` (övningsrunda med riktiga tryck, sparad veckorunda,
  dator, fyra teman, minsta telefonen, skärmdumpar).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.
