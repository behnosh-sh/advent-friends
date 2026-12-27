# Wordle (vännernas veckokalender 2027, Q1, lördag 27 mars)

Samma spel som lucka 21 i vännernas decemberkalender (`spel/wordle/`, rörs inte), med ett nytt ord. Fristående provsida,
inte länkad från decemberkalendern. Ingen resultattavla och inget script än. Plan: projektmappen `vanner/vecka/wordle-plan.md`.

- Ett engelskt ord med fem bokstäver, sex försök. Gissningarna måste finnas i decemberns ordlista (`spel/wordle/ord.js`, ENABLE).
- Färst gissningar vinner, vid lika snabbast (`Wordle.varde`, samma värde som i december). Missat ord = 7, gett upp sist.
  Medaljer som i december: guld 1–3, silver 4, brons 5. Ingen Hint.
- Startskärm med reglerna och Start. Klockan startar med Start och står still när man lämnar sidan (`Advent.pausKlocka`).
  Reglerna är öppna tills man tryckt Start en gång (`friends:wordle:regler-sedda`).
- Practice: decemberns 19 övningsord, före och efter veckans omgång, inte mitt i. Show the answer i övningen, Give up i veckans.
- Sparas i telefonen med prefixet `friends:` (`wordle:<lördagens datum>`) efter varje gissning.
- Mästarprovet (`?prov=1`): övning, `Advent.Prov.runda(värde, text)`, ge upp = sämre än missat ord.
- Kvartalets tema, Q1 Norrsken som standard, `?kvartal=1–4` för test.
- Tester: projektmappen `vanner/vecka/wordle/tester/` (`node e2e.js` från repots rot).

## Hemligt

Veckans ord står förvrängt i `VECKANS` i `wordle.js` (`Hemlig.las`). Det valdes 2026-12-27 med `valj-ord.js` (hemlig slump)
ur en lista på 15 riktiga, lite finurliga grundord som låg utanför repot och raderades efteråt. Ingen, inte heller Claude,
vet vilket det blev. Ordet var inte med i december (`december.js` kontrollerar det). Veckans omgång nås bara med `?vecka=1`.
Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsord på skärmdumpar.
