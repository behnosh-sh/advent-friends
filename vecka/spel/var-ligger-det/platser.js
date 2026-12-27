// Var ligger det? (Where Is It?): platserna, kartprojektionen och avstånden, utan något som ritar.
// Laddas av index.html och av skripten och testerna (node).
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var ANTAL = 5;   // platser per omgång

  // Millers projektion i "grader": x = longitud + 180 (0–360), y = 0 vid 84° N och växer söderut till 57° S.
  var NORR = 84, SODER = -57;
  function miller(lat) { return 180 / Math.PI * 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)); }
  var TOPP = miller(NORR), HOJD = TOPP - miller(SODER), BREDD = 360;
  function projicera(lat, lon) { return [lon + 180, TOPP - miller(lat)]; }
  function tillbaka(x, y) {
    var m = (TOPP - y) * Math.PI / 180 / 1.25;
    return [(2.5 * Math.atan(Math.exp(m)) - 0.625 * Math.PI) * 180 / Math.PI, x - 180];
  }

  // Avståndet längs jordytan i km (haversine).
  function avstand(lat1, lon1, lat2, lon2) {
    var r = Math.PI / 180, dLat = (lat2 - lat1) * r, dLon = (lon2 - lon1) * r;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  // Världsdelen till ledtråden. kod är GeoNames kontinentkod för landet (EU, AS, AF, NA, SA, OC).
  // Världsdelen följer landet som visas i facit (Påskön är Sydamerika eftersom den tillhör Chile, Hawaii Nordamerika).
  // Undantag där landet ligger i två världsdelar: Ryssland öster om Ural räknas till Asien, Istanbul till Europa,
  // och europeiska länders delar i Amerika (Franska Guyana, Karibien) till Amerika.
  var VARLDSDELAR = { EU: 'Europe', AS: 'Asia', AF: 'Africa', NA: 'North America', SA: 'South America', OC: 'Oceania' };
  function varldsdel(kod, lat, lon) {
    if (kod === 'EU' && lon > 60) kod = 'AS';
    if (kod === 'EU' && lon < -35) kod = lat < 12 && lon > -60 ? 'SA' : 'NA';   // Franska Guyana och Karibien
    if (kod === 'AS' && lon < 29.1 && lat > 35) kod = 'EU';
    return VARLDSDELAR[kod];
  }
  var OVNINGSLAND = {
    'Japan': 'AS', 'Egypt': 'AF', 'Argentina': 'SA', 'Canada': 'NA', 'Australia': 'OC', 'India': 'AS', 'Turkey': 'AS',
    'Mexico': 'NA', 'Kenya': 'AF', 'Peru': 'SA', 'Thailand': 'AS', 'Iceland': 'EU', 'South Africa': 'AF', 'Russia': 'EU',
    'South Korea': 'AS', 'Brazil': 'SA', 'Spain': 'EU', 'Nigeria': 'AF', 'United States': 'NA', 'Indonesia': 'AS',
    'Iran': 'AS', 'Greece': 'EU', 'Singapore': 'AS', 'Morocco': 'AF', 'New Zealand': 'OC', 'United Arab Emirates': 'AS',
    'Cuba': 'NA', 'Italy': 'EU', 'China': 'AS', 'Chile': 'SA', 'Finland': 'EU', 'Ethiopia': 'AF', 'Philippines': 'AS',
    'Portugal': 'EU', 'Nepal': 'AS', 'Colombia': 'SA', 'Ireland': 'EU', 'Senegal': 'AF', 'Mongolia': 'AS',
    'Nepal and China': 'AS', 'Canada and the United States': 'NA', 'Tanzania': 'AF', 'Zambia and Zimbabwe': 'AF',
    'Jordan': 'AS', 'Cambodia': 'AS', 'Ecuador': 'SA', 'Argentina and Brazil': 'SA', 'United Kingdom': 'EU', 'Norway': 'EU'
  };

  // n + 1 punkter [lat, lon] längs storcirkeln (kortaste vägen) mellan två platser.
  function storcirkel(lat1, lon1, lat2, lon2, n) {
    var r = Math.PI / 180;
    function vek(lat, lon) { return [Math.cos(lat * r) * Math.cos(lon * r), Math.cos(lat * r) * Math.sin(lon * r), Math.sin(lat * r)]; }
    var a = vek(lat1, lon1), b = vek(lat2, lon2);
    var d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))), ut = [];
    for (var i = 0; i <= n; i++) {
      var t = i / n, fa = d < 1e-9 ? 1 - t : Math.sin((1 - t) * d) / Math.sin(d), fb = d < 1e-9 ? t : Math.sin(t * d) / Math.sin(d);
      var x = fa * a[0] + fb * b[0], y = fa * a[1] + fb * b[1], z = fa * a[2] + fb * b[2];
      ut.push([Math.atan2(z, Math.hypot(x, y)) / r, Math.atan2(y, x) / r]);
    }
    return ut;
  }

  // Övningsplatser i klartext. Behnosh får se dem. Städernas läge kommer från GeoNames (geonamescache 3.0.2),
  // de andra är handskrivna. typ: stad, natur eller byggnad (ger ikonen).
  var OVNING = [
    ['Tokyo', 'Japan', 35.69, 139.69, 'stad'], ['Cairo', 'Egypt', 30.06, 31.25, 'stad'],
    ['Buenos Aires', 'Argentina', -34.61, -58.38, 'stad'], ['Toronto', 'Canada', 43.71, -79.4, 'stad'],
    ['Sydney', 'Australia', -33.87, 151.21, 'stad'], ['Mumbai', 'India', 19.07, 72.88, 'stad'],
    ['Istanbul', 'Turkey', 41.01, 28.95, 'stad'], ['Mexico City', 'Mexico', 19.43, -99.13, 'stad'],
    ['Nairobi', 'Kenya', -1.28, 36.82, 'stad'], ['Lima', 'Peru', -12.04, -77.03, 'stad'],
    ['Bangkok', 'Thailand', 13.75, 100.5, 'stad'], ['Reykjavik', 'Iceland', 64.14, -21.9, 'stad'],
    ['Cape Town', 'South Africa', -33.93, 18.42, 'stad'], ['Moscow', 'Russia', 55.75, 37.62, 'stad'],
    ['Seoul', 'South Korea', 37.57, 126.98, 'stad'], ['Rio de Janeiro', 'Brazil', -22.91, -43.18, 'stad'],
    ['Madrid', 'Spain', 40.42, -3.7, 'stad'], ['Lagos', 'Nigeria', 6.45, 3.39, 'stad'],
    ['Chicago', 'United States', 41.85, -87.65, 'stad'], ['Jakarta', 'Indonesia', -6.21, 106.85, 'stad'],
    ['Tehran', 'Iran', 35.69, 51.42, 'stad'], ['Athens', 'Greece', 37.98, 23.73, 'stad'],
    ['Vancouver', 'Canada', 49.25, -123.12, 'stad'], ['Singapore', 'Singapore', 1.29, 103.85, 'stad'],
    ['Casablanca', 'Morocco', 33.59, -7.61, 'stad'], ['Auckland', 'New Zealand', -36.85, 174.76, 'stad'],
    ['Dubai', 'United Arab Emirates', 25.08, 55.31, 'stad'], ['Havana', 'Cuba', 23.13, -82.38, 'stad'],
    ['Rome', 'Italy', 41.89, 12.51, 'stad'], ['Beijing', 'China', 39.91, 116.4, 'stad'],
    ['Anchorage', 'United States', 61.22, -149.9, 'stad'], ['Santiago', 'Chile', -33.46, -70.65, 'stad'],
    ['Helsinki', 'Finland', 60.17, 24.94, 'stad'], ['Addis Ababa', 'Ethiopia', 9.02, 38.75, 'stad'],
    ['Manila', 'Philippines', 14.6, 120.98, 'stad'], ['Lisbon', 'Portugal', 38.73, -9.15, 'stad'],
    ['Kathmandu', 'Nepal', 27.7, 85.32, 'stad'], ['Bogotá', 'Colombia', 4.61, -74.08, 'stad'],
    ['Dublin', 'Ireland', 53.33, -6.25, 'stad'], ['Perth', 'Australia', -31.95, 115.86, 'stad'],
    ['Vladivostok', 'Russia', 43.11, 131.87, 'stad'], ['Dakar', 'Senegal', 14.69, -17.44, 'stad'],
    ['Honolulu', 'United States', 21.31, -157.86, 'stad'], ['Ulaanbaatar', 'Mongolia', 47.91, 106.88, 'stad'],
    ['Mount Everest', 'Nepal and China', 27.99, 86.93, 'natur'], ['Machu Picchu', 'Peru', -13.16, -72.55, 'byggnad'],
    ['Uluru', 'Australia', -25.34, 131.04, 'natur'], ['Niagara Falls', 'Canada and the United States', 43.08, -79.07, 'natur'],
    ['Mount Kilimanjaro', 'Tanzania', -3.07, 37.36, 'natur'], ['Victoria Falls', 'Zambia and Zimbabwe', -17.92, 25.86, 'natur'],
    ['The Grand Canyon', 'United States', 36.1, -112.1, 'natur'], ['Easter Island', 'Chile', -27.11, -109.35, 'natur'],
    ['Petra', 'Jordan', 30.33, 35.44, 'byggnad'], ['Angkor Wat', 'Cambodia', 13.41, 103.87, 'byggnad'],
    ['The Taj Mahal', 'India', 27.18, 78.04, 'byggnad'], ['The Galápagos Islands', 'Ecuador', -0.6, -90.5, 'natur'],
    ['Mount Fuji', 'Japan', 35.36, 138.73, 'natur'], ['Chichén Itzá', 'Mexico', 20.68, -88.57, 'byggnad'],
    ['Iguazu Falls', 'Argentina and Brazil', -25.69, -54.44, 'natur'], ['Stonehenge', 'United Kingdom', 51.18, -1.83, 'byggnad'],
    ['Svalbard', 'Norway', 78.22, 15.65, 'natur'], ['The Great Pyramid of Giza', 'Egypt', 29.98, 31.13, 'byggnad']
  ].map(function (p) { return { namn: p[0], land: p[1], lat: p[2], lon: p[3], typ: p[4], del: varldsdel(OVNINGSLAND[p[1]], p[2], p[3]) }; });

  // Veckans fem platser [{ namn, land, lat, lon, typ, del }], valda i förväg med valj-platser.js (samma för alla).
  // Förvrängda, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpSg4Z9N3Nvz5UC4TbqgVoX7szUn8IOT1pmlvourHcvwJ7V0a7qUmBOvSdqZwPYkEvmayhUVQU5oAgM/jGDRP3TyGi4cjj/WZMuwvAcZcdPkHszt0mGFHTnaiKgqNfjGugB0LZWs1lUNoINzoYGTAQfccFM+9389+CHnUGvel16UI6HIrbCock61MSh5bwFhrwsUAEWpFT1Rg/+MY5aSd0zfFWJ6DWN+dZvukVGxf7yb+NS9qY2q9GY0XO6cEOVeAR8h4SZslxKR/itEW/TQgfVP1AVSjNh/qi4Jo0ZZqWbGCJnS+RigQ2iQ5Bwh8mYgZxpnSsTwlEa01eOy+yB4qEeKaWFUu0EIH6CHgR5k8Y37gmB13SB5USdJYb6E4q91eHbv+DXODb/8HOUOrzkVmrj2trBOnDl639J2dpBAe6KZ+Rjz5HFPDJk56ppvx2s8lP8EOqcYLyH9g+ML8UtFMqWPvSVsaJ1aVr1cIprYNiWB2GsQSZEjPjngWAEP4/NZ3jN94N2xmMIDiRIghZmyJzSHp32fkYpu4hWtfWxYtOyt6ezbKvAlv3KlWLBoiagNVhWmObfunR0Z+kk3EcEMutIpMk6OuEdqTwu+R3p98D0gBJ13ulMRObl8xrdWg='
    // VECKANS-SLUT
  );

  function normalisera(namn) { return namn.toLowerCase().replace(/^the /, '').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  // Fem slumpade övningsplatser, inte samma som förra omgången om det går.
  function ovningsomgang(slump, forra) {
    var kvar = OVNING.filter(function (p) { return !forra || forra.indexOf(p.namn) === -1; });
    if (kvar.length < ANTAL) kvar = OVNING.slice();
    var ut = [];
    while (ut.length < ANTAL) ut.push(kvar.splice(Math.floor(slump() * kvar.length), 1)[0]);
    return ut;
  }

  var P = {
    ANTAL: ANTAL, BREDD: BREDD, HOJD: HOJD, NORR: NORR, SODER: SODER, OVNING: OVNING,
    projicera: projicera, tillbaka: tillbaka, avstand: avstand, normalisera: normalisera, varldsdel: varldsdel, storcirkel: storcirkel,
    ovningsomgang: ovningsomgang,
    veckans: function () { return VECKANS; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = P;
  else rot.VarLigger = P;
})(typeof window !== 'undefined' ? window : globalThis);
