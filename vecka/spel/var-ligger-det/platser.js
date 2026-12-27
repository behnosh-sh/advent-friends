// Var ligger det? (Where Is It?): sevärdheterna, avstånden och ledtrådens cirkel, utan något som ritar.
// Laddas av index.html och av skripten och testerna (node).
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var ANTAL = 5;   // platser per omgång

  // Avståndet längs jordytan i km (haversine).
  function avstand(lat1, lon1, lat2, lon2) {
    var r = Math.PI / 180, dLat = (lat2 - lat1) * r, dLon = (lon2 - lon1) * r;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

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

  // Ledtråden: en cirkel ungefär lika stor som en världsdel som platsen ligger någonstans inuti.
  // Mitten flyttas en slumpad bit (högst 60 % av radien) åt ett slumpat håll från platsen. Slumpen kommer från platsens
  // namn och läge, så cirkeln blir likadan för alla och varje gång.
  var CIRKEL_KM = 2500;
  function ledtradsCirkel(pl) {
    var str = 'varligger-ledtrad-' + pl.namn + '-' + pl.lat + '-' + pl.lon, h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    var a = h >>> 0;
    function slump() { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    var r = Math.PI / 180, d = (0.25 + 0.35 * slump()) * CIRKEL_KM / 6371, riktning = slump() * 2 * Math.PI;
    var lat1 = pl.lat * r, lon1 = pl.lon * r;
    var lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(riktning));
    var lon2 = lon1 + Math.atan2(Math.sin(riktning) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
    return { lat: lat2 / r, lon: ((lon2 / r + 540) % 360) - 180, km: CIRKEL_KM };
  }

  // Övningssevärdheter i klartext. Behnosh får se dem. [namn, Wikipedia-sida (engelska), land, lat, lon, typ]
  // Läget är handskrivet (ett par km rätt räcker). Bilden är Wikipedia-sidans huvudbild och hämtas av telefonen.
  var OVNING = [
    ['Petra', 'Petra', 'Jordan', 30.329, 35.444, 'byggnad'],
    ['Uluru', 'Uluru', 'Australia', -25.345, 131.036, 'natur'],
    ['Machu Picchu', 'Machu Picchu', 'Peru', -13.163, -72.545, 'byggnad'],
    ['Angkor Wat', 'Angkor Wat', 'Cambodia', 13.412, 103.867, 'byggnad'],
    ['The Taj Mahal', 'Taj Mahal', 'India', 27.175, 78.042, 'byggnad'],
    ['Mount Everest', 'Mount Everest', 'Nepal and China', 27.988, 86.925, 'natur'],
    ['Niagara Falls', 'Niagara Falls', 'Canada and the United States', 43.08, -79.07, 'natur'],
    ['Victoria Falls', 'Victoria Falls', 'Zambia and Zimbabwe', -17.925, 25.857, 'natur'],
    ['The Grand Canyon', 'Grand Canyon', 'United States', 36.1, -112.1, 'natur'],
    ['Mount Fuji', 'Mount Fuji', 'Japan', 35.361, 138.727, 'natur'],
    ['Chichén Itzá', 'Chichen Itza', 'Mexico', 20.683, -88.569, 'byggnad'],
    ['Iguazu Falls', 'Iguazu Falls', 'Argentina and Brazil', -25.686, -54.444, 'natur'],
    ['Stonehenge', 'Stonehenge', 'United Kingdom', 51.179, -1.826, 'byggnad'],
    ['The Great Pyramid of Giza', 'Great Pyramid of Giza', 'Egypt', 29.979, 31.134, 'byggnad'],
    ['The moai of Easter Island', 'Moai', 'Chile', -27.125, -109.277, 'byggnad'],
    ['Christ the Redeemer', 'Christ the Redeemer (statue)', 'Brazil', -22.952, -43.211, 'byggnad'],
    ['The Colosseum', 'Colosseum', 'Italy', 41.890, 12.492, 'byggnad'],
    ['Sydney Opera House', 'Sydney Opera House', 'Australia', -33.857, 151.215, 'byggnad'],
    ['The Golden Gate Bridge', 'Golden Gate Bridge', 'United States', 37.820, -122.478, 'byggnad'],
    ['The Statue of Liberty', 'Statue of Liberty', 'United States', 40.689, -74.045, 'byggnad'],
    ['The Great Wall at Badaling', 'Badaling', 'China', 40.356, 116.020, 'byggnad'],
    ['Mont-Saint-Michel', 'Mont-Saint-Michel', 'France', 48.636, -1.511, 'byggnad'],
    ['Neuschwanstein Castle', 'Neuschwanstein Castle', 'Germany', 47.558, 10.750, 'byggnad'],
    ['Sagrada Família', 'Sagrada Família', 'Spain', 41.404, 2.174, 'byggnad'],
    ['The Acropolis', 'Acropolis of Athens', 'Greece', 37.971, 23.726, 'byggnad'],
    ['Hagia Sophia', 'Hagia Sophia', 'Turkey', 41.008, 28.980, 'byggnad'],
    ['Burj Khalifa', 'Burj Khalifa', 'United Arab Emirates', 25.197, 55.274, 'byggnad'],
    ['The Forbidden City', 'Forbidden City', 'China', 39.916, 116.397, 'byggnad'],
    ['Mount Kilimanjaro', 'Mount Kilimanjaro', 'Tanzania', -3.067, 37.356, 'natur'],
    ['Table Mountain', 'Table Mountain', 'South Africa', -33.963, 18.403, 'natur'],
    ['The Matterhorn', 'Matterhorn', 'Switzerland and Italy', 45.976, 7.658, 'natur'],
    ['Oia on Santorini', 'Oia, Greece', 'Greece', 36.462, 25.375, 'byggnad'],
    ['Moraine Lake', 'Moraine Lake', 'Canada', 51.322, -116.186, 'natur'],
    ['Monument Valley', 'Monument Valley', 'United States', 36.998, -110.098, 'natur'],
    ['Ha Long Bay', 'Hạ Long Bay', 'Vietnam', 20.91, 107.18, 'natur'],
    ['Borobudur', 'Borobudur', 'Indonesia', -7.608, 110.204, 'byggnad'],
    ['Bagan', 'Bagan', 'Myanmar', 21.172, 94.860, 'byggnad'],
    ['The Potala Palace', 'Potala Palace', 'China', 29.658, 91.117, 'byggnad'],
    ['Abu Simbel', 'Abu Simbel', 'Egypt', 22.337, 31.626, 'byggnad'],
    ['Salar de Uyuni', 'Salar de Uyuni', 'Bolivia', -20.134, -67.489, 'natur'],
    ['Perito Moreno Glacier', 'Perito Moreno Glacier', 'Argentina', -50.496, -73.137, 'natur'],
    ['Torres del Paine', 'Torres del Paine National Park', 'Chile', -50.94, -73.41, 'natur'],
    ['Milford Sound', 'Milford Sound', 'New Zealand', -44.641, 167.897, 'natur'],
    ['The Twelve Apostles', 'The Twelve Apostles (Victoria)', 'Australia', -38.665, 143.104, 'natur'],
    ['The Cliffs of Moher', 'Cliffs of Moher', 'Ireland', 52.972, -9.426, 'natur'],
    ['Geirangerfjord', 'Geirangerfjord', 'Norway', 62.11, 7.09, 'natur'],
    ['Old Faithful', 'Old Faithful', 'United States', 44.460, -110.828, 'natur'],
    ['Mount Rushmore', 'Mount Rushmore', 'United States', 43.879, -103.459, 'byggnad'],
    ['Teotihuacan', 'Teotihuacan', 'Mexico', 19.692, -98.844, 'byggnad'],
    ['Tikal', 'Tikal', 'Guatemala', 17.222, -89.623, 'byggnad'],
    ['Angel Falls', 'Angel Falls', 'Venezuela', 5.967, -62.535, 'natur'],
    ['Sossusvlei', 'Sossusvlei', 'Namibia', -24.73, 15.29, 'natur'],
    ['Pamukkale', 'Pamukkale', 'Turkey', 37.924, 29.123, 'natur'],
    ['Göreme', 'Göreme', 'Turkey', 38.643, 34.829, 'natur'],
    ['Saint Basil’s Cathedral', 'Saint Basil\'s Cathedral', 'Russia', 55.7525, 37.623, 'byggnad'],
    ['The Batu Caves', 'Batu Caves', 'Malaysia', 3.237, 101.684, 'byggnad'],
    ['Marina Bay Sands', 'Marina Bay Sands', 'Singapore', 1.283, 103.860, 'byggnad'],
    ['The Golden Temple', 'Golden Temple', 'India', 31.620, 74.876, 'byggnad'],
    ['Bora Bora', 'Bora Bora', 'French Polynesia', -16.5, -151.74, 'natur'],
    ['Sigiriya', 'Sigiriya', 'Sri Lanka', 7.957, 80.760, 'byggnad'],
    ['Fushimi Inari-taisha', 'Fushimi Inari-taisha', 'Japan', 34.967, 135.773, 'byggnad'],
    ['Zhangjiajie', 'Zhangjiajie National Forest Park', 'China', 29.32, 110.43, 'natur'],
    ['Hallstatt', 'Hallstatt', 'Austria', 47.562, 13.649, 'byggnad'],
    ['The Alhambra', 'Alhambra', 'Spain', 37.176, -3.588, 'byggnad']
  ].map(function (p) { return { namn: p[0], wiki: p[1], land: p[2], lat: p[3], lon: p[4], typ: p[5] }; });

  // Veckans fem sevärdheter [{ namn, wiki, land, lat, lon, typ }], valda i förväg med valj-platser.js (samma för alla).
  // Förvrängda, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TSSpSg4Z9N3Nvy9bEoqJn0YvCaQzUnwILz1KhkLq/fLcw0FlWRLN8hHMZ6zB4pxPL0NszfuxRU5jotcgK+bGGxPoWjTk+db2tzcZqx3AXIsafVmp24g3QAOS0f7J0MUE3Cm8EwXkWsUmTJtROXYVFTBWZd9hDv1xqeyFAXFWsYh45k93SIXBBsh/rBhc0tqURVqhvyBaANZVjCt8rJ0lc2Q8zbEVLaGYL/81nuIOEB37ye6DXJmCmfgFc0jCk41DEO0a80lPOIt9Mwyi91+iHxAHNOZTSjTRxKfI+ss1JtvaIjvf93zFylxgnkcPjjEvNV1+u3juFU4PPQ4MUXz1BoiAPOHWF262CcLiBhsb9UgfnKB5ZkOIAJcQOJgDpns/pgDXNrjaSPnVsczPWurzniHo0i0uU6mIgvahJzEqHkT0cdmB3jBQWfCKxMG/qvAU944bzlrpJdS7DYwII+hL80AuTfvEVv6D260nhoFMuc53DlSU/CnaXWLKiA+cEoZ0LZXuMp9W22DAJS2aIgoo0BxxXmA6mrte6s06FISVmcRe0s3ejqriVlT8Mk2dH5vEw5k3GT6PfeWLnMmlmCNDBpLhLYY89OuSdpf0s69t1/kBhVgDgFOjPUPI1voobFyL4bhVx8XXkvQX6CkR9y5vqEZ+R8Ac05iTd2JcrGMDGbO1psGHF1AelJ8b9p2Pu0y29g8jn62SLjS9vHbaPg=='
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
    ANTAL: ANTAL, OVNING: OVNING, avstand: avstand, normalisera: normalisera, storcirkel: storcirkel, ledtradsCirkel: ledtradsCirkel, CIRKEL_KM: CIRKEL_KM,
    ovningsomgang: ovningsomgang,
    veckans: function () { return VECKANS; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = P;
  else rot.VarLigger = P;
})(typeof window !== 'undefined' ? window : globalThis);
