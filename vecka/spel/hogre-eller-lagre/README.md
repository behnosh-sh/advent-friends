# Higher or Lower (vännernas veckokalender 2027)

Fristående provsida, inte länkad från decemberkalendern. Ingen resultattavla än.

- `index.html` utan parametrar: välj kategori. `?kategori=cities|animals|heights|countries` spelar den kategorin.
- En kategori per kvartal: Q1 städer, Q2 djur, Q3 höjder, Q4 länders yta.
- Korten ligger i `kort/<id>.js`. Städer och länder kommer från GeoNames (paketet geonamescache 3.0.2),
  djur och höjder är handskrivna och avrundade. `minKvot` säger hur lika två kort i rad får vara.
- Dagens runda: samma kortföljd för alla, frö `hogre-eller-lagre-<kategori>-<ÅÅÅÅ-MM-DD>` (telefonens datum).
  Första rundan sparas och räknas; efter den kan man öva med slumpade följder.
- Skillnaden mellan korten är stor i början och krymper efter 3, 7 och 12 rätt.
- Sparas i telefonen med prefixet `friends:` (`hogre:<kategori>:<datum>` och `hogre:<kategori>:basta`).
