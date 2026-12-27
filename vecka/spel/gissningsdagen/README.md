# Guessing Day / Gissningsdagen (vännernas veckokalender 2027, Q2, lördag 12 juni)

Samma spel som lucka 4 i vännernas decemberkalender (`spel/gissning/`, rörs inte), med fem nya frågor. Ersätter Fuse,
som togs bort. Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/gissningsdagen-plan.md`.

- Fem frågor där svaret är ett tal. Efter varje gissning visas rätt svar, färgskalan och "Did you know?".
- Poäng som i december (`gissning.js`): 0–100 per fråga, 100 − 50 per tiopotens fel, max 500. Högst summa vinner,
  lika summa = delad plats (ingen klocka). Medaljer guld ≥ 400, silver ≥ 330, brons ≥ 250.
- Startskärm med reglerna och Start, som de andra veckospelen. Reglerna är öppna tills man tryckt Start en gång
  (`friends:gissningsdagen:regler-sedda`).
- Övning: fem slumpade frågor ur `fragor.js`, decemberns 62 frågor (vännerna har redan sett dem), före och efter
  veckans omgång, inte mitt i. `?runda=N` (1–9) ger en fast övningsrunda, för test.
- Sparas i telefonen med prefixet `friends:` (`gissningsdagen:<lördagens datum>`) efter varje gissning. Omladdning
  fortsätter där man var, och en gissning kan inte ändras.
- Fungerar i Mästarprovet (`?prov=1` i en ram, värde 500 − summan, lägst vinner) och med kvartalets tema (`?kvartal=1–4`).
- Testerna ligger i projektmappen `vanner/vecka/gissningsdagen/tester/` (`node e2e.js` från repots rot).

## Hemligt

Veckans fem frågor är nya (inte från december) och står förvrängda i `VECKANS` i `gissning.js` (`Hemlig.las`).
De valdes med `valj-fragor.js` (2 sommarfrågor + 3 andra, hemlig slump) ur en bank på 15 källkontrollerade frågor
som låg utanför repot och raderades efteråt (2026-12-27). Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar
själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsfrågor på skärmdumpar. `G.veckans()` i node
ger tillbaka frågorna om de behöver kontrolleras, men skriv inte ut dem.
