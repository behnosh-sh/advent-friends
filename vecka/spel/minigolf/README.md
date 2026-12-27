# Mini Golf / Minigolf (vännernas veckokalender 2027, Q3)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Sex hål sedda uppifrån som blir svårare och skiljer sig åt, par 2, 3, 3, 4, 4, 5 (par 21). De längre hålen är
  20–32 enheter långa: kameran följer bollen, flyger från flaggan till bollen när hålet börjar, och knappen
  Look ahead (håll in) zoomar ut till hela hålet. Dra bakåt var som helst på banan som en slangbella:
  bollen går åt andra hållet, längden ger kraften. Kraften styr sträckan (inte farten), så dubbelt så långt drag ger ungefär dubbelt så lång rullning. En prickad linje visar riktningen och kraften.
- Bollen studsar mot kanter, väggar och stolpar. Sand bromsar. Gula studsklossar ger mer fart (STUDS_KLOSS). Tunnlar (`tunnlar`) flyttar bollen
  till utgången åt tunnelns håll. Flottar (`flottar`) flyter fram och tillbaka, bär bollen och skyddar mot vattnet. Backar (mörkare gräs med pilar) drar i en boll som rullar, men en boll som ligger still ligger kvar. Vatten ger ett straffslag och bollen läggs tillbaka
  där slaget togs. Utanför banan (ska inte hända) läggs den tillbaka utan straff. För snabb boll rullar över hålet.
- Väderkvarnen (snurran) går hela tiden medan hålet spelas och knuffar bollen. Knuffar den en boll som ligger still
  ut i vattnet blir det inget straffslag.
- Efter par + 3 slag (straffslag inräknade) tas bollen upp och hålet räknas som par + 4.
- Känsla: slowmotion på slutet när bollen går i under par (slaget räknas ut i förväg, samma fysik), konfetti,
  skakning vid hårda studsar, och tipsraden visar kraften i förra slaget.
- Färst slag totalt vinner, lika är lika. Medaljer (gissade): guld högst 21 (par), silver 25, brons 30. Ändras i `GULD`, `SILVER`, `BRONS`.
  En dator som känner fysiken exakt men darrar på handen (vinkel ±3°, kraft ±8 %) gick runt på ungefär 20 (par 21),
  människor som inte vet hur bollen studsar blir sämre.
- Hålen och fysiken ligger i `minigolf.js` (`window.Minigolf`) utan ritning, så att den kan testas i node.
  Fasta steg på 1/240 s: samma slag vid samma tidpunkt ger samma resultat.
- Veckans hål står i `VECKANS`, samma för alla. Tolv övningshål i `OVNING`, två per nivå i sex nivåer; en övningsrunda tar ett
  ur varje nivå. Övning går före och efter veckans runda, inte mitt i. Veckans hål syns först när man trycker Start.
  Behnosh tävlar själv, så skärmdumpar visar bara övningshål.
- Sparas i telefonen med prefixet `friends:` (`minigolf:<lördagens datum>`) vid varje slag. Stängs sidan medan
  bollen rullar körs slaget klart när man kommer tillbaka.
- Kvartalets tema som i Crowns (`?kvartal=1–4`). Banan har egna färger, allt runt om följer `--himmel`/`--accent`.
- Testerna ligger i projektmappen `vanner/vecka/minigolf/tester/` (kör från repots rot):
  `karta.js` (gångavstånd), `los.js` (varje hål går att klara på par), `robot.js` (darrig dator, för medaljerna),
  `e2e.js` (två övningsrundor i webbläsaren, teman, skärmdumpar) och `fortsatt.js` (omladdning mitt i ett slag).
- Hemligt: veckans innehåll står förvrängt i koden (`Hemlig.las`, `js/hemlig.js`), och provsidan öppnar övningen.
  Veckans omgång nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
  bara övningsinnehåll på skärmdumpar. Skript som väljer nytt innehåll skriver det förvrängt och skriver inte ut det.
