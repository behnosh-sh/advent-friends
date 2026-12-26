// Bildkryssets bilder (Picture Cross). '#' = fylld ruta, '.' = tom.
// Bilderna är gjorda av siluetter från Wikimedia Commons: krympta till rutnätet och gjorda svartvita med ett skript,
// och kontrollerade med kontrollera.js (exakt en lösning, löses utan att gissa). Originalen ligger i original/.
(function (rot) {
  var Hemlig = typeof module !== 'undefined' && module.exports ? require('../../../js/hemlig.js') : (typeof window !== 'undefined' ? window : globalThis).Hemlig;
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
    veckans: Hemlig.las('TSSpTQtWoN2H/A1bEInQ6QtmCb4mWXcIOT1cgQn2sqqM9kx7VxC1sRzZZqqNv5xAOhs55t7SXUADpdA9LeGKVl2mATvkpY2tuzkC9kOLV40aPg++gM9oEh2OkLvRmNMQjiWiVk6oSMhgUJUQOXAADC4HZdIIAOdt4cuOWXdL/ORz7FN7TcKJC8thohwRgpHwAAun/h9dVIkF+B94r4sgdGQ8zagEM63VY/9B3dsQGwDujrCBUZaSm61cKRqehtcAXPUH9AkAfdMhdh+i90eyDFdTZaoIHALgxpi9od11d5TJLCOP3nHFygg/5QBNgF5mYx9yuXS3XglEMRoNOjazV93LMqaWFQHyX4DjCRpUtwhZkrh4CAXTStdcOZcC6DZppxnFI7XBXe/asIKMFubnnTb93zE3S6uI2q3/KyUmUwauKoWNgTAJVbDFh4y+vvxusckXqx2maI6/XYJlbLMauhVhGvrLV6fEnuornv52/NQ7ExfF5kjQSX/GkUzJEt4/NZHsdIdOmBXcLTudL15BlVBwW30wmq1epZsLDv2ZlchAxJOAxaHkVheqPUHICMyfg5l5QiHfLqCMk9y8xWNXRo3udNJloqucerD7sORhp/8FwxUDzRigIBWCh5dmJ1LCx6VNh8eWkfhW5m9Otg9lvg1rXoddnp6bIWxE8DtAQqa5qLecHVNTxMUM9IvI5x6q4Akjn62oOCm8ujHVQzCuecJT1s8WeHI1PxI4VqOBfHqEeh3w3p4TApGV4ty1w5rMZszE6VkJdwmqZ7gt3g0TQj9JiI5YGqvjhSfTJSMR+1o3sQwu9YztBRIdDEHP02ma+/KLaFu43uS2BQm1xY0quoS4Vdt3l1DV8hbmXTLkXgfR8T8cqwFM7rk3Ysa6QBT8QIqXeRfRUaJdS58lBTABPNzMKeRzCYBybE5yItBMJfx9Uplxpin2+0s0rD/lKbhvNG0Koe09rl+ZZ1fCg5dm7wuNUuUeemMY9jSGgHz/GGKwmKRC17h6zQ7zP0DydvBlN1VG/vYhSFoKvSIbj5jUdOnA7b3wTqxFSNXYo1oAHDOPR6mYwHlRaJOk6CMk2G8I68HJewLwFaXTNmbAJ5Ing8sxCq5m+Mlf4pNo8oIHpp+f49uf8CEV6ReTEAvl9QiSsJ+uPg=='),
    // Övning, före eller efter veckans runda.
    ovning: [
    {
      id: 'katt', titel: "a cat", farg: '#22303A',
      original: {"fil": "original/bild-7d9059.png", "sida": "https://commons.wikimedia.org/wiki/File:Cat_silhouette.svg", "namn": "Cat silhouette.svg", "upphov": "", "licens": "Public domain"},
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
      original: {"fil": "original/bild-9756ee.png", "sida": "https://commons.wikimedia.org/wiki/File:Blackbird_Turdus_merula_female_silhouette.svg", "namn": "Blackbird Turdus merula female silhouette.svg", "upphov": "Andreas Plank", "licens": "CC BY-SA 3.0"},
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
      original: {"fil": "original/bild-70ae97.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
      original: {"fil": "original/bild-67d4f1.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
      original: {"fil": "original/bild-d93e95.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
      original: {"fil": "original/bild-97f769.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
      original: {"fil": "original/bild-efeb88.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
      original: {"fil": "original/bild-902f47.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
      original: {"fil": "original/bild-65899a.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
      original: {"fil": "original/bild-2b1fb6.png", "sida": "https://github.com/jdecked/twemoji", "namn": "Twemoji", "upphov": "Twitter and other contributors", "licens": "CC BY 4.0"},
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
