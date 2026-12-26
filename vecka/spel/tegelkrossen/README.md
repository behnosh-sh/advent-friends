# Brick Breaker / Tegelkrossen (vännernas veckokalender 2027, Q4)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Studsspel på en stående canvas (värld 360 × 480). Isblock i rader upptill, racket nertill.
- Styrning: dra fingret var som helst på planen så följer racket i sidled; tryck för att skjuta iväg bollen.
  Dator: musen över planen, eller pilarna/A–D, och mellanslag (eller pil upp) för att skjuta.
- Var bollen träffar racket avgör vinkeln: mitten rakt upp, kanterna upp till 62° snett.
- 3 bollar. Bollen blir 3 enheter/s snabbare för varje studs på racket (start 290, 320 och 350 på bana 1–3, högst 470).
  En tappad boll börjar om på banans startfart.
- Poäng: översta raden 80, sedan 70 … nedersta 10. Mörkblå block tål två träffar och ger dubbelt (spricka efter första).
  +300 för varje tömd bana, och om alla tre töms +200 per boll som är kvar. Flest poäng vinner, vid lika snabbast tid
  (tiden räknas bara medan bollen är i rörelse).
- Tre banor i rad. Veckans banor är handgjorda och står i `tegelkrossen.js` (`VECKANS`), samma för alla, max 7 020 poäng.
  Practice bygger tre nya spegelvända banor av ett slumpfrö (`ovningsbanor`), tätare och hårdare för varje bana.
- Bara första spelet räknas. Övning går före och efter veckans spel, inte mitt i. Laddas sidan om mitt i veckans spel
  tar det slut med poängen fram till dess.
- En dator som alltid träffar bollen rensar veckans banor på ca 4–5 minuter (280 s), en slarvigare får 1 300–6 800.
- Fasta steg på 1/120 s i `tegelkrossen.js` (`window.Tegelkrossen`, eller `require` i node), så det beter sig likadant
  på alla skärmar.
- Sparas i telefonen med prefixet `friends:` (`tegelkrossen:<lördagens datum>`).
- Lämnar man sidan står bollen still (pausrutan), och efter Continue väntar den på ett tryck.
- Fungerar i Mästarprovet (`?prov=1`): övning, och varje spel rapporteras med `Advent.Prov.runda(poäng)`.
- Kvartalets tema (`?kvartal=1–4`). Isblocken är blå i alla kvartal, racket följer `--accent`. `?ovning=1` öppnar
  direkt i övningsläge (för skärmdumpar utan veckans banor).
- Testerna ligger i projektmappen `vanner/vecka/tegelkrossen/tester/` (`node e2e.js` från repots rot).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.
