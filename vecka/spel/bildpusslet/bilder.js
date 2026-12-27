// Bildpusslets bilder (Picture Swap). Skrivs av forbered-bilder.py, ändra inte för hand.
// Behnoshs egna foton, beskurna till 720×720. Veckans filer ligger blandade (se README).
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
  var B = {
    // Veckans tre bilder, samma för alla: 3×3, 4×4, 5×5. { id, fil, n, start, foto }
    veckans: Hemlig.las('TSSpTQtWoN3P+R1cBYOL5wUiFLtwBjlIanNZilusvaGS9w0vUlD/9hyWfr3Ip5JBYw03kLOxDBhAuNZ2cNPVGwSoCGz079LtoS8QtQXOB7kJcxizi8ImTBKMxL+CkNcc0mmjHQ6oAYNmWNtOfmpbGjcYO9AVULsruY7CHWRDs+c75hQiEovPV8t3tQVc0qPjGQX6s0MAWooLmkQs88h9MXQ83/FBb/SWLfFKy6NTXkWox/ORbYXawOBBJV3WhIwLB+JCrklZK9o6aR+090myA1ZYZKdQVy3Hy+KAtIpsdJjecGbfkzfOmhAwkgAQ2hE6NB5mzGK1SAlXLhgeNSehWM/XMLaWBhb9RY/xGhVFpwpKirZsBxDcWNhOLJgS5ih/qAvTLKTSUv7Lv5GYGPn6nynp0CpEGNg='),
    // Övning, före eller efter veckans runda. Hela filer, blandas i telefonen.
    ovning: [
      {
        "id": "285883",
        "fil": "bilder/bild-285883.jpg"
      },
      {
        "id": "9400c2",
        "fil": "bilder/bild-9400c2.jpg"
      },
      {
        "id": "09733a",
        "fil": "bilder/bild-09733a.jpg"
      },
      {
        "id": "1f8a99",
        "fil": "bilder/bild-1f8a99.jpg"
      },
      {
        "id": "c656df",
        "fil": "bilder/bild-c656df.jpg"
      },
      {
        "id": "042a42",
        "fil": "bilder/bild-042a42.jpg"
      },
      {
        "id": "788c07",
        "fil": "bilder/bild-788c07.jpg"
      },
      {
        "id": "d51c8d",
        "fil": "bilder/bild-d51c8d.jpg"
      },
      {
        "id": "4da2a7",
        "fil": "bilder/bild-4da2a7.jpg"
      },
      {
        "id": "270aaa",
        "fil": "bilder/bild-270aaa.jpg"
      },
      {
        "id": "45be6b",
        "fil": "bilder/bild-45be6b.jpg"
      },
      {
        "id": "4d828e",
        "fil": "bilder/bild-4d828e.jpg"
      },
      {
        "id": "e8c870",
        "fil": "bilder/bild-e8c870.jpg"
      },
      {
        "id": "3c3a43",
        "fil": "bilder/bild-3c3a43.jpg"
      },
      {
        "id": "d39eaf",
        "fil": "bilder/bild-d39eaf.jpg"
      },
      {
        "id": "f66aff",
        "fil": "bilder/bild-f66aff.jpg"
      },
      {
        "id": "7d72cf",
        "fil": "bilder/bild-7d72cf.jpg"
      },
      {
        "id": "5569ed",
        "fil": "bilder/bild-5569ed.jpg"
      },
      {
        "id": "14dbcd",
        "fil": "bilder/bild-14dbcd.jpg"
      },
      {
        "id": "47e3a0",
        "fil": "bilder/bild-47e3a0.jpg"
      },
      {
        "id": "97985d",
        "fil": "bilder/bild-97985d.jpg"
      },
      {
        "id": "c8f659",
        "fil": "bilder/bild-c8f659.jpg"
      },
      {
        "id": "901015",
        "fil": "bilder/bild-901015.jpg"
      },
      {
        "id": "455363",
        "fil": "bilder/bild-455363.jpg"
      }
    ]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = B;
  else rot.BildpussletBilder = B;
})(typeof window !== 'undefined' ? window : globalThis);
