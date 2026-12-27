# Bowling (vännernas veckokalender 2027, Q4 vecka 4, lördag 23 oktober)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Fysiken räknas uppifrån (värld 10 × 18 enheter, kägglorna upptill), men visas i perspektiv snett bakifrån.
  Kameran följer kulan fram till kägglorna och åker tillbaka efter kastet. Kägglor som faller flyger och snurrar
  (bara utseende), första träffen ger kort slowmotion, skakning och vibration, strike ger konfetti. Allt visas i
  0,9 × fart (`TEMPO`, Behnosh tyckte 1,5 gick för fort), fysiken är densamma. Dra kulan i sidled längs
  foul-linjen för att välja var man står, svep sedan uppåt. Svepets riktning siktar (högst ±6,9° på banan),
  farten de sista 120 ms ger kraften, och en böj i svepet ger skruv (böj ut åt höger = kulan svänger åt vänster).
  Tipsraden visar efter kastet hur svepet tolkades (fart, vinkel, skruv), så att man kan lära sig.
- Banans skick: olja från foul-linjen en bit uppåt i en remsa i mitten, där skruven nästan inte tar, och en liten
  lutning åt sidan. Det syns inte. Sex övningsbanor (`OVNING`) och veckans bana (`VECKANS`, förvrängd).
- Kägglorna knuffar varandra (egen enkel fysik med cirklar). En käggla som får fart ramlar och glider, sidoväggarna
  studsar tillbaka dem. En kula i rännan går rakt fram och träffar inget.
- Hype: strike och spare ger stor studsande text (två strikes i rad "Double!", tre "Turkey!", fler "N in a row!"),
  en räknare i hörnet räknar upp kägglorna medan de faller, och när omgången är slut spelas bästa kastet upp igen
  i slowmotion efter en stor blinkande REPLAY-skylt (2,4 s, `REPRIS_INTRO`) (räknas om från det sparade svepet, `historik` i sparningen). Knappen "Watch your best ball again"
  på slutrutan visar det igen.
- Fem rutor med riktiga bowlingpoäng: strike = 10 + två nästa kast, spare = 10 + nästa kast, extrakast i femte
  rutan efter strike eller spare. Högst 150. Flest poäng vinner, lika är lika.
- Medaljer (gissade): guld ≥ 100, silver ≥ 75, brons ≥ 50. Ändras i `GULD`, `SILVER`, `BRONS`. En dator som vet bästa
  kastet men darrar på handen (läge ±0,24, vinkel ±4°, kraft ±10 %, skruv ±0,24) fick median 64–93 beroende på bana
  (veckans 74). Med hälften så mycket darr runt 85–130.
- Fysiken och poängen ligger i `bowling.js` (`window.Bowling`, eller `require` i node) utan ritning.
  Fasta steg på 1/240 s: samma kast ger samma resultat.
- Sparas i telefonen med prefixet `friends:` (`bowling:<lördagens datum>`) före och efter varje kast. Stängs sidan
  medan kulan rullar körs kastet klart när man kommer tillbaka. Första omgången räknas.
- Practice före och efter veckans omgång (slumpad övningsbana), inte mitt i. Ingen klocka, så ingen paus behövs.
- Fungerar i Mästarprovet (`?prov=1`): övning, och varje färdig omgång rapporteras med `Advent.Prov.runda`.
- Kvartalets tema (`?kvartal=1–4`). Kulan följer `--accent`, banan och kägglorna har egna färger.
- Testerna ligger i projektmappen `vanner/vecka/bowling/tester/` (kör från repots rot), se README där.
- Hemligt: provsidan öppnar övningen, veckans omgång bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig
  en länk med `?vecka=1`, och visa bara övningsbanor på skärmdumpar. Skript som väljer ny bana skriver den förvrängd
  (`Hemlig.gom`) och skriver inte ut den.
