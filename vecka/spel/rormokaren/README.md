# The Plumber / Rörmokaren (vännernas veckokalender 2027, Q1 vecka 12, lördag 20 mars)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Ett rutnät med rörbitar (raka, böjar, T-rör, kors och tomma rutor). Kranen sitter på vänster kant, avloppet på höger.
  Tryck på en bit så vrids den ett kvarts varv medurs. Rören som hänger ihop med kranen fylls med vatten.
- En bana är klar när vattnet når avloppet. Det gör inget om andra rör läcker eller blir över.
- Tre banor i rad: 5×5, 6×6 och 7×7. Två låsta bitar (med nitar i hörnen) på 6×6 och 7×7, de står redan rätt.
- Snabbast sammanlagd tid vinner (tiondelar). Antal tryck visas men räknas inte. Klockan startar med Start (och Next board),
  står still mellan banorna och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Veckans banor byggs av fröet `'rormokaren-' + lördagens datum` (`Advent.skapaSlump`), samma för alla under veckan.
  Practice ger nya slumpade banor. Övning går före och efter veckans omgång, inte mitt i.
- Banbygget (`rormokaren.js`): en slingrande väg utan korsningar dras från kranen till avloppet (längd 9–14, 12–20, 15–26 rutor),
  vägens bitar blir de som behövs (ibland ett T-rör med ett läckande ben), resten fylls med lockbitar. Allt vrids slumpvis,
  och banan får aldrig vara klar från början. Lösningen sparas i banan och används av "Show the solution" och "I give up".
- Sparas i telefonen med prefixet `friends:` (`rormokaren:<lördagens datum>`) efter varje tryck: fröet, vridningarna, tider och tryck.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, och `Advent.Prov.runda(tiondelar, text)` rapporteras
  när tredje banan är klar (lägre är bättre).
- Kvartalets tema (`?kvartal=1–4`). Rören är av metall och vattnet blått i alla kvartal, allt annat följer `--himmel`/`--accent`.
- `?bara-logik=1` laddar bara logiken (`window.Rormokaren`). Testerna ligger i projektmappen
  `vanner/vecka/rormokaren/tester/` (`node e2e.js` från repots rot).
