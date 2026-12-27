# Travle (vännernas veckokalender 2027, Q2 vecka 7, lördag 15 maj)

Länkvecka till travle.earth. Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen (godkänd 2026-12-26): projektmappen `vanner/vecka/travle-plan.md`.

- Alla spelar samma rutt hela veckan: en "Challenge friends"-utmaning (`travle.earth/challenge-friends/<id>`), en fast
  länk med Travles egen topplista. Travles arkiv kräver Premium, och Weekly Challenge byter på måndagar.
- Rutten valdes i hemlighet (världskartan, vanliga extra gissningar, inte hard mode, 6 länder emellan, 11 gissningar).
  Behnosh tävlar själv. Id:t står förvrängt i index.html (`VECKANS`, `js/hemlig.js`) och används bara med `?vecka=1`.
  Utan den går Play till en övningsutmaning, Spanien till Rumänien, 4 länder emellan (`OVNING = 'ej2ni4b3'`).
- Före lördagen (telefonens datum) står "Opens Saturday 15 May" på Start-knappen. Sedan är länken öppen.
- Man klistrar in delningstexten, t.ex. `#travle_challenge_friends +2 (1 hint)` + rutor + länken. Dagens Travle,
  övningsläget och andra utmaningar (annat id i länken) avvisas. URL-kodad text från iPhone fungerar.
- Poäng: +N plus 1 per ledtråd, lägst vinner. Lika: färre ledtrådar, sedan Perfect före +0. "(N away)" (gissningarna
  tog slut) hamnar sist, färre away bättre. Värde för tavlan senare: `Travle.varde` (lägre är bättre).
- Medaljer: guld 0 poäng, silver 1–2, brons 3–4.
- Startskärm med reglerna och Start. Reglerna är öppna tills man har tryckt Start en gång, sedan fällda längst ner.
- Sparas i telefonen (`friends:travle:<lördagens datum>`, övningen med `:ovning`). Bara första resultatet räknas.
  Give up via `Advent.fraga`. Practice: Travles övningsläge, alltid synligt.
- Test: `?idag=ÅÅÅÅ-MM-DD`, `?lordag=ÅÅÅÅ-MM-DD`, `?kvartal=1–4`, `?vecka=1`.
  Testerna ligger i projektmappen `vanner/vecka/travle/tester/`.
- Ny rutt: skapa en utmaning (POST `https://auth.teuteuf.fr/travle/challenge` med `{"config":"g_<START>_<MÅL>"}`,
  landskoder som i Travles ruttlista, eller Practice → Create challenge) och lägg `Hemlig.gom(id)` i `VECKANS`.
