# Which Came First? / Tidslinjen (vännernas veckokalender 2027, Q4, lördag 18 december)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/wikitrivia-plan.md` (ersätter länkveckan till Wikitrivia, som saknar arkiv).

- Ett eget tidslinjespel i Wikitrivias anda, med eget utseende och egna, ovanligare kort i en blandning:
  jul, ord, vardagsprylar, mat och märken, udda historia.
- Ett kort ligger på tidslinjen från start. Nästa kort sitter fast upptill; man trycker på en lucka på tidslinjen.
  Rätt lucka ger en poäng. Fel lucka kostar ett av tre liv och kortet flyttas till rätt plats (gul kant, ✗).
  Slut efter tre fel eller när alla 45 kort är lagda. Ingen klocka.
- Förklaringen syns på kortet man just lade, och på alla kort när rundan är slut.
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

Claude skrev korten och valde årtal som är väl belagda. Inga två kort i samma lek har samma år.
Veckans kort skrevs i en fil utanför repot och lades in med

    node vecka/spel/tidslinjen/valj-veckans.js veckans.json

som kontrollerar dem (45 kort, olika år, inga kort från övningen), blandar dem med en hemlig slump och skriver
dem förvrängda i `tidslinjen.js`. Filen raderades efteråt (2026-12-26).

## Hemligt

Veckans lek står förvrängd i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen. Veckans omgång
nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningen på
skärmdumpar. `T.veckans()` i node ger tillbaka leken om den behöver kontrolleras, men skriv inte ut den.
