# Who Sells What? (vännernas veckokalender 2027, Q1 vecka 7, lördag 13 februari)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Ersätter länkveckan med Tradle, som visar riktning och avstånd efter varje gissning och därför blir ett geografipussel.
Planen: projektmappen `vanner/vecka/tradle-plan.md`.

- Åtta frågor om export, fyra länder att välja mellan, ett försök per fråga. Två sorter, fyra av varje:
  - **Who sells this?** En exportkarta (treemap) med landets sex största varor och deras andel av all export.
    Svarsalternativen är de länder vars export liknar mest (högst ett från samma världsdel, ungefär samma storlek).
    Namn som inte får plats i sin ruta står under kartan.
  - **Who sells the most …?** Vilket land exporterar mest av en vara. Bara varor där ettan säljer minst 1,3 gånger så
    mycket som tvåan, så att svaret inte hänger på decimaler.
- Efter varje svar visas rätt land och en fakta-rad. Klockan står still medan svaret visas.
- Flest rätt vinner, sedan lägst tid. Jämförbart värde `WhoSellsWhat.varde`: (8 − rätt)·100000 + tiondelar.
- Medaljer: guld 7–8 rätt, silver 5–6, brons 3–4 (Behnosh 2026-12-26). Ändras i `GULD`, `SILVER`, `BRONS`.
- Startskärm med reglerna och Start, som de andra veckospelen. Reglerna är öppna tills man tryckt Start en gång
  (`friends:who-sells-what:regler-sedda`). Tangenterna 1–4 svarar, Enter går vidare.
- Övning går före och efter veckans omgång, inte mitt i. En övningsrunda är fyra av varje sort med åtta olika rätta
  länder och nya frågor tills banken är slut. `?fragor=a,b,…` (åtta index i övningen) ger en bestämd runda, för test.
- Sparas i telefonen (`friends:who-sells-what:<lördagens datum>`) efter varje svar. Laddas sidan om står svaret kvar.
- Fungerar i Mästarprovet (`?prov=1` i en ram). Kvartalets tema (`?kvartal=1–4`), allt följer `--himmel`/`--accent`.
- Testerna ligger i projektmappen `vanner/vecka/who-sells-what/tester/` (`node e2e.js` från repots rot).

## Frågorna

Data från OEC (BACI, HS4, export 2024), hämtad 2026-12-26:

    curl -o /tmp/oec.json 'https://oec.world/api/olap-proxy/data.jsonrecords?cube=trade_i_baci_a_92&measures=Trade+Value&drilldowns=Exporter+Country,HS4&Year=2024'
    python3 vecka/spel/who-sells-what/bygg-fragor.py /tmp/oec.json /tmp/kandidater.json
    node vecka/spel/who-sells-what/valj-veckans.js /tmp/kandidater.json

`bygg-fragor.py` har listan över länder (kända, inte för små) och varor, och kortare namn på varorna.
Det blev 88 landfrågor och 59 varufrågor. `valj-veckans.js` väljer veckans åtta med en hemlig slump (åtta olika rätta
länder, högst ett Kina) och skriver dem förvrängda i `who-sells-what.js`. Resten blir övning i `fragor.js` (120 frågor),
utom frågor med något av veckans rätta länder som svar eller samma vara. Kandidatfilen raderades efteråt, så inte heller
Claude vet vilka frågor det blev.

## Hemligt

Veckans frågor står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen. Veckans
omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara
övningsfrågor på skärmdumpar. `W.veckans()` i node ger tillbaka frågorna om de behöver kontrolleras, men skriv inte ut dem.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
