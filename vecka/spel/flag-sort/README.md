# Flag Sort / Flaggsorteringen (vännernas veckokalender 2027, Q1 vecka 9, lördag 27 februari)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.
Ersätter länkveckan Flagle (kräver konto). Planen: projektmappen `vanner/vecka/flag-sort-plan.md`.

- Tre omgångar, var och en med sex flaggor och en egen kategori: norr–söder och väst–öst (huvudstaden),
  folkmängd, yta, högsta berg, befolkningstäthet. Landets namn syns inte förrän man har låst (Behnosh 2026-12-27), man ska känna igen flaggan.
- Dra flaggorna i ordning, eller tryck på två för att byta plats (piltangenter flyttar den valda på datorn).
  **Lock in** visar rätt ordning med de riktiga talen och poängen per flagga.
- 2 poäng för rätt plats, 1 för en plats fel. Max 36. Flest poäng vinner, sedan lägst tid. Klockan går bara medan
  man sorterar. Jämförbart värde `FlagSort.varde(summa, ms)` (lägre är bättre).
- Medaljer (gissade): guld ≥ 30, silver ≥ 24, brons ≥ 18. Ändras i `GULD`, `SILVER`, `BRONS` i index.html.
- Startskärm med reglerna (öppna tills man tryckt Start en gång, `friends:flag-sort:regler-sedda`).
- Practice: slumpade omgångar, före och efter veckans men inte mitt i.
- Sparas i telefonen (`friends:flag-sort:<lördagens datum>`) efter varje flytt. Omladdning fortsätter där man var.
- Mästarprovet (`?prov=1` i en ram): övning, `Advent.Prov.runda(poäng)` när alla tre är klara.
- Kvartalets tema (`?kvartal=1–4`).
- Testerna ligger i projektmappen `vanner/vecka/flag-sort/tester/` (`node e2e.js` från repots rot).

## Data

`lander.js`: 79 länder med huvudstad (lat/lon), folkmängd (FN 2024, avrundad, miljoner), yta (paketet world-countries)
och högsta berg. Omstridda eller osäkra tal är utelämnade, så landet används inte i den kategorin.
Länderna i en omgång ligger tillräckligt långt isär (4° latitud, 10° longitud, 400 m, eller 30 % i folk/yta/täthet).
Flaggorna i `flaggor/` kommer från flag-icons 7.10 (MIT, se `flaggor/LICENSE`).

## Hemligt

Veckans tre omgångar valdes med `node vecka/spel/flag-sort/valj-veckans.js` (hemlig slump) och står förvrängda i
`flag-sort.js` (`Hemlig.las`). Ingen, inte heller Claude, har sett dem. Veckans omgång nås bara med `?vecka=1`.
Behnosh tävlar själv: skicka henne aldrig en länk med `?vecka=1`, och visa bara övningsrundor på skärmdumpar.
