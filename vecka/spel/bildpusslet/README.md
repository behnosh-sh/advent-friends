# Picture Swap / Bildpusslet (vännernas veckokalender 2027, Q2, lördag 1 maj)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: `vanner/vecka/bildpusslet-plan.md` i projektets filer (godkänd av Behnosh 2026-12-26).

- Ett foto delas i rutor som blandas. Tryck på en bit och sedan på en annan så byter de plats, eller dra en bit till
  en annan. Tryck på den valda biten igen för att släppa den (eller Esc). Enter/mellanslag fungerar som tryck.
- Tre bilder i rad: 3×3, 4×4 och 5×5 (ändrat från 4–6 den 27 dec, för svårt). Snabbast sammanlagd tid vinner (ändrat 27 dec, Behnoshs val). Antal byten och minimum visas bara som kuriosa. Klockan står still mellan
  bilderna och pausas när man lämnar sidan (`Advent.pausKlocka`). Ge upp via `Advent.fraga` (veckans omgång tar slut). I övningen lägger "Show the picture" den bilden rätt och man går vidare till nästa (ingen medalj då).
- Ingen ångra-knapp: att byta tillbaka är ett nytt byte. En bit som hamnar rätt lyser till kort (ingen bestående markering).
- Bitar som hör ihop (Behnoshs idé 27 dec): ligger två grannar från bilden bredvid varandra åt rätt håll, var som helst på
  brädet, försvinner kanten mellan dem och de lyser till (`Bildpusslet.ihop`). Från början sitter inga ihop (`brakigt`).
- Peek (Behnoshs val 27 dec): håll in knappen under brädet så ligger alla bitar rätt och hela bilden syns. Varje titt
  lägger 30 sekunder på klockan (`TITT`, `s.tittar`), och klockan går under tiden. Finns i övningen och veckans omgång.
- Ingen bit ligger rätt från början, och inga två grannar ligger bredvid varandra som i bilden (`Bildpusslet.brakigt`).
  Minsta möjliga antal byten = rutor minus cykler (`Bildpusslet.minstaByten`) och visas efter varje bild.
- Medaljer (gissade): guld ≤ 3:00, silver ≤ 5:00, brons ≤ 9:00 sammanlagt. Ändras i `GULD`, `SILVER`, `BRONS`.
- "First time? Try a tiny one": en 3×3 av en övningsbild, utan klocka.
- Övning (andra bilder än veckans, ny blandning i telefonen varje gång) går före och efter, inte mitt i.
- Sparas i telefonen med prefixet `friends:` (`bildpusslet:<lördagens datum>`) efter varje byte. Första försöket räknas,
  en omladdning fortsätter där man var.
- Kvartalets tema (vanner/vecka/tema.md) efter datum, eller `?kvartal=1–4`. `?bara-logik=1` laddar bara logiken.
- Logiken ligger i `bildpusslet.js` (`window.Bildpusslet`, eller `require` i node).

## Bilderna

- Behnoshs egna vår- och sommarfoton (skärmdumpar, så att ingen platsdata följer med), beskurna till 720×720 och
  sparade i `bilder/` med neutrala namn. Hon har sagt att det går bra att hon själv tävlar med dem. Wikimedia används inte.
  27 bilder: 3 veckans och 24 övningsbilder.
- `python3 vecka/spel/bildpusslet/forbered-bilder.py <lista.json>` beskär och skriver `bilder.js` (och slumpar om
  veckans blandning). Listan ligger utanför repot. Se skriptets början för formatet.
- `node vecka/spel/bildpusslet/kontrollera.js` kontrollerar filerna och veckans blandning, utan att skriva ut motiven.

## Hemligt (Behnosh tävlar själv)

- Veckans bildfiler ligger själva blandade: rutorna står i den ordning brädet börjar med, så filen visar bara ett virrvarr.
  Ordningen slumpades med en hemlig slump (inget frö i repot). Ordningen och filnamnen står förvrängda i
  `bilder.js` (`Hemlig.las`, `js/hemlig.js`).
- Provsidan öppnar övningen. Veckans omgång nås bara med `?vecka=1`. Skicka aldrig Behnosh en länk med `?vecka=1`,
  och visa bara övningsbilder på skärmdumpar. Titta inte i `bilder/` eller bilder.js för hennes räkning.
