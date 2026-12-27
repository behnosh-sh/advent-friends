# Word Chain / Ordkedjan (vännernas veckokalender 2027, Q3 vecka 9, lördag 28 augusti)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Planen: projektmappen `vanner/vecka/ordkedjan-plan.md`.

- Åtta engelska ord i en kedja uppifrån och ned. Varje ord och ordet under bildar ett ihopskrivet sammansatt ord
  (COOK + BOOK = cookbook, BOOK + CASE = bookcase …). Första och sista ordet syns, de sex i mitten visar bara första
  bokstaven och hur långa de är. När två grannar är lösta står det sammansatta ordet mellan dem.
- Tryck på ett ord (eller pil upp/ned på datorn) och skriv på tangentbordet. När rutorna är fulla rättas ordet:
  rätt fylls i, fel skakar ("Not that one.") och kostar bara tid. Delete tar bort senaste bokstaven.
  Efter ett löst ord väljs en olöst granne. Valfri ordning.
- Hint visar nästa bokstav i det valda ordet. Visar den sista bokstaven är ordet löst.
- Färst ledtrådar vinner, sedan lägst tid. Jämförbart värde `Ordkedjan.varde`: ledtrådar·100000 + tiondelar.
- Medaljer (gissade, bara om kedjan är löst): guld 0 ledtrådar, silver ≤ 2, brons ≤ 5. Ändras i `GULD`, `SILVER`, `BRONS`.
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Ingenting av kedjan syns och klockan
  står still tills man trycker Start. Reglerna är öppna tills man har tryckt Start en gång
  (`friends:ordkedjan:regler-sedda`), sedan fällda. Under rundan ligger de fällda längst ner.
- Klockan pausas när man lämnar sidan (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the answer" i övningen
  (orden man inte hittat blir gula).
- Övning går före och efter veckans kedja, inte mitt i. `?kedja=N` öppnar övningskedja N (1–20) först.
- Sparas i telefonen med prefixet `friends:` (`ordkedjan:<lördagens datum>`) efter varje löst ord och ledtråd.
  Laddas sidan om mitt i fortsätter den (det man hunnit skriva i ett ord sparas inte).
- Fungerar i Mästarprovet (`?prov=1` i en ram): övning, och `Advent.Prov.runda` när kedjan är löst.
- Kvartalets tema (`?kvartal=1–4`). Allt följer `--himmel`/`--accent`.
- Testerna ligger i projektmappen `vanner/vecka/ordkedjan/tester/` (`node e2e.js` från repots rot).

## Orden och kedjorna

- `par.txt`: 1 553 handplockade sammansatta ord (`snow+ball`), där båda halvorna är vanliga ord och hela ordet finns
  i ENABLE eller SCOWL. Bara riktiga sammansättningar (inte car+pet), bara ihopskrivna ord, inga stötande ord.
- `valj-kedjor.py` bygger kedjor ur paren och godkänner bara kedjor där varje gömt ord är det enda ordet med samma
  längd och första bokstav som bildar ett ord med båda grannarna. Där räknas alla ord i ENABLE och SCOWL upp till
  nivå 70, också ovanliga, så att det aldrig finns två rätta svar. Högst två vanliga småord (out, side, back …)
  per kedja, och varje sammansatt ord högst en gång bland övningskedjorna.

      python3 vecka/spel/ordkedjan/valj-kedjor.py enable1.txt node_modules/wordlist-english /tmp/kandidater.json
      node vecka/spel/ordkedjan/valj-veckans.js /tmp/kandidater.json

  Det första skriver `kedjor.js` (20 övningskedjor i klartext) och kandidater till veckans kedja utanför repot.
  Kandidaterna har inga sammansatta ord som finns i övningen. Det andra väljer en kandidat med en hemlig slump och
  skriver den förvrängd i `ordkedjan.js`. Kandidatfilen raderades efteråt (2026-12-26), så inte heller Claude vet
  vilken kedja det blev.

## Hemligt

Veckans kedja står förvrängd i `VECKANS` (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen. Veckans
omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara
övningskedjor på skärmdumpar. `O.veckans()` i node ger tillbaka kedjan om den behöver kontrolleras, men skriv inte ut den.

- Finalen (The Final Countdown, 25 dec 2027): `?final=1` gör första övningsrundan till finalens omgång (Play it again på Kerfuffle). Den är tagen ur övningen och står förvrängd i koden (`final`/`FINAL`), så ingen har sett den. Skriv inte tillbaka den i övningen om övningen byggs om.
