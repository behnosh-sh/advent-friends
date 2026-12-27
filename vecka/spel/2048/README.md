# 2048 utan tidsgräns (vännernas veckokalender 2027, Q3, lördag 18 september)

Spelsamlingens nya 2048 (familjens repo `adventskalender`, `spelsamling/spel/2048`) som veckospel, på engelska och utan
klocka. Ersätter Picture Cross den veckan (Picture Cross ligger kvar lör 6 mars). Plan: projektmappen `vanner/vecka/2048-plan.md`.

- 4 × 4, svep eller piltangenter (även WASD). Samma regler, brickfärger, animationer och överraskningar som i spelsamlingen
  (stort tal och konfetti första gången man når 1024, 2048, 4096 …). Ingen tidsgräns och inget ångra, inte heller i övningen (Behnosh).
- Ett räknat parti per vecka, sparat i telefonen efter varje drag (`friends:2048:<lördagens datum>`). Man kan stänga sidan och
  fortsätta när som helst. Partiet går inte att börja om.
- Slut när inget drag går ('full'), eller när man trycker "I’m done, submit my score" och bekräftar ('klar'). Båda räknas fullt ut.
- Högst poäng vinner (`hogre: true` i `vecka/veckor.js`), vid lika högsta brickan: värde = poäng · 100 + brickans exponent.
- Medaljer (gissade) efter högsta brickan: guld 2048, silver 1024, brons 512 (`GULD`, `SILVER`, `BRONS` i `2048.js`).
- Startskärm med reglerna (hopfällda) och Start. Brädet syns först efter Start.
- Practice när som helst, före, efter och mitt i veckans parti (ingen klocka), som i Curling. Övningspartiet sparas för sig
  (`friends:2048:ovning`) och rör aldrig veckans. "New practice game" i övningen, "Back to this week’s game" tillbaka.
- Veckoresultatet skickas med `Advent.Vecka.koppla` när partiet är slut, och veckans tavla visas under slutrutan.
- Kvartalets tema, `?kvartal=1–4` för test. Brädets färg följer `--himmel`, brickorna har spelsamlingens färger.
- Logiken ligger i `2048.js` (`window.Spel2048`, eller `require` i node).
- Ingen Mästarprov-läge (`?prov=1`): decemberns 2048 används där.

## Hemligt

Veckans frö står förvrängt i `2048.js` (mellan VECKANS-START och VECKANS-SLUT, `Hemlig.las`). Det slumpades 2026-12-27 med
`node vecka/spel/2048/valj-fro.js`, som aldrig skriver ut fröet. Fröet bestämmer vilka nya brickor som kommer och var,
så samma drag ger samma bräde för alla. Övningspartier får alltid ett annat frö. Veckans parti nås bara med `?vecka=1`
eller `?vecka=<lördag>` (startsidans länk). Behnosh tävlar själv: skicka henne aldrig en sådan länk och visa bara
övningspartier på skärmdumpar.
