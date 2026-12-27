# Wikispeedruns (vännernas veckokalender 2027, Q4, lördag 13 november)

Länkvecka till wikispeedruns.com. Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen (godkänd 2026-12-26): projektmappen `vanner/vecka/wikispeedruns-plan.md`. Ersätter Infinite Craft.

- Alla spelar samma prompt ur Wikispeedruns arkiv hela veckan (`wikispeedruns.com/play/<nr>`, går utan inloggning,
  samma arkiv som Spelsamlingen). Veckans prompt står förvrängd i `wikispeedruns.js` (`js/hemlig.js`), eftersom Behnosh
  tävlar. Den valdes slumpvis bland 35 lagom svåra arkivprompter (minst 40 körningar, bästa väg 3–4 klick).
- Provsidan öppnar övningen. Veckans prompt bara med `?vecka=1`; före lördagen står "Opens Saturday 13 November" på Start
  och prompten avkodas inte.
- Startskärm med reglerna och Start. Efter Start visas start och mål (bild och beskrivning från Wikipedia), Play och
  rutan för delningstexten. Reglerna är öppna tills man har tryckt Start en gång, sedan fällda längst ner.
- Delningstexten: `WikiSpeedruns / <start> / 15 🖱️ / 823.542 ⏱️ / https://wikispeedruns.com/play/1564` (efter en runda)
  eller `WikiSpeedruns 1564 / ...` (från topplistan). Numret måste vara veckans; saknas det jämförs startartikeln.
  URL-kodad text från iPhone fungerar. 🖱️ är klick (antal artiklar minus 1).
- Färst klick vinner, sedan lägst tid. Jämförbart värde `Wikispeedruns.varde`: klick·100000 + tiondelar.
- Medaljer mot arkivets topplista (färst klick någon gjort, `min`, hämtad 2026-12-26): guld ≤ min+1, silver ≤ min+3,
  brons för alla som kom fram. Ändras i `GULD`, `SILVER`.
- Sparas i telefonen (`friends:wikispeedruns:<lördagens datum>`). Bara första resultatet räknas. Give up via `Advent.fraga`.
- Practice: 20 andra arkivprompter, före och efter veckans runda, inte mitt i. Sparas inte. `?ovning=N` (1–20) för test.
- Test: `?idag=ÅÅÅÅ-MM-DD`, `?lordag=ÅÅÅÅ-MM-DD`, `?kvartal=1–4`. Testerna och urvalsskriptet ligger i projektmappen
  `vanner/vecka/wikispeedruns/tester/` (`node enhet.js`, `node e2e.js`).
