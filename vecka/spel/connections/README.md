# Connections (vännernas veckokalender 2027, Q4, lördag 20 november)

Samma spel som lucka 3 i vännernas decemberkalender (`spel/connections/`, rörs inte), med ett helt nytt rutnät.
Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/connections-plan.md`.

- 16 engelska ord, fyra hemliga grupper om fyra, gul (lätt) → grön → blå → lila (ordlek). Markera fyra och tryck
  Submit. "One away!" när tre av fyra hör ihop. Fyra missar och spelet är slut. Shuffle och Deselect all som i december.
- Färre misstag vinner, sedan lägst tid. Jämförbart värde `Connections.varde`: misstag·10000 + sekunder
  (fyra missar = 4). Medaljer som i december: guld 0 misstag, silver 1, brons 2–3, bara om alla grupper är lösta.
- Ingen anpassning för att Behnosh inte har engelska som modersmål (hennes val 2026-12-27): vanlig finurlig nivå.
- Startskärm med reglerna och Start, som de andra veckospelen. Inga ord syns och klockan står still tills man trycker
  Start. Reglerna är öppna tills man tryckt Start en gång (`friends:connections:regler-sedda`).
- Klockan pausas när man lämnar sidan (`Advent.pausKlocka`).
- Övning: decemberns 30 rutnät (testsetet och poolen, vännerna har kunnat spela dem sedan 3 december), före och
  efter veckans rutnät, inte mitt i. "Show the answer" bara i övningen. `?rutnat=N` (1–30) öppnar övningsrutnät N.
- Sparas i telefonen med prefixet `friends:` (`connections:<lördagens datum>`) efter varje gissning. Omladdning
  fortsätter där man var.
- Fungerar i Mästarprovet (`?prov=1` i en ram, `Advent.Prov.runda` med samma värde) och med kvartalets tema (`?kvartal=1–4`).
- Testerna ligger i projektmappen `vanner/vecka/connections/tester/` (`node e2e.js` från repots rot).

## Hemligt

Veckans rutnät är nytt och står förvrängt i `VECKANS` i `connections.js` (`Hemlig.las`). Det valdes med
`valj-rutnat.js` (hemlig slump) bland 8 nya rutnät, var och en med en grupp med hösttema. Skriptet godkänner bara
rutnät med 16 olika ord, minst en medveten fälla, exakt en lösning (räknat med varje grupps ord och fällor) och utan
kategori eller grupp från december. Utkasten låg utanför repot och raderades efteråt (2026-12-27).
Veckans rutnät nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
bara övningsrutnät på skärmdumpar. `C.veckans()` i node ger tillbaka rutnätet om det behöver kontrolleras, men skriv
inte ut det. Övningsrutnäten är också förvrängda (`OVNING`), så att Behnosh kan öva utan att ha sett facit.
