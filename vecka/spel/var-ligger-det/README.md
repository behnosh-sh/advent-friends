# Where Is It? / Var ligger det? (vännernas veckokalender 2027, Q3 vecka 1, lördag 3 juli)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Fem kända sevärdheter (natur och byggnader), en i taget, som ett foto. Medan man letar syns bara fotot och sortens
  plats ("A natural wonder", "A famous landmark"), varken namn eller land. Man vrider jordgloben och trycker där man
  tror att platsen ligger, kan flytta nålen genom att trycka igen, och låser den med "Place the pin". Sedan vrids
  globen så att båda syns, med den rätta platsen, kortaste vägen (storcirkeln, streckad), namn, land, km och
  fotots källa, och början av Wikipedia-artikeln (tre meningar, utan parenteser) med en länk till resten.
  Efter "Next place" scrollar sidan upp till nästa foto.
- Fotona: huvudbilden i sevärdhetens engelska Wikipedia-artikel (`wiki` i platser.js). Telefonen hämtar alla fem med
  ett enda anrop till Wikipedias API (pageimages 960 px och extracts) när omgången laddas. Inga bilder ligger i repot, så veckans
  sevärdheter förblir hemliga. Källan (länk till filen på Wikimedia Commons, med fotograf och licens) syns först i facit,
  eftersom filnamnet kan avslöja platsen. Tryck på fotot för att se hela. Går fotot inte att hämta visas namnet direkt,
  utan avdrag, och en ikon. (Molnmiljön får ofta "för många anrop" från Wikimedia, telefonerna påverkas inte.)
- Jordgloben: canvas med d3-geo (ortografisk projektion, `vendor/`, ISC-licens). Land, landsgränser och ett svagt
  gradnät, inga namn. Ett finger vrider, två fingrar, hjulet eller +/− zoomar (1–20 gånger). Ett kort tryck utan att
  dra sätter nålen, utanför globen händer inget.
- Ledtrådar, var för sig eller båda: "Hint: the name +300 km" visar namnet (`NAMN_STRAFF`). "Hint: the area +500 km"
  ritar en cirkel med 2 500 km radie (ungefär en världsdel) och vrider globen dit (`STRAFF`). Platsen ligger någonstans
  inuti, 25–60 % av radien från mitten åt ett slumpat håll. Slumpen kommer från platsens namn och läge
  (`ledtradsCirkel` i platser.js), så cirkeln är likadan för alla. Den handlar bara om läget, inte om landet.
- Lägst summa km för alla fem vinner, sedan lägst tid. Klockan går bara medan man letar (inte medan facit visas),
  startar med Start och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Medaljer (gissade): guld ≤ 1 500 km, silver ≤ 4 000 km, brons ≤ 8 000 km totalt, ledtrådar inräknade.
  Ändras i `GULD`, `SILVER`, `BRONS`.
- `platser.js`: avstånd (haversine), storcirkel, ledtrådens cirkel, 64 övningssevärdheter i klartext (`OVNING`,
  Behnosh får se dem, inget i USA, Storbritannien eller Sverige där vännerna bor, lägena handskrivna och jämförda med Wikipedias koordinater 2026-12-27) och veckans fem förvrängda (`VECKANS`). Övningen tar fem slumpade, inte samma
  som förra.
- `karta.js` byggs av `bygg-karta.js` från Natural Earth 1:50m (world-atlas 2.0.2), förenklad till ca 190 kB,
  med Antarktis. Ändra inte karta.js för hand.
- Summeringen vrider globen mot mitten av de fem platserna; man vrider själv för att se resten.
- Sparas i telefonen med prefixet `friends:` (`varligger:<lördagens datum>`) efter varje nål, utan platsernas namn.
  Övning går före och efter veckans omgång, inte mitt i.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(km, text)` när den är klar.
- Kvartalets tema (`?kvartal=1–4`), med egna färger för hav, land och gränser.
- Testerna ligger i projektmappen `vanner/vecka/var-ligger-det/tester/` (`node e2e.js` från repots rot).
  `window.VarLiggerGlob` (skärmpunkt för en plats, globens läge, övningens plats) finns för testerna.
  `--riktiga-bilder` hämtar de riktiga fotona i stället för påhittade.
- Hemligt: veckans platser står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar
  övningen. Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med
  `?vecka=1`, och visa bara övningsinnehåll på skärmdumpar. Nya sevärdheter: lägg kandidater som JSON utanför repot
  och kör `node vecka/spel/var-ligger-det/valj-platser.js kandidater.json`. Skriptet väljer med en hemlig slump fem
  som inte är övningssevärdheter (lägg inga kandidater i USA, Storbritannien eller Sverige), från minst tre kontinenter och minst 1 500 km från varandra, och skriver dem
  förvrängda utan att skriva ut dem. Nuvarande (2026-12-27) valdes så bland 39 handskrivna kandidater (utan USA, Storbritannien och Sverige), så inte heller
  Claude vet vilka det är.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
