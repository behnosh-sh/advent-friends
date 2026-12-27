# Memory (vännernas veckokalender 2027, Q3, lördag 25 september)

Samma spel som lucka 17 i vännernas decemberkalender (`spel/memory/`, rörs inte), med en ny bana och motiven från familjens
spelsamling (adventskalender, `spelsamling/spel/memory/`) i stället för jul. Fristående provsida, inte länkad från
decemberkalendern. Ingen resultattavla och inget script än. Plan: projektmappen `vanner/vecka/memory-plan.md`.

- 4 × 5 kort: 9 par och 2 figurer. Vänder man en figur byter fyra dolda kort plats med synlig flytt (räknas som drag).
  Vart tredje drag ett avbrott som turas om: tryck på alla X, hur många X?, plustal. Fel = +1 drag.
- Färst drag inklusive straff vinner, vid lika kortast tid (`drag * 100000 + tiondelar`, samma värde som i december).
  Medaljer som i december: guld ≤18, silver ≤23, brons ≤30 drag. Give up = sist.
- Motiv (`memory.js`, `TEMAN`): Animals (the Magpie, "Feeding time at the zoo!"), Bakery (the Mouse, "Rush hour at the bakery!"),
  Space (the Black Hole, "Call from the space station!"), med spelsamlingens kortbaksidor. Motivet byter bara bilderna.
- Veckans omgång: alltid Animals och alltid avbrott (Behnosh). I övningen väljer man motiv och avbrott på/av själv
  (`friends:memory:motiv`, `friends:memory:avbrott`); avbrotten ändras från nästa övningsbana om man redan har börjat.
- Startskärm med reglerna och Start. Klockan startar med Start och står still när man lämnar sidan (`Advent.pausKlocka`).
  Reglerna är öppna tills man tryckt Start en gång (`friends:memory:regler-sedda`).
- Practice: ny slumpad bana, före och efter veckans omgång, inte mitt i. Show the answer i övningen, Give up i veckans.
- Sparas i telefonen med prefixet `friends:` (`memory:<lördagens datum>`) efter varje drag. Omladdning fortsätter där man var,
  ett olöst avbrott visas igen.
- Mästarprovet (`?prov=1`): övning med avbrott, `Advent.Prov.runda(värde, text)`, ge upp = 999 drag.
- Kvartalets tema, Q3 Skymning som standard, `?kvartal=1–4` för test.
- Tester: projektmappen `vanner/vecka/memory/tester/` (`node e2e.js` från repots rot).

## Hemligt

Veckans bana är ett frö som står förvrängt i `VECKANS` i `memory.js` (`Hemlig.las`). Det slumpades 2026-12-27 med
`node vecka/spel/memory/valj-bana.js`, som aldrig skriver ut fröet eller korten. Fröet bestämmer var korten ligger,
figurens byten och avbrotten. Övningsbanor slumpas om om de skulle ligga som veckans. Veckans omgång nås bara med `?vecka=1`.
Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsbanor på skärmdumpar.
