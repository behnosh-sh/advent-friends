# Case File / Fallet (vännernas veckokalender 2027, Q2 vecka 3, lördag 17 april)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Ersätter länkveckan Murdle (murdle.com har inget arkiv). Planen: projektmappen `vanner/vecka/murdle-plan.md`.

- Ett eget logikmysterium i Murdles anda med egna figurer: fyra misstänkta, fyra föremål, fyra platser och fyra
  motiv. Varje misstänkt hade exakt ett av varje. Kort med längd, vänster-/högerhänt och ögonfärg; föremålen är
  tunga eller lätta, platserna inne eller ute.
- 8–11 ledtrådar av sorterna "inte", "antingen … eller … men inte båda", egenskaper ("Whoever had the rope was
  left-handed", "… was the tallest suspect") och högst en "ja". Sist en nyckelledtråd (🔑) som pekar ut den skyldige
  via plats, föremål eller motiv. Nyckelsaken står aldrig i en "ja"-ledtråd.
- Anteckningar: trappan av rutnät (misstänkta × föremål/platser/motiv, motiv × föremål/platser, platser × föremål).
  Tryck = ✕, igen = ✓, igen = ?, igen = tomt. Inget fylls i automatiskt. "Clear notes" frågar först.
- Anklaga: välj vem, med vad, var och varför, "Accuse?" (`Advent.fraga`), ett försök. Sedan hela lösningen.
- Hint (+1 min): en felaktig ✕/✓ blinkar först ("marked wrong"). Annars blinkar nästa ruta som går att lösa, och
  texten säger vilken ledtråd som hjälper (eller att anteckningarna redan räcker). Aldrig svaret.
- Löst först, sedan lägst tid inklusive hints. Medaljer (gissade): guld ≤ 10 min, silver ≤ 20, brons löst.
  Ändras i `GULD`, `SILVER`.
- Varje runda, även övning, börjar på en startskärm med reglerna och Start. Reglerna är öppna tills man tryckt
  Start en gång (`friends:fallet:regler-sedda`), sedan fällda längst ner.
- Klockan pausas när man lämnar sidan (`Advent.pausKlocka`). Ge upp via `Advent.fraga`, "Show the answer" i övningen.
- Övning före och efter veckans fall, inte mitt i. Övningsfallen skapas i sidan av ett slumpat frö (obegränsat),
  `?fall=N` öppnar övningsfall N. Ett övningsfall som råkar bli likt veckans slumpas om.
- Sparas i telefonen (`friends:fallet:<lördagens datum>`): anteckningar, val, hints och klocka.
- Mästarprovet (`?prov=1` i en ram): övning, och `Advent.Prov.runda` när fallet är löst.
- Kvartalets tema (`?kvartal=1–4`).

## Fallen (`fallet.js`)

- Alla 13 824 lösningar (24³) finns som bitmasker över de 96 rutorna. `skapa(frö)` slumpar innehåll och lösning,
  lägger till sanna ledtrådar (blandade typer) tills lösningen är entydig, stryker onödiga och kräver sedan att fallet
  går att lösa steg för steg (`losSteg`): varje runda används en ledtråd i taget med det man vet, plus vanlig
  rutnätslogik, i minst tre rundor. Det är knepigare än paketen 24 december (576 möjligheter).
- `hint` använder samma steg från spelarens egna markeringar.
- Testerna ligger i projektmappen `vanner/vecka/fallet/tester/` (`node e2e.js` från repots rot): 100 fall
  (entydiga, stegvis lösbara, lösbara med bara hints), veckans fall och sidan i Chromium.

## Hemligt

Veckans fall står förvrängt i `VECKANS` (`Hemlig.las`, `js/hemlig.js`) och skapades av `valj-veckans.js` med ett
hemligt slumpat frö som inte sparas, så inte heller Claude vet vilket fall det blev. Provsidan öppnar övningen,
veckans fall nås bara med `?vecka=1`. Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa
bara övningsfall på skärmdumpar. Nytt veckofall: `node vecka/spel/fallet/valj-veckans.js`.
