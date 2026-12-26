# Curling (vännernas veckokalender 2027, Q1)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Banan uppifrån på en canvas. 8 egna (gula) stenar. Dra bakåt på isen som en slangbella: riktningen siktar
  (högst ±0,3 rad), längden ger kraften. Skruv vänster/höger väljs med knapparna i banans hörn (eller piltangenterna).
- Håll fingret på isen medan stenen glider för att sopa: lägre friktion och mindre kurva, 1,5 s per sten.
- Stenarna ligger kvar och kan knuffas. Ute: över sidlinjen, helt förbi baklinjen, eller (bara den kastade stenen,
  om den inte träffat något) inte helt förbi hoglinjen.
- Poäng när alla 8 är kastade: sten som rör ringen ger 4 (knappen), 3, 2, 1. Tre röda motståndarstenar ligger på
  banan från början; röda kvar i boet drar av poäng på samma sätt. Vid lika vinner den gula sten som ligger närmast mitten.
- Medaljer (gissade): guld ≥ 18, silver ≥ 12, brons ≥ 6. En dator som vet exakt var den ska sikta men darrar
  på handen som en människa (kraft ±5 %) fick median 16. Ändras i `GULD`, `SILVER`, `BRONS`.
- Fysiken och poängen ligger i `curling.js` (`window.Curling`) utan ritning, så den kan testas i node.
  Fasta steg på 1/120 s: samma kast ger samma resultat. Mått i meter, konstanter överst i filen.
- Veckans röda stenar: samma för alla, frö `curling-<lördagens datum>` (veckan lördag–fredag, telefonens datum).
  Första försöket sparas och räknas. Övning med slumpade röda stenar går när som helst, även mitt i (ingen klocka); veckans försök väntar där man lämnade det.
- Sparas i telefonen med prefixet `friends:` (`curling:<lördagens datum>`), efter varje kast och vid varje sopning.
  Stängs sidan mitt i ett kast körs kastet klart när man kommer tillbaka, med sopningen fram till dess.
- Kvartalets tema (vanner/vecka/tema.md) sätts av ett litet skript i sidan efter datumet, eller `?kvartal=1–4` för test,
  som i Knäck koden. Tas bort när veckornas gemensamma temafil finns. Isen, ringarna och stenarna har egna färger.
