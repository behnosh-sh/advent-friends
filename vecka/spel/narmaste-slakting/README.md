# Closest Relative / Närmaste släkting (vännernas veckokalender 2027, Q3 vecka 3, lördag 17 juli)

Eget djurspel som ersätter länkveckan Metazooa (Metazooa har inget arkiv, så alla kan inte få samma djur hela veckan).
Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/narmaste-slakting-plan.md`.

- Tio frågor: "Who is the closest relative of the hippo?" med tre svar. Rätt svar är djuret med den närmaste
  gemensamma förfadern (släktträdet, inte utseendet). Ett försök per fråga, sedan rätt/fel och en mening om varför.
- Klockan går bara medan en fråga väntar på svar. Den står still medan förklaringen visas och startar med nästa fråga.
- Flest rätt vinner, sedan lägst tid. Jämförbart värde `Slakting.varde`: (10 − rätt)·100000 + tiondelar.
- Medaljer (gissade): guld 10 rätt, silver 8–9, brons 6–7. Ändras i `GULD`, `SILVER`, `BRONS`.
- Foton (2026-12-27, Behnosh): varje djur utom människan har en 📷-knapp (och frågans djur "What does it look like?")
  som visar ett foto i en ruta på sidan, med fotograf och licens. Klockan går som vanligt. Inga länkar till Wikipedia,
  där släktskapen står. Fotona kommer från iNaturalist (taxonets standardfoto med fri licens, de flesta CC BY-NC),
  400 px, `bilder/<Slakting.bildnyckel(namn)>.jpg`, fotograf i `bilder.js`. Neutrala filnamn, så att veckans djur inte syns.
  Commons spärrade oss (429), därför iNaturalist.
- Svarens ordning bestäms av frågan (`Slakting.ordning`), så alla ser samma ordning.
- Startskärm med reglerna och Start, som de andra veckospelen. Reglerna är öppna tills man tryckt Start en gång
  (`friends:slakting:regler-sedda`).
- Klockan pausas när man lämnar sidan (`Advent.pausKlocka`).
- Övning: tio slumpade frågor ur `fragor.js` (98 st, 4–6 vanliga per runda), före och efter veckans omgång, inte mitt i. `?runda=N` (1–6) ger
  en fast övningsrunda, för test.
- Sparas i telefonen med prefixet `friends:` (`slakting:<lördagens datum>`) efter varje svar. Omladdning fortsätter där
  man var, också mitt i en förklaring.
- Fungerar i Mästarprovet (`?prov=1` i en ram) och med kvartalets tema (`?kvartal=1–4`, bara `--himmel`/`--accent`).
- Testerna ligger i projektmappen `vanner/vecka/narmaste-slakting/tester/` (`node e2e.js` från repots rot).

## Frågorna

Varje djur har en släktlinje (t.ex. `…>Laurasiatheria>Artiodactyla>Cetruminantia>Whippomorpha>Hippopotamidae`) med
bara grupper som forskarna är eniga om. Osäkra grupper är utelämnade, så att en osäker fråga blir oavgjord i
kontrollen i stället för fel. `Slakting.giltig(fråga)` kräver att rätt svar delar en djupare grupp med frågans djur
än båda de andra. Alla frågor, också veckans, kontrolleras av testerna.

    node vecka/spel/narmaste-slakting/valj-fragor.js bank.js

Två sorters frågor (2026-12-27, Behnosh): i de överraskande är det rätta svaret det oväntade (flodhästen → valen),
i de vanliga (`t: 1`) är det självklara svaret rätt och ett känt överraskande släktskap är fel svar (getten → fåret,
inte valen). Annars skulle det löna sig att alltid välja det konstigaste svaret. Varje omgång har 4–6 vanliga frågor
(antalet slumpas), både veckans och övningens (`Slakting.ovningsRunda`).

`valj-fragor.js` läser hela frågebanken (108 frågor, utanför repot), skriver övningsfrågorna i `fragor.js` och väljer
veckans tio med en hemlig slump: 4–6 vanliga, högst 5 däggdjur, minst 2 ryggradslösa och minst 2 fåglar/kräldjur/
fiskar/groddjur. Frågorna i planen (flodhäst, höna, elefant) var bara övning. Banken raderades efteråt (2026-12-27,
andra lottningen), så inte heller Claude vet vilka tio det blev. Vill man ändra övningsfrågor görs det direkt i `fragor.js`.

## Hemligt

Veckans frågor står förvrängda i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen. Veckans
omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara
övningsfrågor på skärmdumpar. `S.veckans()` i node ger tillbaka frågorna om de behöver kontrolleras, men skriv inte ut dem.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
