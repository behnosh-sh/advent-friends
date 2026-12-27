# Seven Pieces / Sju bitar (vännernas veckokalender 2027, Q4 vecka 9, lördag 27 november)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Tangram: fem trianglar (två stora, en mellan, två små), en kvadrat och ett parallellogram ska fylla en siluett
  utan att överlappa. Tre figurer i rad: lätt, medel, svår. Snabbast sammanlagd tid vinner.
- Klockan startar med Start (och Next shape), står still mellan figurerna och pausas när man lämnar sidan (`Advent.pausKlocka`).
- Hint lägger en bit som ligger fel (eller i hyllan) på sin plats och ger 30 sekunder. Bitar som ligger rätt rörs inte.
  Give up this shape lägger alla bitar på plats och figuren räknas som 10 minuter (om den inte redan tagit längre),
  sedan går man vidare. Allt detta står i `TIPS_STRAFF` och `GE_UPP`.
- Medaljer (gissade): guld högst 4:00, silver 7:00, brons 12:00 sammanlagt med straff. Ändras i `GULD`, `SILVER`, `BRONS`.
- Styrning: dra en bit med fingret eller musen. Ett kort tryck vrider den 45° (även i hyllan). Flip vänder parallellogrammet
  (de andra bitarna ser likadana ut vända). Tangentbord: R vrider senast rörda bit, F vänder parallellogrammet.
  En bit från hyllan blir full storlek och hamnar lite ovanför fingret, så att den syns. Släpps den på hyllan går den
  tillbaka dit, vriden som den låg.
- Snäppning (`snappa` i `sju-bitar.js`): när en bit släpps eller vrids flyttas den så att närmaste hörn hamnar på ett hörn
  i lösningen eller på en annan bit, om det finns ett inom 0,32 enheter. Lösningens inre hörn syns inte, men gör att
  bitar mitt i figuren hamnar exakt.
- Klar-kontrollen (`arKlar`): täta provpunkter i figuren och runt den, varje punkt i siluetten ska täckas av exakt en bit
  och ingen punkt utanför av någon. De två stora och två små trianglarna får byta plats, och andra lösningar än den
  sparade godkänns också.
- Figurerna: 18 övningsfigurer (sex per nivå, en runda tar en ur varje nivå) i `ovning.json` och i klartext i
  `sju-bitar.js`, och veckans tre förvrängda. Alla är spegelsymmetriska kandidater från `slumpa-figurer.js`
  (bitarna kant mot kant, inga hål), valda för hand och namngivna. Nivån följer ungefär omkretsen: hög omkrets betyder
  att bitarna syns i konturen. `figurer.js` kontrollerar figurerna och skriver dem i `sju-bitar.js`.
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Ingen figur syns och klockan står still tills
  man trycker Start. Reglerna är öppna tills man har tryckt Start en gång (`friends:sjubitar:regler-sedda`), sedan fällda.
  Bitarna har `touch-action: none` så att de kan dras, resten av sidan scrollar som vanligt.
- Practice syns före och efter veckans omgång, inte mitt i. I övningen finns Show the solution (figuren märks "with help").
- Sparas i telefonen med prefixet `friends:` (`sjubitar:<lördagens datum>`) efter varje drag.
- Fungerar i Mästarprovet (`?prov=1`): övning, och `Advent.Prov.runda(tiondelar, text)` (lägre är bättre).
- Kvartalets tema (`?kvartal=1–4`). Bitarnas färger blandas från `--accent`, siluetten från `--himmel`.
- Testerna ligger i projektmappen `vanner/vecka/sju-bitar/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans tre figurer står förvrängda i koden (`Hemlig.las`, `js/hemlig.js`) och skrivs med
  `node vecka/spel/sju-bitar/figurer.js <veckans.json>` från en fil utanför repot (skriptet skriver aldrig ut dem).
  Provsidan öppnar övningen, veckans omgång bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med
  `?vecka=1`, och visa bara övningsfigurer på skärmdumpar.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
