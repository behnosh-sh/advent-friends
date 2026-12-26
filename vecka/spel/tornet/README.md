# The Tower / Tornet (vännernas veckokalender 2027, Q3 vecka 8)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Tornet från sidan på en stående canvas (värld 360 × 480). En kloss glider fram och tillbaka ovanför tornet;
  tryck var som helst på planen (eller mellanslag / pil ner) så släpps den där den är.
- Det som sticker ut utanför klossen under kapas och faller ner. Nästa kloss är lika bred som det som blev kvar.
  Missar klossen tornet helt är försöket slut.
- Perfekt: inom 4 enheter kapas inget och klossen rättas till (Perfect!, kort vibration). Tre perfekta i rad gör
  klossen 12 enheter bredare, högst startbredden 200.
- Farten ökar med höjden: 150 enheter/s på första våningen, +5 per våning, högst 330. Klossarna kommer växelvis
  från vänster och höger, och veckans frö flyttar startläget en bit in på vägen (samma för alla).
- Kameran följer toppen. När försöket är slut zoomar den ut och visar hela tornet.
- 3 försök, högsta tornet räknas. Vid lika vinner bredast översta kloss: värde = våningar·1000 + bredd (0–999).
- Medaljer (gissade): guld ≥ 40, silver ≥ 25, brons ≥ 12 våningar. En dator som trycker med en mänsklig
  tidsmiss (normalfördelad, σ 35 ms) fick median 35 våningar, σ 50 ms gav 25. Ändras i `GULD`, `SILVER`, `BRONS`.
- Veckans klossar: frö `tornet-<lördagens datum>` (veckan lördag–fredag, telefonens datum), samma i alla tre försöken.
  Practice ger nya startlägen och går att spela före och efter. Byter man till övning mitt i ett försök räknas det som slut.
- Sparas i telefonen med prefixet `friends:` (`tornet:<lördagens datum>`) efter varje kloss. Laddas sidan om
  mitt i ett försök räknas det som slut med de våningar som hann byggas.
- Paus: lämnar man sidan står klossen still (pausrutan), och efter Fortsätt väntar den på ett tryck innan den glider igen.
  Det trycket släpper inte klossen.
- Fungerar i Mästarprovet (`?prov=1`): övning, och varje försök rapporteras med `Advent.Prov.runda`.
- Kvartalets tema som i Curling (`?kvartal=1–4`). Klossarnas färger utgår från kvartalets `--accent`.
- Logiken ligger i `tornet.js` (`window.Tornet`, eller `require` i node), fasta steg på 1/120 s.
