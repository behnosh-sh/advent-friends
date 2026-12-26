// Bildkryssets bilder (Picture Cross). '#' = fylld ruta, '.' = tom.
// Bilderna är gjorda av siluetter från Wikimedia Commons: krympta till rutnätet och gjorda svartvita med ett skript,
// och kontrollerade med kontrollera.js (exakt en lösning, löses utan att gissa). Originalen ligger i original/.
(function (rot) {
  var B = {
    // Liten bild utan klocka som visar hur det går till.
    forklaring:
    {
      id: 'hjarta', titel: "a heart", farg: '#D9363E',
      rader: [
      '.#.#.',
      '#####',
      '#####',
      '.###.',
      '..#..'
      ]
    },
    // Veckans två bilder, samma för alla: först 10×10, sedan 15×15.
    veckans: [
    {
      id: 'katt', titel: "a cat", farg: '#22303A',
      original: {"fil": "original/katt.png", "sida": "https://commons.wikimedia.org/wiki/File:Cat_silhouette.svg", "namn": "Cat silhouette.svg", "upphov": "", "licens": "Public domain"},
      rader: [
      '.......#.#',
      '.......###',
      '.......###',
      '.....#####',
      '....#####.',
      '...######.',
      '...#####..',
      '..####..#.',
      '##........',
      '#.........'
      ]
    },
    {
      id: 'koltrast', titel: "a blackbird", farg: '#22303A',
      original: {"fil": "original/koltrast.png", "sida": "https://commons.wikimedia.org/wiki/File:Blackbird_Turdus_merula_female_silhouette.svg", "namn": "Blackbird Turdus merula female silhouette.svg", "upphov": "Andreas Plank", "licens": "CC BY-SA 3.0"},
      rader: [
      '...............',
      '...........###.',
      '..........#####',
      '.........####..',
      '........#####..',
      '.......######..',
      '......#######..',
      '....#########..',
      '.############..',
      '.....#######...',
      '....#######....',
      '.......#.#.....',
      '........##.....',
      '.......####....',
      '...............'
      ]
    }
    ],
    // Övning efter veckans runda.
    ovning: [
    {
      id: 'koltrast10', titel: "a blackbird", farg: '#22303A',
      original: {"fil": "original/koltrast10.png", "sida": "https://commons.wikimedia.org/wiki/File:Blackbird_Turdus_merula_female_silhouette.svg", "namn": "Blackbird Turdus merula female silhouette.svg", "upphov": "Andreas Plank", "licens": "CC BY-SA 3.0"},
      rader: [
      '..........',
      '.......###',
      '......###.',
      '.....####.',
      '...######.',
      '.########.',
      '...#####..',
      '.....#....',
      '.....##...',
      '..........'
      ]
    },
    {
      id: 'katt15', titel: "a cat", farg: '#22303A',
      original: {"fil": "original/katt15.png", "sida": "https://commons.wikimedia.org/wiki/File:Cat_silhouette.svg", "namn": "Cat silhouette.svg", "upphov": "", "licens": "Public domain"},
      rader: [
      '...........#.##',
      '...........####',
      '...........####',
      '...........####',
      '........#######',
      '......#########',
      '......########.',
      '.....########..',
      '.....########..',
      '....#########..',
      '....######.##..',
      '...#######..#..',
      '.###.#####...#.',
      '##.............',
      '##.............'
      ]
    }
    ]
  };
  rot.BildkryssetBilder = B;
  if (typeof module !== 'undefined') module.exports = B;
})(typeof window !== 'undefined' ? window : globalThis);
