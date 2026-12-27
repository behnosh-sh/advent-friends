# TimeGuessr (vännernas veckokalender 2027, Q4, lördag 16 oktober)

Länkvecka till timeguessr.com. Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen (godkänd 2026-12-26): projektmappen `vanner/vecka/timeguessr-plan.md`.

- Alla spelar samma omgång hela veckan: TimeGuessrs Daily från veckans lördag (`LORDAG` i index.html, nr 1599).
  Numret räknas från datumet i `timeguessr.js` (nr 1245 = 27 okt 2026, ett per dag; byte vid midnatt brittisk tid).
- Före lördagen (London-tid, kl 01 i Sverige) står "Opens Saturday 16 October" på Start-knappen.
  På lördagen går Play till dagens Daily. Därefter går Play till TimeGuessrs gratis arkiv (`archive?month=2027-10`),
  där man trycker på lördagen. Arkivets egna länkar har en hemlig kod per dag och kan inte skrivas in i förväg.
- Man klistrar in delningstexten. Bara rätt nummer godtas; en arkivomgång har samma nummer som originalet.
  Båda textvarianterna, punkt/mellanslag som tusentalstecken och URL-kodad text från iPhone fungerar.
- Högst poäng av 50 000 vinner, lika = delad plats. Medaljer guld 40 000, silver 32 000, brons 25 000 (som i december).
- Startskärm med reglerna och Start. Reglerna är öppna tills man har tryckt Start en gång, sedan fällda längst ner.
- Sparas i telefonen (`friends:timeguessr:<lördagens datum>`). Bara första resultatet räknas. Give up via `Advent.fraga`.
- Practice: en slumpad TimeGuessr-omgång (`play?mode=random`), alltid synlig.
- Test: `?idag=ÅÅÅÅ-MM-DD` låtsas att det är den dagen i London, `?lordag=ÅÅÅÅ-MM-DD` byter vecka, `?kvartal=1–4`.
  Testerna ligger i projektmappen `vanner/vecka/timeguessr/tester/`.
- Flyttas veckan: ändra `LORDAG`. Numret och arkivmånaden följer med.
