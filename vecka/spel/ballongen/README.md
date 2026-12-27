# Balloon Pop / Ballongen (vännernas veckokalender 2027, Q2 vecka 3, lördag 17 april)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Tio ballonger, en i taget. Pump = 1 poäng till, Tie it off sparar poängen. Smäller ballongen försvinner
  just den ballongens poäng. Flest poäng vinner, vid lika vinner den som fått färst att smälla.
- Tre färger med kända intervall (står i reglerna och under ballongen): gul smäller vid pumpning 2–10, röd 5–20,
  blå 10–30, lika chans för varje pumpning. 3 gula, 4 röda och 3 blå i blandad ordning. Ändras i `ballongen.js`.
- Ballongen växer från liten till full storlek vid färgens högsta möjliga smäll.
- Medaljer efter andel av veckans bästa möjliga (knyta varje ballong strax före smällen): guld 60 %, silver 45 %,
  brons 30 %. Den som alltid knyter vid 5/10/15 (gul/röd/blå) får i median 56 % (5 000 slumpade veckor),
  så guld kräver lite tur eller mod. Ändras i `GULD`, `SILVER`, `BRONS`.
- Veckans ballonger: samma för alla, frö `ballongen-<lördagens datum>` (veckan lördag–fredag, telefonens datum).
  Första rundan sparas och räknas; övning med nya ballonger går att spela före och efter.
- Sparas i telefonen med prefixet `friends:` (`ballongen:<lördagens datum>`) efter varje pumpning, så att en
  omladdning inte ångrar en smäll.
- Fungerar i Mästarprovet (`?prov=1`): övningsballonger, och poängen rapporteras med `Advent.Prov.runda`.
- Kvartalets tema som i Crowns (`?kvartal=1–4`). Ballongernas färger är egna, allt annat följer `--himmel`/`--accent`.
- Tangenter: mellanslag eller pil upp pumpar, Enter knyter.
- Logiken ligger i `ballongen.js` (`window.Ballongen`, eller `require` i node).
