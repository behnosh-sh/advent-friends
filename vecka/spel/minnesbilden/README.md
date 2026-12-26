# Snapshot / Minnesbilden (vännernas veckokalender 2027, Q4 lördag 30 okt)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- En hylla med tre hyllplan och fyra platser var (12 platser, i snitt 18 saker) syns i 10 sekunder med en nedräkning.
  Sedan försvinner den och 8 frågor kommer, en i taget, med fyra svar. Ett svar per fråga, rätt/fel syns direkt.
- Varje omgång har samma mix av frågor i slumpad ordning: två "How many X?", klockans tid, färgen på hjärtat/boken,
  "Which of these was NOT in the picture?", "What was on the top shelf, far left?", "What was just to the right of X?"
  och "How many animals / pieces of fruit in all?".
- Varje bild har en klocka, ett hjärta eller en bok i en tydlig färg, två årstidssaker för kvartalet (Q4: pumpa, lönnlöv,
  svamp, kastanj, paraply), 2–4 djur och tre platser med 2–4 av samma sak.
- Flest rätt vinner, vid lika kortast tid. Klockan går bara medan en fråga visas, inte under de 10 sekunderna och
  inte under rätt/fel-visningen. Den pausas när man lämnar sidan (`Advent.pausKlocka`), även nedräkningen.
- Medaljer (gissade): guld 8 rätt, silver 7, brons 6. Ändras i `GULD`, `SILVER`, `BRONS`.
- Efteråt syns hyllan igen med frågans nummer (grönt/rött) på de platser frågorna gällde, och en lista med svaren.
- Bilderna är Twemoji (CC-BY 4.0) som filer i `emoji/`, så att alla telefoner ser samma bild. Källan står på sidan
  och i `emoji/LICENS.txt`. Inga systememojis används.
- Scen och frågor räknas fram ur ett frö i `minnesbilden.js` (`window.Minnesbilden`, eller `require` i node).
- `node vecka/spel/minnesbilden/kontrollera.js` bygger 8 000 omgångar (och veckans, utan att skriva ut den) och kollar att
  varje fråga har fyra olika svar, att det rätta stämmer med bilden och att alla bildfiler finns.
- Veckans omgång: samma för alla, `{ fro, kvartal }` förvrängt i `VECKANS` (`Hemlig`, `js/hemlig.js`). Ny veckoomgång:
  `node -e` med `Hemlig.gom({ fro: <slumptal>, kvartal: 4 })`, klistra in, kör kontrollen. Skriv aldrig ut scenen.
- Practice ger en ny slumpad hylla (kvartalet från temat) och går före och efter veckans omgång, inte mitt i.
- Sparas i telefonen med prefixet `friends:` (`minnesbilden:<lördagens datum>`) efter varje svar. Laddas sidan om medan
  hyllan syns visas den inte igen, frågorna börjar direkt. Laddas den om mitt i frågorna fortsätter man på samma fråga.
- Kvartalets tema (`?kvartal=1–4`). Hyllan har egna träfärger, allt runt om följer `--himmel`/`--accent`.
- Hemligt: provsidan öppnar övningen, veckans omgång bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en
  länk med `?vecka=1`, och visa bara övningsinnehåll på skärmdumpar.
