# Which Came First? / Tidslinjen (vännernas veckokalender 2027, Q4, lördag 18 december)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/wikitrivia-plan.md` (ersätter länkveckan till Wikitrivia, som saknar arkiv).

- Utseende och dra-och-släpp efter Behnoshs egen Tidslinjen i `behnosh-sh/mina-varden` (`app/MinaVarden/Timeline.swift`,
  regler i `Games.swift`), med egna, ovanligare kort i en blandning: jul, ord, vardagsprylar, mat och märken, udda historia.
- Stående kort (112×150) med rubrik upptill och bild nertill, pastellfärg efter tidsålder (före Kr., före 1500,
  före 1800, före 1900, senare). Tidslinjen är en vågrät rad, tidigast till vänster. Årtalet står på en bricka under
  kortet: grön = rätt lagt, röd = fel, grå = startkortet.
- Man drar nästa kort ner till raden. Över raden öppnas en streckad lucka där kortet hamnar (räknat från kortens
  mittpunkter som om luckan inte fanns, som i mina-varden). Nära radens kanter rullar raden av sig själv.
  Släpps kortet utanför raden händer inget.
- Rätt plats ger en poäng. Fel plats kostar ett av tre liv och kortet flyttas till rätt plats.
  Slut efter tre fel eller när alla 45 kort är lagda. Ingen klocka.
- Förklaringen till kortet man just lade står under raden. Tryck på ett kort för att läsa om det.
- Bilderna hämtas från engelska Wikipedia i telefonen (`prop=pageimages`, två anrop per lek, `w` på varje kort).
  Saknas en bild, eller går Wikipedia inte att nå, visas kortets emoji (`b`). Övningslekens artiklar är kontrollerade
  (2026-12-27, alla har bild). Veckans gick inte att kontrollera härifrån (Wikipedia svarade 429); de som saknar bild visar emojin.
- Flest rätt lagda kort vinner, lika = delad plats. `Tidslinjen.varde(lage)` = antal rätt.
- Medaljer: guld ≥ 15, silver ≥ 10, brons ≥ 5 (`GULD`, `SILVER`, `BRONS` i index.html), godkända 2026-12-26.
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Reglerna är öppna tills man har tryckt
  Start en gång (`friends:tidslinjen:regler-sedda`), sedan fällda längst ner.
- Övningsleken (`kort.js`, 45 kort i klartext) blandas varje gång och kan spelas hur många gånger som helst,
  före och efter veckans omgång men inte mitt i. `?blanda=N` ger samma ordning varje gång (för test).
- Veckans lek: 45 andra kort i bestämd ordning, samma för alla. Sparas i telefonen (`friends:tidslinjen:<lördagens datum>`)
  efter varje kort, så att en omladdning fortsätter där man var. Give up via `Advent.fraga`.
- Fungerar i Mästarprovet (`?prov=1` i en ram): övning, och `Advent.Prov.runda` när rundan är slut.
- Kvartalets tema (`?kvartal=1–4`). Allt följer `--himmel`/`--accent`.
- Testerna ligger i projektmappen `vanner/vecka/tidslinjen/tester/` (`node e2e.js` från repots rot).

## Korten

Claude skrev korten och valde årtal som är väl belagda. Varje kort: `t` text, `y` år, `b` emoji, `w` Wikipedia-artikel, `f` förklaring. Inga två kort i samma lek har samma år.
Veckans kort skrevs i en fil utanför repot och lades in med

    node vecka/spel/tidslinjen/valj-veckans.js veckans.json

som kontrollerar dem (45 kort, olika år, emoji och artikel ifyllda, inga kort från övningen), blandar dem med en hemlig slump och skriver
dem förvrängda i `tidslinjen.js`. Filen raderades efteråt (2026-12-26).

## Hemligt

Veckans lek står förvrängd i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen. Veckans omgång
nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningen på
skärmdumpar. `T.veckans()` i node ger tillbaka leken om den behöver kontrolleras, men skriv inte ut den.
