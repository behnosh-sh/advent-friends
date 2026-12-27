// The Weekly Kerfuffle 2027: veckoresultat i samma ark och med samma koder som decemberns tavla
// (google/resultat.gs, fliken Veckor). Ladda efter gemensam.js, resultat.js och vecka/veckor.js:
//   <script src="../../../js/resultat.js?v=…"></script>
//   <script src="../../veckor.js?v=…"></script>
//   <script src="../../../js/vecka-resultat.js?v=1"></script>
//
// Ett veckospel gör så här:
//   Advent.Vecka.tavla(elem, vecka, { vidStatus, sparNyckel })   kodruta, låst tavla eller veckans tavla
//   Advent.Vecka.skicka({ vecka, spel, status: 'klar' | 'gav upp', varde, medalj, text })
// vecka är veckans lördag, t.ex. '2027-01-02'. varde är talet som tavlan sorteras på. Lägre är bättre,
// utom för veckor med hogre: true i vecka/veckor.js. Lika värde = delad plats.
// Enklast för ett spel (skickar själv, även efter inloggning eller om nätet var borta):
//   var vecka = Advent.Vecka.veckan('mappnamn');          // lördagens datum från ?vecka=…, annars spelets vecka i VECKOR
//   var koppling = Advent.Vecka.koppla({ elem, vecka, spel: 'Word Search', sparNyckel, resultat: function () {
//     return null | { status: 'klar' | 'gav upp', varde, medalj, text };   // veckans omgång, när den är slut
//   } });
//   koppling.klar();   // när veckans omgång just har tagit slut
// Spelet sparar sin omgång under sparNyckel (ett objekt). Där sätts skickad: true när arket har tagit emot den.
// Startsidan: Advent.Vecka.alla() -> { namn, spelare, veckor: { '2027-01-02': { harSpelat, antal, spelade,
//   rader (bara om man själv har spelat), placering: [{ spelare, plats, medalj }] } } }
(function () {
  var R = Advent.Resultat;
  var monterade = [];

  function info(vecka) {
    return (window.VECKOR || []).filter(function (v) { return v.datum === vecka; })[0] || null;
  }
  function lagreArBattre(vecka) { var v = info(vecka); return !(v && v.hogre); }

  function hamta(vecka) { return R.anrop('vecka-hamta', { vecka: vecka }); }
  function alla() {
    var lagre = {};
    (window.VECKOR || []).forEach(function (v) { lagre[v.datum] = !v.hogre; });
    return R.anrop('vecka-alla', { lagre: lagre });
  }
  function skicka(resultat) {
    return R.anrop('vecka-skicka', resultat).then(function (svar) {
      monterade.forEach(function (m) { if (m.vecka === resultat.vecka) rita(m, svar); });
      return svar;
    });
  }

  // Klara först (bäst först), sedan de som gett upp, sedan de som inte spelat.
  function ordna(vecka, data, spelare) {
    var lagre = lagreArBattre(vecka);
    var rader = (data.rader || []).slice();
    var klara = rader.filter(function (r) { return r.status === 'klar'; })
      .sort(function (a, b) { return lagre ? a.varde - b.varde : b.varde - a.varde; });
    var gavUpp = rader.filter(function (r) { return r.status !== 'klar'; });
    var spelat = rader.map(function (r) { return r.spelare; });
    var ej = (spelare || []).filter(function (n) { return spelat.indexOf(n) === -1; })
      .map(function (n) { return { spelare: n, status: 'ej' }; });
    var plats = 0, forra = null;
    klara.forEach(function (r, i) { if (r.varde !== forra) plats = i + 1; forra = r.varde; r.plats = plats; });
    return klara.concat(gavUpp, ej);
  }

  function el(tagg, klass, text) {
    var e = document.createElement(tagg);
    if (klass) e.className = klass;
    if (text != null) e.textContent = text;
    return e;
  }

  // Veckans rader i en lista. Används i spelen och på startsidan (Past weeks).
  function ritaRader(lista, vecka, data, spelare, jag) {
    lista.textContent = '';
    var rader = ordna(vecka, data, spelare);
    lista.classList.toggle('utan-medalj', !rader.some(function (r) { return r.medalj; }));
    rader.forEach(function (r) {
      var rad = el('li', 'tavla-rad' + (r.spelare === jag ? ' jag' : '') + (r.status === 'ej' ? ' vantar' : ''));
      rad.appendChild(el('span', 'plats', r.plats ? String(r.plats) : ''));
      rad.appendChild(r.status === 'ej' ? el('span', 'medalj') : R.medaljBricka(r.status === 'klar' ? r.medalj : ''));
      rad.appendChild(el('span', 'vem', r.spelare));
      rad.appendChild(el('span', 'hur', r.status === 'ej' ? 'not yet' : r.status === 'klar' ? r.text : 'gave up'));
      lista.appendChild(rad);
    });
  }

  function ritaLast(ruta, data, spelare) {
    var totalt = (spelare || []).length || data.antal;
    ruta.appendChild(el('p', 'tavla-info', data.antal + ' of ' + totalt + ' have played. Send your result to see everyone else’s.'));
  }

  // Kodrutan (samma kod som i decemberkalendern). vidare() anropas när telefonen är inloggad.
  function kodruta(ruta, vidare) {
    ruta.textContent = '';
    ruta.appendChild(el('p', 'tavla-info', 'Enter your personal code (the same as in the Advent calendar) and this phone will remember you.'));
    var form = el('form', 'tavla-kod');
    var id = 'kod-' + Math.random().toString(36).slice(2, 8);
    var etikett = el('label', null, 'Your code'); etikett.htmlFor = id;
    var inm = el('input'); inm.id = id; inm.type = 'password'; inm.inputMode = 'numeric'; inm.autocomplete = 'off'; inm.maxLength = 4;
    var knapp = el('button', 'knapp', 'Save'); knapp.type = 'submit';
    var fel = el('p', 'tavla-fel');
    form.appendChild(etikett); form.appendChild(inm); form.appendChild(knapp);
    ruta.appendChild(form); ruta.appendChild(fel);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inm.value.trim();
      if (!v) return;
      if (!/^\d{4}$/.test(v)) { fel.textContent = 'The code should be 4 digits.'; return; }
      knapp.disabled = true; fel.textContent = '';
      R.loggaIn(v).then(vidare, function (f) { knapp.disabled = false; fel.textContent = f.message; });
    });
  }

  // Telefonen säger att veckans resultat är skickat men arket säger att man inte har spelat:
  // raden har tagits bort ur arket. Då töms spelets sparade omgång och sidan laddas om.
  function borttaget(m, data) {
    if (!m.sparNycklar.length || !data || data.harSpelat) return false;
    var skickat = m.sparNycklar.some(function (k) { var v = Advent.lasa(k, null); return v && v.skickad; });
    if (!skickat) return false;
    m.sparNycklar.forEach(function (k) { Advent.spara(k, null); });
    location.reload();
    return true;
  }

  function rita(m, svar) {
    if (borttaget(m, svar.vecka)) return;
    m.innehall.textContent = '';
    if (svar.vecka.harSpelat) {
      var lista = el('ol', 'tavla-lista');
      ritaRader(lista, m.vecka, svar.vecka, svar.spelare, svar.namn);
      m.innehall.appendChild(lista);
    } else {
      ritaLast(m.innehall, svar.vecka, svar.spelare);
    }
    if (m.vidStatus) m.vidStatus(svar.vecka, svar);
  }

  function ladda(m) {
    if (!R.arInkopplad()) {
      m.innehall.textContent = '';
      m.innehall.appendChild(el('p', 'tavla-info', 'The scoreboard isn’t connected yet.'));
      if (m.vidStatus) m.vidStatus(null);
      return;
    }
    if (!R.kod()) {
      kodruta(m.innehall, function () { ladda(m); });
      if (m.vidStatus) m.vidStatus(null);
      return;
    }
    m.innehall.textContent = '';
    m.innehall.appendChild(el('p', 'tavla-info', 'Loading…'));
    hamta(m.vecka).then(function (svar) { rita(m, svar); }, function (fel) {
      if (!R.kod()) { kodruta(m.innehall, function () { ladda(m); }); return; }
      m.innehall.textContent = '';
      m.innehall.appendChild(el('p', 'tavla-fel', fel.message));
    });
  }

  function tavla(elem, vecka, val) {
    elem.classList.add('tavla', 'kort');
    elem.textContent = '';
    elem.appendChild(el('h2', null, 'This week’s board'));
    var innehall = el('div');
    elem.appendChild(innehall);
    var nycklar = val && val.sparNyckel;
    var m = { vecka: vecka, innehall: innehall, vidStatus: val && val.vidStatus, sparNycklar: nycklar ? [].concat(nycklar) : [] };
    monterade.push(m);
    ladda(m);
    return m;
  }

  // Årets tabell: flest vunna veckor, sedan flest guld, silver, brons (som decemberns prisutdelning).
  // Delad förstaplats ger vinst till alla. Spelade = veckor man har skickat (även "gave up").
  function stallning(svar) {
    var st = {};
    (svar.spelare || []).forEach(function (n) { st[n] = { namn: n, vann: 0, guld: 0, silver: 0, brons: 0, spelade: 0 }; });
    Object.keys(svar.veckor || {}).forEach(function (v) {
      var d = svar.veckor[v];
      (d.spelade || []).forEach(function (n) { if (st[n]) st[n].spelade++; });
      (d.placering || []).forEach(function (p) {
        var x = st[p.spelare];
        if (!x) return;
        if (p.plats === 1) x.vann++;
        if (p.medalj && x[p.medalj] != null) x[p.medalj]++;
      });
    });
    function jamfor(a, b) { return (b.vann - a.vann) || (b.guld - a.guld) || (b.silver - a.silver) || (b.brons - a.brons); }
    var lista = Object.keys(st).map(function (k) { return st[k]; })
      .sort(function (a, b) { return jamfor(a, b) || (b.spelade - a.spelade) || a.namn.localeCompare(b.namn, 'en'); });
    lista.forEach(function (p, i) { p.plats = (i > 0 && jamfor(lista[i - 1], p) === 0) ? lista[i - 1].plats : i + 1; });
    return lista;
  }

  // Veckans lördag för ett spel: ?vecka=ÅÅÅÅ-MM-DD om den veckan har det här spelet, annars den senaste
  // veckan med spelet som har börjat (eller den första, om ingen har börjat). ?vecka=1 ger alltså spelets vecka.
  function veckan(spel, nu) {
    var mina = (window.VECKOR || []).filter(function (v) { return v.spel === spel; });
    var m = /[?&]vecka=(\d{4}-\d{2}-\d{2})(&|$)/.exec(location.search);
    if (m && mina.some(function (v) { return v.datum === m[1]; })) return m[1];
    nu = nu || new Date();
    var idag = nu.getFullYear() + '-' + String(nu.getMonth() + 1).padStart(2, '0') + '-' + String(nu.getDate()).padStart(2, '0');
    var borjat = mina.filter(function (v) { return v.datum <= idag; });
    return (borjat.length ? borjat[borjat.length - 1] : mina[0] || {}).datum || null;
  }

  function koppla(val) {
    var skickar = false;
    function sparat() { return Advent.lasa(val.sparNyckel, null); }
    function forsok() {
      var res = val.resultat();
      var s = sparat();
      if (!res || skickar || (s && s.skickad) || !R.kod() || !R.arInkopplad()) return;
      skickar = true;
      skicka({ vecka: val.vecka, spel: val.spel, status: res.status, varde: res.varde, medalj: res.medalj || '', text: res.text || '' })
        .then(function () {
          var s2 = sparat();
          if (s2 && typeof s2 === 'object') { s2.skickad = true; Advent.spara(val.sparNyckel, s2); }
          if (val.vidSkickat) val.vidSkickat();
        }, function () { /* tavlan visar felet; nästa gång sidan öppnas försöker den igen */ })
        .then(function () { skickar = false; });
    }
    var m = tavla(val.elem, val.vecka, {
      sparNyckel: val.sparNyckel,
      vidStatus: function (data, svar) {
        // Inte skickat än (t.ex. utan nät, eller nyss inloggad): skicka nu.
        if (data && !data.harSpelat) forsok();
        if (val.vidStatus) val.vidStatus(data, svar);
      }
    });
    return { klar: function () { var s = sparat(); if (s && s.skickad) return; if (R.kod()) forsok(); else ladda(m); }, montering: m };
  }

  Advent.Vecka = {
    veckan: veckan, koppla: koppla,
    hamta: hamta, alla: alla, skicka: skicka, tavla: tavla, ordna: ordna, ritaRader: ritaRader,
    kodruta: kodruta, stallning: stallning, lagreArBattre: lagreArBattre
  };
})();
