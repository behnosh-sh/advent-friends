# Word Wheel / Ordhjulet (vännernas veckokalender 2027, Q2 vecka 10, lördag 5 juni)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla och inget script än.

- Sju bokstäver i ett hjul: en i mitten och sex runt om. Bokstäverna kommer från ett vanligt ord på sju olika bokstäver.
- Bilda ord genom att trycka på bokstäverna (eller skriva på tangentbordet) och Enter. Delete tar bort sista bokstaven,
  Shuffle blandar de sex yttre (mellanslag på datorn), Escape tömmer ordet.
- Regler: minst 3 bokstäver, mittenbokstaven måste vara med, varje bokstav högst en gång per ord.
- 3 minuter. Bokstäverna syns först när man trycker Start.
- Poäng: 3 bokstäver 1, 4 = 2, 5 = 3, 6 = 5, alla sju ("Full wheel!") 10. Fel ord kostar inget.
  Jämförbart värde: poäng·1000 + antal ord (vid lika poäng vinner flest ord).
- Slutrutan: poäng, antal ord, hur många av hjulets vanliga ord man hittade, ordet eller orden med alla sju
  bokstäverna och de vanliga ord man missade (längst först).
- Veckans hjul: frö `ordhjulet-<lördagens datum>` (veckan lördag–fredag, telefonens datum) väljer ett av hjulen
  i `hjul.js`. Bara första rundan räknas. Practice ger ett slumpat hjul, aldrig veckans.
- Sparas i telefonen med prefixet `friends:` (`ordhjulet:<lördagens datum>`) efter varje ord. Laddas sidan om mitt
  i rundan fortsätter den med samma ord och klocka.
- Paus: lämnar man sidan stannar klockan och pausrutan täcker hjulet, även efter omladdning (`Advent.pausKlocka`).
- Fungerar i Mästarprovet (`?prov=1`): övning, och varje runda rapporteras med `Advent.Prov.runda`.
- Kvartalets tema som i Tornet (`?kvartal=1–4`).

## Ordlistan och hjulen

`valj-hjul.py` bygger `ord.js` och `hjul.js` (ändra inte dem för hand):

    python3 valj-hjul.py enable1.txt node_modules/wordlist-english

- Godkända ord: ENABLE (public domain) och SCOWL nivå 10–50 (npm-paketet wordlist-english, licens i
  `SCOWL-Copyright.txt`), 3–7 bokstäver utan upprepade bokstäver. Stötande ord och svordomar tas bort (listan i skriptet).
- Vanliga ord: SCOWL nivå 10–35. Bara de visas som missade och räknas när hjulen väljs.
- Hjulen: ett mycket vanligt ord (SCOWL 10–20) på sju olika bokstäver och en mittenbokstav som ger 25–50 vanliga
  ord och högst 110 godkända. 1 713 hjul, blandade med ett fast frö.

Logiken ligger i `ordhjulet.js` (`window.Ordhjulet`, eller `require` i node med `skapa(ORD, HJUL)`).
