# Sky Hop / Hoppet (vännernas veckokalender 2027, Q2 vecka 9, lördag 29 maj)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- En rund liten figur studsar av sig själv uppåt mellan plattformar på en stående canvas (värld 360 × 480).
  Håll fingret på vänster eller höger halva av planen (dator: pilarna eller A/D) så rör den sig i sidled.
  Går man ut på ena sidan kommer man in på den andra. Faller figuren ut nertill är försöket slut.
- Plattformar: vanliga, rörliga (glider i sidled, ljusblå med pilar), sköra (spruckna, går sönder när man landar,
  man faller rakt igenom) och fjädrar (superhopp). Sköra plattformar är bara extra, nästa plattform som håller går
  alltid att nå med en vanlig studs (högst 200 enheter upp, en studs når 224).
- Svårare med höjden: större luckor och fler rörliga upp till 1 500 m, sedan krymper plattformarna till 2 250 m.
- Höjd i meter (10 enheter = 1 m). 3 försök, högsta räknas. Vid lika vinner den som kom dit fortast.
- Medaljer: guld 1 200 m, silver 700 m, brons 350 m. En dator som siktar på högsta plattformen den når med ett slumpat
  fel per hopp fick som bästa av 3 i median: ±15 enheter 2 060 m, ±20 1 220 m, ±25 780 m, ±30 550 m.
  Ändras i `GULD`, `SILVER`, `BRONS`.
- Står man still studsar figuren på samma plattform, så ett försök tar bara slut när man faller.
- Veckans bana: samma för alla, ett hemligt frö (`VECKANS_FRO`, förvrängt med `Hemlig`).
  Practice ger en ny slumpad bana och går att spela före, efter och mellan försöken. Byter man till övning mitt i ett
  försök räknas det som slut.
- Sparas i telefonen med prefixet `friends:` (`hoppet:<lördagens datum>`) var tionde meter. Laddas sidan om mitt i
  ett försök räknas det som slut med höjden fram till dess.
- Paus: lämnar man sidan står figuren still (pausrutan), och efter Continue väntar den på ett tryck.
- Fungerar i Mästarprovet (`?prov=1`): övning, och varje försök rapporteras med `Advent.Prov.runda`.
- Kvartalets tema (`?kvartal=1–4`). Figuren och fjädrarna följer `--accent`.
- Logiken ligger i `hoppet.js` (`window.Hoppet`, eller `require` i node), fasta steg på 1/120 s.
- Testerna ligger i projektmappen `vanner/vecka/hoppet/tester/` (`node e2e.js` från repots rot).
- Hemligt: provsidan öppnar övningen, veckans omgång bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig
  en länk med `?vecka=1`, och visa bara övningsinnehåll på skärmdumpar.
