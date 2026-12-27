# Catapult / Katapulten (vännernas veckokalender 2027, Q2 vecka 12, lördag 19 juni)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/katapulten-plan.md`.

- Sett från sidan på en liggande duk (3:2, världen 16 × 10,67 m). Katapulten står till vänster, tornet till höger.
- Två tryck: armen svänger mellan 10° och 75° (1,3 s åt varje håll), tryck var som helst på planen (eller mellanslag/Enter)
  för att välja vinkel. Sedan fylls kraftmätaren upp och ner (1 s åt varje håll), tryck igen så skjuter den.
  Kraften ger 6–16 m/s. Armen och mätaren börjar alltid från botten, samma fart för alla. Förra skottets bana syns som prickar.
- Tornen: våningar av pelare med en planka över, på en stensockel som står fast. Trä är lätt, sten tyngre. Inget går sönder.
  Nivå 1 lågt (1 lykta), nivå 2 högre med stenpelare nederst (2 lyktor), nivå 3 bakom en fast stenmur (3 lyktor).
  Lyktorna sitter överst och inne i facken.
- En lykta slocknar så fort den har ramlat ner till sockelns ovansida eller lägre (mitten under sockeln + 0,6 lykthöjd), vad den
  än ligger på, eller åker ut ur bild. Den blir grå, det står "Lantern out!", och den förblir släckt. Klossarna behöver inte falla.
  (Ändrat 2026-12-27: förut räknades bara en lykta som rörde marken eller sockeln, så en lykta på nedfallna brädor lyste kvar.)
- Ett skott är klart när allt ligger still, dock högst 8 s. Efter 8 skott på ett torn går man vidare och tornet räknas som 10.
- Färst skott sammanlagt vinner, lika är lika. Medaljer (gissade): guld ≤ 9, silver ≤ 12, brons ≤ 16 skott. Ändras i
  `GULD`, `SILVER`, `BRONS`. En dator som provar ett rutnät av skott och väljer det bästa, men trycker med en mänsklig
  tidsmiss (σ 45 ms), fick ungefär 1 skott på nivå 1, 2 på nivå 2 och 7 på nivå 3 (spridd, 1–10), totalt ca 10–11. Människor som inte
  vet hur tornet rasar blir sämre i början men lär sig av förra skottets bana.
- Fysiken är Planck.js 1.4.2 (`planck.min.js`, MIT-licens, en JavaScript-version av Box2D), inkopierad, ingen länk ut.
  Tornen, skotten och poängen ligger i `katapulten.js` (`window.Katapulten`, eller `require` i node) utan ritning.
  Fasta steg på 1/120 s: samma torn och samma skott ger samma resultat.
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Inget av tornen syns och armen står still
  tills man trycker Start. Reglerna är öppna tills man har tryckt Start en gång (`friends:katapulten:regler-sedda`),
  sedan fällda. Under rundan ligger de fällda längst ner.
- Övningstornen byggs av en generator med ett slumpat frö (oändligt många), ett torn per nivå. Övning går före och efter
  veckans omgång, inte mitt i.
- Sparas i telefonen med prefixet `friends:` (`katapulten:<lördagens datum>`). Ett skott sparas innan det skjuts, och
  tornet byggs om genom att köra alla skott igen, så ett skott som pågick när sidan stängdes körs klart och räknas.
- Paus: lämnar man sidan medan armen eller mätaren rör sig visas pausrutan, och efter Fortsätt börjar armen om från botten.
- Fungerar i Mästarprovet (`?prov=1`): övning, och `Advent.Prov.runda` när en runda är klar.
- Kvartalets tema (`?kvartal=1–4`). Planen, tornen och katapulten har egna färger, kraftmätaren följer `--accent`.
- Testerna ligger i projektmappen `vanner/vecka/katapulten/tester/` (se README där).
- Hemligt: veckans tre torn (frön) står förvrängda i koden (`Hemlig.las`, `js/hemlig.js`), valda med `valj-torn.js`,
  som kollar att varje torn står still och går att fälla men aldrig skriver ut dem. Provsidan öppnar övningen, veckans
  omgång bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningstorn
  på skärmdumpar.
