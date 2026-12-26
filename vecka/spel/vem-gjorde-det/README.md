# Who Did It? / Vem gjorde det? (vännernas veckokalender 2027, Q2 vecka 10)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Ett litet, mysigt och fånigt mysterium på ungefär 5 minuter: en kort berättelse, fem misstänkta (påhittade:
  Grandma Rose, Uncle Pete, Aunt Maggie, Lily och hunden Biscuit) med var sitt vittnesmål, och två till fyra ledtrådar.
- Regeln: alla talar sanning utom den skyldige, och ledtrådarna är alltid sanna.
- Tryck på en misstänkt för att stryka hen (bara en anteckning). Anklaga genom att trycka på ett namn under
  "Who did it?". Ett försök, med "Are you sure?"-ruta (`Advent.fraga`). Sedan visas upplösningen.
- Löst fall först, sedan snabbast tid. Klockan startar med "Open the case" och pausas när man lämnar sidan
  (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show who did it" i övningen.
- Medaljer (gissade, bara om fallet är löst): guld ≤ 2:00, silver ≤ 4:00, brons ≤ 7:00. Ändras i `GULD`, `SILVER`, `BRONS`.
- Fallen står i `fall.js`. Två övningsfall i klartext (`OVNING`). Övning går före och efter veckans fall, inte mitt i. Veckans riktiga fall står förvrängt i `VECKANS`
  så att det inte går att läsa i källkoden. Behnosh tävlar och ska inte se det. Tills det finns är `VECKANS` null
  och sidan visar övningsfallen.
- Varje misstänkt och ledtråd har ett fält `logik` (ett JS-uttryck om var alla var). `node vecka/spel/vem-gjorde-det/kontrollera.js`
  går igenom alla möjliga världar och kollar att exakt en kan vara skyldig, att den stämmer med `skyldig`, att
  vittnesmålen ensamma inte räcker, och varnar för ledtrådar som inte behövs. Skriver aldrig ut veckans svar om allt är rätt.
- Nytt riktigt fall: skriv det som JSON utanför repot, kör `kontrollera.js fall.json`, sedan
  `forvrang.js fall.json` och klistra in raden som `VECKANS` i `fall.js`.
- Sparas i telefonen med prefixet `friends:` (`vemgjordedet:<lördagens datum>`). Övningsfallen sparas inte.
- Kvartalets tema som i Crowns (`?kvartal=1–4`). Allt följer `--himmel`/`--accent`.
