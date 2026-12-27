# Real or Fake? / Riktigt eller påhittat? (vännernas veckokalender 2027, Q2, lördag 26 juni)

Eget ordspel. Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/real-or-fake-plan.md`.

- Tio ovanliga engelska ord, ett i taget, med ordklass och en kort förklaring. Spelaren svarar Real eller Fake.
  Ett svar per ord, sedan rätt/fel och en mening: ursprunget för riktiga ord, hur det påhittade är gjort.
- 3–7 riktiga ord per runda (antalet slumpas), så det går inte att räkna sig fram.
- Klockan går bara medan ett ord väntar på svar. Den står still medan facit visas.
- Flest rätt vinner, sedan lägst tid. Jämförbart värde `RealFake.varde`: (10 − rätt)·100000 + tiondelar.
- Medaljer (gissade): guld 9–10 rätt, silver 8, brons 7 (ren gissning ger i snitt 5). Ändras i `GULD`, `SILVER`, `BRONS`.
- Efter rundan visas alla tio orden, de riktiga med betydelse och ursprung.
- Ingen anpassning efter att Behnosh inte har engelska som modersmål (hennes val: finurligt är roligare).
- Startskärm med reglerna och Start. Reglerna är öppna tills man tryckt Start en gång (`friends:realfake:regler-sedda`).
- Klockan pausas när man lämnar sidan (`Advent.pausKlocka`).
- Övning: tio slumpade ord ur `ord.js` (51 st), före och efter veckans omgång, inte mitt i. `?runda=N` (1–9) ger en fast
  övningsrunda, för test.
- Sparas i telefonen med prefixet `friends:` (`realfake:<lördagens datum>`) efter varje svar. Omladdning fortsätter där
  man var, också mitt i ett facit. Ett svar kan inte ändras.
- Fungerar i Mästarprovet (`?prov=1` i en ram) och med kvartalets tema (`?kvartal=1–4`).
- Testerna ligger i projektmappen `vanner/vecka/real-or-fake/tester/` (`node e2e.js` från repots rot).

## Orden

De riktiga orden är kontrollerade mot Collins Scrabble Words (med definitioner) och Webster 1913; fyra som saknas där
(octothorpe, cattywampus, gongoozler, grumbletonian) finns i Merriam-Webster/OED. Inget påhittat ord (inte heller med
-s, -ed, -ing) finns i Collins Scrabble Words, dwyl/english-words eller npm-paketen an-array-of-english-words och
word-list. En separat genomläsning kollade förklaringar, ursprung och att stilen inte avslöjar svaret.

    node vecka/spel/real-or-fake/valj-ord.js bank.js [ordlista ...]

`valj-ord.js` läser hela ordbanken (utanför repot), kontrollerar den, skriver övningsorden i `ord.js` och väljer veckans
tio med en hemlig slump bland 34 kandidater (17 riktiga, 17 påhittade). Banken raderades efteråt, så inte heller Claude
vet vilka tio det blev. Vill man ändra övningsord görs det direkt i `ord.js`.

## Hemligt

Veckans ord står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen. Veckans omgång nås
bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsord på
skärmdumpar. `RealFake.veckans()` i node ger tillbaka orden om de behöver kontrolleras, men skriv inte ut dem.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
