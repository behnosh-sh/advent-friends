# Crack the Code / Knäck koden (vännernas veckokalender 2027, vecka 4)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Regler som Mastermind (namnet används inte): fyra platser, sex färger, samma färg får förekomma flera gånger.
  Efter varje gissning visas hur många som är rätt färg på rätt plats och hur många till som är rätt färg på fel plats.
- Tre koder i rad, högst 10 gissningar per kod (miss = 11). Färst gissningar sammanlagt vinner, tid vid lika.
- Klockan startar vid första färgen i varje kod, står still mellan koderna och pausas när man lämnar sidan
  (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the answer" i övningsläget.
- Medaljer (gissade): guld ≤ 14, silver ≤ 17, brons ≤ 21 gissningar sammanlagt. En lösare som alltid gissar en kod
  som stämmer med alla svar får median 14. Ändras i `GULD`, `SILVER`, `BRONS` överst i skriptet.
- Veckans koder: samma för alla, frö `knack-koden-<lördagens datum>` (veckan lördag–fredag, telefonens datum).
  Första försöket sparas och räknas; efter det kan man öva med slumpade koder.
- Sparas i telefonen med prefixet `friends:` (`knack:<lördagens datum>`).
- `?bara-logik=1` laddar bara logiken (`window.KnackKoden`) för tester.
