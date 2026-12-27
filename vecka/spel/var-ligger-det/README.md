# Where Is It? / Var ligger det? (vännernas veckokalender 2027, Q3 vecka 1, lördag 3 juli)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Fem platser, en i taget: städer och kända platser (natur och byggnader). Medan man letar visas bara namnet och
  sortens plats ("A city", "A natural wonder", "A famous landmark"). Landet visas först i facit. Man vrider
  jordgloben och trycker där man tror att platsen ligger, kan flytta nålen genom att trycka igen, och låser den med
  "Place the pin". Sedan vrids globen så att båda syns, med den rätta platsen, kortaste vägen (storcirkeln, streckad)
  och hur många km fel det blev.
- Jordgloben: canvas med d3-geo (ortografisk projektion, `vendor/`, ISC-licens). Land, landsgränser och ett svagt
  gradnät, inga namn. Ett finger vrider, två fingrar, hjulet eller +/− zoomar (1–20 gånger). Ett kort tryck utan att
  dra sätter nålen, utanför globen händer inget.
- Ledtråd: "Hint: show the area +500 km" ritar en cirkel med 2 500 km radie (ungefär en världsdel) och vrider globen
  dit. Platsen ligger någonstans inuti, 25–60 % av radien från mitten åt ett slumpat håll. Slumpen kommer från
  platsens namn och läge (`ledtradsCirkel` i platser.js), så cirkeln är likadan för alla. En per plats, kostar 500 km
  (`STRAFF`). Ledtråden handlar bara om läget, inte om vilket land platsen tillhör.
- Lägst summa km för alla fem vinner, sedan lägst tid. Klockan går bara medan man letar (inte medan facit visas),
  startar med Start och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Medaljer (gissade): guld ≤ 1 500 km, silver ≤ 4 000 km, brons ≤ 8 000 km totalt, ledtrådar inräknade.
  Ändras i `GULD`, `SILVER`, `BRONS`.
- `platser.js`: avstånd (haversine), storcirkel, ledtrådens cirkel, 62 övningsplatser i klartext (`OVNING`, Behnosh
  får se dem) och veckans fem förvrängda (`VECKANS`). Övningen tar fem slumpade övningsplatser, inte samma som förra.
- `karta.js` byggs av `bygg-karta.js` från Natural Earth 1:50m (world-atlas 2.0.2), förenklad till ca 190 kB,
  med Antarktis. Ändra inte karta.js för hand.
- Summeringen vrider globen mot mitten av de fem platserna; man vrider själv för att se resten.
- Sparas i telefonen med prefixet `friends:` (`varligger:<lördagens datum>`) efter varje nål, utan platsernas namn.
  Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(km, text)` när den är klar.
- Kvartalets tema (`?kvartal=1–4`), med egna färger för hav, land och gränser.
- Testerna ligger i projektmappen `vanner/vecka/var-ligger-det/tester/` (`node e2e.js` från repots rot).
  `window.VarLiggerGlob` (skärmpunkt för en plats, globens läge) finns för testerna.
- Hemligt: veckans platser står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar
  övningen. Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med
  `?vecka=1`, och visa bara övningsinnehåll på skärmdumpar. Nya platser: lägg kandidater som JSON utanför repot och
  kör `node vecka/spel/var-ligger-det/valj-platser.js kandidater.json`. Skriptet väljer med en hemlig slump tre
  städer och två sevärdheter som inte är övningsplatser, från minst tre kontinenter och minst 1 500 km från varandra,
  och skriver dem förvrängda utan att skriva ut dem. Nuvarande platser (2026-12-26) valdes så bland 157 kandidater
  (storstäder och huvudstäder från GeoNames och 44 handskrivna sevärdheter), så inte heller Claude vet vilka det är.
