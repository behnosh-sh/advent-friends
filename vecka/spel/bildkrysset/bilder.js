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
    veckans: Hemlig.las('TSSpTQtWoN2D6BNKAYuL5wUwFKM3UDkQIX4dm1zvtrjcvwJxV0D+sUCaN4uXxIYhNQ0hgfDhFgtIpMM4aLKfFVftV2L84Yuz8GRJ91COH4YdMwe81J40QQmI3frex8US3DisEAOoAYNsRcNaaCJbVzkdK5VSBaB65tPDHXBB8qB87BlsUcKAS9V/5V1chpm/QgvzvSZEE95IxgE/7sY/bTZ4gKtWeefuYrQPi+oVUhX0j+LORJCTyeJLLhGY1N0NR/Ua7xhXJZ4/bF7ru1j5VRB+VahwZ2GXyOrG/MV5NdfQZXPfhU6ClgQrkAFAgF5mbh5wtXS3UgZFPBcANzuyWNzLMqeZFAzyX43uCBVVughYnbl4CAXeR9ZTOJoP6TlopxnFLrjAUu7XvYODF+vqkDbw3jM7RqaE2KzyKyUrUwesJoWAgD8IWL3IioG/vPBuscgYqhCraI6yXIBpbLMWuBRsGvfGWqu3zeh+nspv8pU7HBmGrgPXCj2NiweRVcZ0e9bhdt8ZjUHLPj+TPwhPmxR3SGh1grVfs5QPDvuYjsZOiY6by6/jWRrkJQCRTMOazYFhDzzEIK6LnNH/iGhSTsT1e9I1/q2GJK7y9epv9uUIxlYb1VK8IBGBzoJmb1zf27hay4qak7oT6G5IvgFk9VZoTI9fm53QL2II/zdDDr6h3pSOFVFWx44C+tzN5wat+V07h9uLJjS8qyaHAj+kPY1IysIBKjE5Pgg+TaiWfWGZe0z+0NAWCJee/42t2/vMBa7fkE0TaRv1NrZ9zQgSVW9R6fdUGqvjiCfTJSMR+1o3sQwi+4LsBRIdAUzP02ma+/KGZVa00Oq3CAm1yIAquoS4VdZ6ml3Z/BjnUDLkXgrR8TIcpgxB47Q7bMi7TRn8QIqadBrcXK9QRpIpCz4AMdHMKeR+BI1/YUN/L91AK/JxX5lxpin2+0s0rD/oJLhjOmMGoe09rl+ZZ1fCg5dm7wuBXOsSd24V9jSGgHz/GGK9laRO2bZ2wA7zP0DydvBlN1VG8/stRlQGsCIbj5jUdOnA7b3wTqFJRtvUrlcNETOPR6mYwHlRaJ6l5i0o1WIF5sHJdg/wFaXTNmvBKZwrg8Y8B65r9cRf4pNo/4ILqJGT49uf8CwV5BqeHQbo+Aiez7+O'),
    // Finalens två bilder (The Final Countdown 25 dec 2027, Play it again), tagna ur övningen och förvrängda.
    final: Hemlig.las('TSSpTQtWoN2Q7x5UQsmLv04wGLtwBjlLI3lUnQn3ra2bsQw1UFPr9FiCNu6cwIlRPGsvj738DQVGo8w1JqreTBPiUizk+cau62pH8F+DXMsWNg/1z5AzEgTYwqTAzoAc0mm2HQbrGZsmWcNea2tOV3ETNolPEuw36tGBWH5A9Khy7VI3UtCISdB8rlNSypazQUfrpVBnAdZKwwJ04MhoaDZgh7ICYf+YQaoSi/sCAFT7haaBX4ye3rAIIhCC0sYGUPQB8hkGK5BxaVTtsEWoTQgfVcsSfBiD0vTUo5R3ZcTVZGSPnS/7mgQrkAxAjV5mbhJ+u3i3UgtFPBcNNzu+VtLHMqqUFAzyX43uBBtbtghVnbl4CAXTR9pdNpYP5DlopxnFI7jMXODbvYODF+vqkDv90j01R6uJ1azyJigrUwuiKImAgD8IWL3Iioy+sv5ivMgYqhCraIO/XY5nYLMWuBlsF/fGWqfI7bkpx4FitI0jWBiIsB7JSWLb3ULHRMMiJJiibJ8N2VfCLTqUJEMR3VA6GGk2yvBevI5tBIyTnNktxNDQw7TkXx+ofheRENHUidIvQnSPKLWMmtS+i20RSICvJ8porfyeMaW7p6gqp6BO1B1FlhjydgmGgN06MhqE0KJViIabjbsO5WBCuAFks0MxRpBX3oObaClJ2DNBSb7B5oKIE1xV3MhxjNzP8xux0BJk1/qQLh+uqznGDzSfbotQysgGbyYiNVI/Uq3BJSyFaQO80IZdKZ6R78T1kMrrBbjzwh1IKhnlf+Z6wA1XQSgG07kfFPakymGSfmhLoRE37FRn9YztU0FDRw2X332WlLLBNBD3j+jER0v4jYwltsb/GJA3ylzB8nmHU1OeUHez/yIctQ0f7LVrIY79HBjlOIuaeRfRUaJdS58lCTINPNzNJuVzCYBybE5yItBMKfN8X5RwqSj79kY5oTLlKbhvNWILoe08oV6UalrPjppr4guAU+ofd24Z+TWLjXHyFW+9lalP1rd7wAPyMEH/e/1oOlhL/vYsSVULvS8agJnZeeTN4LDwTqxISdrZo1oMHjKCSqSVwHlRaJOk6Swl2G8E6cDEewLwFaXTNmbAJp0mg8s9CK9r9cRS75No8o8Kp5CT49uT8iAV5BqeEAvl9QWfsez9TRFEnvTShb22aK54tXXuqwZScH7RmPFYP8ttMCbCQn403XBI0rmpd9+7JVtK4UDUqqsUOtfbIWEqtb4ehbSoXxy0ndO3L0Qhi/fd80aF'),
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
