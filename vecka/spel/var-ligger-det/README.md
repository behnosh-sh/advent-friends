# Where Is It? / Var ligger det? (vännernas veckokalender 2027, Q3 vecka 1, lördag 3 juli)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Fem platser, en i taget: städer och kända platser (natur och byggnader). Medan man letar visas bara namnet och
  sortens plats ("A city", "A natural wonder", "A famous landmark"), landet visas först i facit. Man trycker på
  världskartan där man tror att platsen ligger, kan flytta nålen genom att trycka igen, och låser den med
  "Place the pin". Sedan visas den rätta platsen, en streckad linje och hur många km fel det blev.
- Kartan: land och landsgränser utan namn, Millers projektion, 84° N – 57° S. Zooma med två fingrar, hjulet eller
  +/−, dra med ett finger. Ett kort tryck utan att dra sätter nålen. Kartan går ut till skärmkanterna på telefonen.
- Ledtråd: "Hint: which continent? +500 km" visar världsdelen ("A city in Asia") och lägger till 500 km (`STRAFF`)
  på den platsen. En per plats. Världsdelen färgas in i accentfärgen på kartan och resten blir svagare. Världsdelen (`del`) kommer från GeoNames kontinentkod för landet, med Ryssland öster
  om Ural som Asien, Istanbul som Europa och Franska Guyana som Sydamerika (`varldsdel` i platser.js). Annars
  följer världsdelen landet som står i facit, så Påskön är Sydamerika och Hawaii Nordamerika.
- Lägst summa km för alla fem vinner, sedan lägst tid. Klockan går bara medan man letar (inte medan facit visas),
  startar med Start och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Medaljer (gissade): guld ≤ 1 500 km, silver ≤ 4 000 km, brons ≤ 8 000 km totalt. Ändras i `GULD`, `SILVER`, `BRONS`.
- `platser.js`: projektion, avstånd (haversine), 62 övningsplatser i klartext (`OVNING`, Behnosh får se dem) och
  veckans fem förvrängda (`VECKANS`). Övningen tar fem slumpade övningsplatser, inte samma som förra omgången.
- `karta.js` byggs av `bygg-karta.js` från Natural Earth 1:50m (world-atlas 2.0.2), förenklad till ca 190 kB.
  Länder som korsar datumgränsen ritas på båda sidor. Landet är uppdelat i en bana per världsdel (ö för ö, med
  `landkoder.json` och samma regler som ledtråden). Ändra inte karta.js för hand.
- Sparas i telefonen med prefixet `friends:` (`varligger:<lördagens datum>`) efter varje nål, utan platsernas namn.
  Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(km, text)` när den är klar.
- Kvartalets tema (`?kvartal=1–4`), med egna färger för hav, land och gränser.
- Testerna ligger i projektmappen `vanner/vecka/var-ligger-det/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans platser står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar
  övningen. Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med
  `?vecka=1`, och visa bara övningsinnehåll på skärmdumpar. Nya platser: lägg kandidater som JSON utanför repot och
  kör `node vecka/spel/var-ligger-det/valj-platser.js kandidater.json`. Skriptet väljer med en hemlig slump tre
  städer och två sevärdheter som inte är övningsplatser, från minst tre kontinenter och minst 1 500 km från varandra,
  och skriver dem förvrängda utan att skriva ut dem. Nuvarande platser (2026-12-26) valdes så bland 157 kandidater
  (storstäder och huvudstäder från GeoNames och 44 handskrivna sevärdheter), så inte heller Claude vet vilka det är.
