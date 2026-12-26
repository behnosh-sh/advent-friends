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
      id: 'paraply', titel: "an umbrella", farg: '#744EAA',
      original: {"fil": "original/paraply.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '....##....',
      '..######..',
      '.########.',
      '##########',
      '##########',
      '....##....',
      '....##....',
      '....##....',
      '..#.##....',
      '..###.....'
      ]
    },
    {
      id: 'kanin', titel: "a rabbit", farg: '#7E8C99',
      original: {"fil": "original/kanin.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '...#...........',
      '##.##..........',
      '.#####.........',
      '.#####.........',
      '..####.........',
      '..###..........',
      '.##########....',
      '#############..',
      '#############..',
      '##############.',
      '.#############.',
      '....###########',
      '....###########',
      '....#########..',
      '....#.#######..'
      ]
    }
    ],
    // Övning, före eller efter veckans runda.
    ovning: [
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
    },
    {
      id: 'svamp', titel: "a mushroom", farg: '#DD2E44',
      original: {"fil": "original/svamp.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '...####...',
      '.########.',
      '.########.',
      '##########',
      '##########',
      '##########',
      '...####...',
      '...####...',
      '...####...',
      '..######..'
      ]
    },
    {
      id: 'gran', titel: "a fir tree", farg: '#3E721D',
      original: {"fil": "original/gran.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '....##....',
      '...####...',
      '...####...',
      '..######..',
      '..######..',
      '.########.',
      '.########.',
      '##########',
      '##########',
      '....##....'
      ]
    },
    {
      id: 'klocka', titel: "a bell", farg: '#E8A317',
      original: {"fil": "original/klocka.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '....##....',
      '...####...',
      '..######..',
      '..######..',
      '.########.',
      '.########.',
      '.########.',
      '##########',
      '...####...',
      '....##....'
      ]
    },
    {
      id: 'svan', titel: "a swan", farg: '#8899A6',
      original: {"fil": "original/svan.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '.####..........',
      '.####..........',
      '.####..........',
      '##.##..........',
      '...##..........',
      '..##...........',
      '..##...........',
      '.###.######.##.',
      '#############..',
      '##############.',
      '###############',
      '##############.',
      '.#############.',
      '.###########...',
      '...########....'
      ]
    },
    {
      id: 'giraff', titel: "a giraffe", farg: '#E8A317',
      original: {"fil": "original/giraff.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '...###.........',
      '.#####.........',
      '######.........',
      '..####.........',
      '...####........',
      '....###........',
      '....###........',
      '....#######....',
      '....##########.',
      '....########.#.',
      '....########.##',
      '....###########',
      '...####..####..',
      '...####..####..',
      '...####..####..'
      ]
    },
    {
      id: 'tekanna', titel: "a teapot", farg: '#3B88C3',
      original: {"fil": "original/tekanna.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '...............',
      '......##.......',
      '......###......',
      '....######.....',
      '....#######....',
      '###########..##',
      '#..#########.#.',
      '#.############.',
      '#.############.',
      '#############..',
      '.############..',
      '...#########...',
      '....#######....',
      '.....#####.....',
      '...............'
      ]
    },
    {
      id: 'ankare', titel: "an anchor", farg: '#226699',
      original: {"fil": "original/ankare.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '......###......',
      '.....##.##.....',
      '.....#...#.....',
      '.....##.##.....',
      '......###......',
      '.....#####.....',
      '....#######....',
      '......###......',
      '.##...###...##.',
      '###...###...###',
      '###...###...###',
      '..#...###...#..',
      '..##..###..##..',
      '...#########...',
      '.....#####.....'
      ]
    },
    {
      id: 'hund', titel: "a dog", farg: '#C1694F',
      original: {"fil": "original/hund.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
      rader: [
      '...###.........',
      '..####......##.',
      '######.....####',
      '######........#',
      '.###########..#',
      '...###########.',
      '....##########.',
      '....##########.',
      '....##########.',
      '....##########.',
      '....####..####.',
      '....###....###.',
      '....###....###.',
      '....###....#.##',
      '....###....#.##'
      ]
    }
    ]
  };
  rot.BildkryssetBilder = B;
  if (typeof module !== 'undefined') module.exports = B;
})(typeof window !== 'undefined' ? window : globalThis);
