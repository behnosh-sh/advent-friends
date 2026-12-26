# Crack the Code / Knäck koden (vännernas veckokalender 2027, vecka 4)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Regler som Mastermind (namnet används inte): fyra platser, sex färger, samma färg får förekomma flera gånger.
  Efter varje gissning visas hur många som är rätt färg på rätt plats och hur många till som är rätt färg på fel plats.
- En kod (Behnosh 2026-12-26; `KODER` överst i skriptet), högst 10 gissningar (miss = 11). Färst gissningar vinner, tid vid lika.
- Klockan startar vid första färgen och pausas när man lämnar sidan
  (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the answer" i övningsläget.
- Medaljer (gissade): guld ≤ 5, silver ≤ 7, brons ≤ 9 gissningar. En lösare som alltid gissar en kod
  som stämmer med alla svar får median 5. Ändras i `GULD`, `SILVER`, `BRONS` överst i skriptet.
- Veckans kod: samma för alla, frö `knack-koden-<lördagens datum>` (veckan lördag–fredag, telefonens datum).
  Första försöket sparas och räknas. Övning med slumpade koder (aldrig veckans) går före och efter, inte mitt i.
- Sparas i telefonen med prefixet `friends:` (`knack:<lördagens datum>`).
- `?bara-logik=1` laddar bara logiken (`window.KnackKoden`) för tester.
