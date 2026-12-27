# The Scale / Vågen (vännernas veckokalender 2027, Q4 vecka 11, lördag 11 december)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Alla kulor väger lika utom en. Omgång 1 och 2: den udda är tyngre. Omgång 3: den är tyngre eller lättare, och man
  ska säga vilken kula och åt vilket håll. Bästa möjliga är 2, 3 och 3 vägningar.
- Tryck på en kula: bord → vänster skål → höger skål → bord (en full skål, hälften av kulorna, hoppas över).
  Weigh går bara med lika många kulor i varje skål. Vägningarna står i en logg under kulorna.
- Mark balls: man markerar själv ✕ (inte den), och i omgång 3 också ↑ (kanske tyngre) och ↓ (kanske lättare).
  Spelet markerar aldrig något självt. Answer: peka ut kulan (och i omgång 3 Heavier/Lighter).
- Poäng: vägningar totalt, fel svar +2 (och man fortsätter). Vid lika vinner snabbast tid.
  Värde för tavlan senare: vägningar · 100000 + tiondelar (lägre är bättre).
- Medaljer (gissade): guld = bästa möjliga (8), silver högst 2 över, brons högst 5 över. Ändras i `GULD`, `SILVER`, `BRONS`.
- Vågen fuskar åt rätt håll: den bestämmer inte vilken kula som är udda förrän den måste. Vid varje vägning visar den det
  utfall som kräver flest vägningar till, vid lika det som lämnar flest möjligheter, och vid lika igen avgör omgångens frö.
  Ingen kan ha tur, och omgången går alltid att klara på bästa möjliga. `minst()` räknar färsta vägningar på antalet kulor
  av varje sort (kan vara båda / bara tyngre / bara lättare / vanlig), med minne.
- Varje runda, även övning, börjar på en startskärm med reglerna (öppna första gången, sedan ihopfällda) och Start.
  Klockan startar bara med Start (och Next round), står still mellan omgångarna och pausas när man lämnar sidan
  (`Advent.pausKlocka`).
- Ge upp via `Advent.fraga`. Då, och med "Show the solution" i övningen, spelar sidan omgången från början med bästa
  vägningar (vågen svarar som vanligt). I övningen kan man sedan se den igen eller prova samma omgång själv.
- Sparas i telefonen med prefixet `friends:` (`vagen:<lördagens datum>`) efter varje vägning och markering.
- Fungerar i Mästarprovet (`?prov=1` i en ram): en övningsrunda, `Advent.Prov.runda` när tredje omgången är klar.
- Kvartalets tema (`?kvartal=1–4`). Vågen är av mässing och kulorna av silver i alla kvartal, allt annat följer temat.
- `?bara-logik=1` laddar bara logiken (`window.Vagen`). Testerna ligger i projektmappen `vanner/vecka/vagen/tester/`
  (`node e2e.js` från repots rot).
- Hemligt: veckans antal kulor per omgång och fröna står förvrängda i koden (`Hemlig.las`, `js/hemlig.js`), valda med
  `node vecka/spel/vagen/valj-omgangar.js` (hemligt slumpfrö, skriver inte ut något). Övningen slumpar antal i telefonen
  och får aldrig veckans antal. Provsidan öppnar övningen, veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv:
  skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsinnehåll på skärmdumpar.
