# Ice Fishing / Isfiske (vännernas veckokalender 2027, Q4)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Sjön från sidan på en canvas. Kroken hänger i vaket. Tryck på sjön, knappen, mellanslag, Enter eller pil ner
  så sjunker kroken rakt ner och fastnar i första fisken den möter, annars når den botten. Sedan vevas den upp,
  och man kan släppa igen först när den är tillbaka i vaket.
- Fem arter på fem djup, grundast först: mört, abborre, sik, gös, gädda. Grunda fiskar är små, snabba och vevas upp
  fort; djupa är stora, långsamma och tar längre tid. Två stövlar driver sakta förbi och räknas inte.
- 30 sekunder. En fisk som sitter på kroken när tiden tar slut räknas. Flest fiskar vinner, vid lika tyngst fångst.
- Tre försök på veckans sjö, det bästa räknas. Practice ger en ny slumpad sjö som inte räknas.
- Veckans sjö: samma för alla, frö `isfiske-<lördagens datum>` (veckan lördag–fredag, telefonens datum).
- Fasta steg på 1/120 s i `isfiske.js` (`window.Isfiske`, eller `require` i node). Trycken sparas som stegnummer,
  så ett försök kan spelas upp igen exakt.
- Sparas i telefonen med prefixet `friends:` (`isfiske:<lördagens datum>`): färdiga försök och det pågående
  försökets tryck. Laddar man om mitt i ett försök tar det slut där (med fångsten fram till dess).
- Lämnar man sidan stannar klockan och pausrutan visas (`Advent.pausKlocka`, `Advent.klockaNu`).
- En dator som alltid släpper perfekt fick median 17 fiskar på 40 sjöar (13–21); med ±0,2 s darr 15, och om den
  bara tar de tre djupaste arterna 10. Konstanter överst i `isfiske.js`.
- Kvartalets tema (vanner/vecka/tema.md) som i Curling, `?kvartal=1–4` för test. Vattnet och fiskarna har egna
  färger, mössan och pirken följer `--accent`.
