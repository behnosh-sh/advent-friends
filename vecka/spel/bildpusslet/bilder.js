// Bildpusslets bilder (Picture Swap). Skrivs av forbered-bilder.py, ändra inte för hand.
// Behnoshs egna foton, beskurna till 720×720. Veckans filer ligger blandade (se README).
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var B = {
    // Veckans tre bilder, samma för alla: 4×4, 5×5, 6×6. { id, fil, n, start, foto }
    veckans: Hemlig.las('TSSpTQtWoN2TqkcIBdeL5wUiFLtwBjlIanNZilusvaGS9w1zAQqr9kiWfr3Ip5JBYw03l7OxDBhAuNZ2cNPWGwSoCnXq8tftqDMMoR3WHNVFc1S90Yo1QhyO37yckcsH0nr3KR+mQINtVZUQOS1BTj0WPt8LRehw5ZzWVXZN/a98+hl6T8uJCYoj8RIcida4XE7rs1BdVIkSgEputoU4aWQqtOxCb/eKOexL071WXkWux/CNBNTHl/UEc03Al4FDBK1HqUdHOpBiNBG/5gfqVx4EOrseDm2byuvTrdhia4OYMTOgwjnbmkNhnBhBn0IrIwtptXa7GkwKPQ4Me3z8EJuXM+bTW0v8TZGjSQ5CukwL2bh3CUjSU8JTOMdVq2g/pgC9MaPORuDOv5GRGPnxnyrm0CwpSbSd2r7oKTk8XBesNpiPkSsHSrLZn4Ouo/5zrccJux+8Z5GqUpVndLEKoxt+BvXYWLrfnPcxkJI//J4qVkDW8F+XGiiDzl7JApt6ctiyZuARpA=='),
    // Övning, före eller efter veckans runda. Hela filer, blandas i telefonen.
    ovning: [
      {
        "id": "688b78",
        "fil": "bilder/bild-688b78.jpg"
      },
      {
        "id": "b805b8",
        "fil": "bilder/bild-b805b8.jpg"
      },
      {
        "id": "b34153",
        "fil": "bilder/bild-b34153.jpg"
      },
      {
        "id": "fe70d6",
        "fil": "bilder/bild-fe70d6.jpg"
      },
      {
        "id": "66e2cc",
        "fil": "bilder/bild-66e2cc.jpg"
      },
      {
        "id": "0c53e8",
        "fil": "bilder/bild-0c53e8.jpg"
      },
      {
        "id": "9e9b17",
        "fil": "bilder/bild-9e9b17.jpg"
      },
      {
        "id": "d062d5",
        "fil": "bilder/bild-d062d5.jpg"
      },
      {
        "id": "fd7158",
        "fil": "bilder/bild-fd7158.jpg"
      },
      {
        "id": "40493c",
        "fil": "bilder/bild-40493c.jpg"
      },
      {
        "id": "c50a82",
        "fil": "bilder/bild-c50a82.jpg"
      },
      {
        "id": "da6062",
        "fil": "bilder/bild-da6062.jpg"
      },
      {
        "id": "44bde5",
        "fil": "bilder/bild-44bde5.jpg"
      },
      {
        "id": "c81711",
        "fil": "bilder/bild-c81711.jpg"
      },
      {
        "id": "2c4381",
        "fil": "bilder/bild-2c4381.jpg"
      },
      {
        "id": "95eed7",
        "fil": "bilder/bild-95eed7.jpg"
      },
      {
        "id": "bbe8ff",
        "fil": "bilder/bild-bbe8ff.jpg"
      },
      {
        "id": "8e63f2",
        "fil": "bilder/bild-8e63f2.jpg"
      },
      {
        "id": "155b5b",
        "fil": "bilder/bild-155b5b.jpg"
      },
      {
        "id": "a7a47a",
        "fil": "bilder/bild-a7a47a.jpg"
      },
      {
        "id": "86ffad",
        "fil": "bilder/bild-86ffad.jpg"
      },
      {
        "id": "14c289",
        "fil": "bilder/bild-14c289.jpg"
      },
      {
        "id": "9f444a",
        "fil": "bilder/bild-9f444a.jpg"
      },
      {
        "id": "dd7866",
        "fil": "bilder/bild-dd7866.jpg"
      }
    ]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = B;
  else rot.BildpussletBilder = B;
})(typeof window !== 'undefined' ? window : globalThis);
