// Which Came First? / Tidslinjen: övningsleken (45 kort), i klartext. Veckans lek är en annan och står förvrängd
// i tidslinjen.js. t = kortets text, y = årtal (negativt = f.Kr.), b = emoji om bilden inte går att hämta, w = artikeln på engelska Wikipedia som bilden hämtas från, f = en kort förklaring som visas när kortet ligger.
// Inga två kort i samma lek har samma år.
(function (rot) {
  var OVNING = [
    { t: 'The first Christmas card is sent', y: 1843, b: '💌', w: 'Christmas card', f: 'Henry Cole in London had 1,000 printed to save time writing letters.' },
    { t: '“Jingle Bells” is published', y: 1857, b: '🔔', w: 'Jingle Bells', f: 'It was called “One Horse Open Sleigh” and was written for Thanksgiving.' },
    { t: 'Rudolph the Red-Nosed Reindeer first appears', y: 1939, b: '🦌', w: 'Reindeer', f: 'In a free booklet handed out by the Montgomery Ward department store.' },
    { t: 'Wham! release “Last Christmas”', y: 1984, b: '💿', w: 'Wham!', f: 'It was kept from number one in the UK by “Do They Know It’s Christmas?”.' },
    { t: '“Home Alone” opens in cinemas', y: 1990, b: '🏠', w: 'Macaulay Culkin', f: 'For years it was the highest-grossing live-action comedy ever.' },
    { t: 'The Christmas truce on the Western Front', y: 1914, b: '⚽', w: 'Christmas truce', f: 'Soldiers from both sides met in no man’s land, and some played football.' },
    { t: '“The Nutcracker” ballet premieres', y: 1892, b: '🩰', w: 'The Nutcracker', f: 'In St Petersburg. It was not a hit at first.' },
    { t: 'Swedish TV first shows Donald Duck on Christmas Eve', y: 1959, b: '📺', w: 'Christmas in Sweden', f: '“Kalle Anka och hans vänner önskar god jul” has been on every year since.' },
    { t: 'The first electric Christmas tree lights', y: 1882, b: '💡', w: 'Christmas lights', f: 'Edward Johnson, a partner of Edison, hand-wired 80 red, white and blue bulbs.' },
    { t: 'The word “OK” first appears in print', y: 1839, b: '👌', w: 'OK', f: 'In a Boston newspaper, as a joke abbreviation of “oll korrect”.' },
    { t: 'The word “nerd” first appears', y: 1950, b: '🤓', w: 'Nerd', f: 'As a made-up creature in Dr. Seuss’s “If I Ran the Zoo”.' },
    { t: 'The word “selfie” is first used online', y: 2002, b: '🤳', w: 'Selfie', f: 'On an Australian forum, under a photo of a split lip.' },
    { t: 'Lewis Carroll invents the word “chortle”', y: 1871, b: '😆', w: 'Through the Looking-Glass', f: 'In “Through the Looking-Glass”, a mix of chuckle and snort.' },
    { t: 'The word “podcast” is coined', y: 2004, b: '🎧', w: 'Podcast', f: 'By a journalist in The Guardian, from iPod and broadcast.' },
    { t: 'The play that gave us the word “robot” premieres', y: 1921, b: '🤖', w: 'R.U.R.', f: 'Karel Čapek’s “R.U.R.” in Prague. Robota means forced labour in Czech.' },
    { t: 'The first emoji are drawn for Japanese phones', y: 1999, b: '😀', w: 'Emoji', f: 'Shigetaka Kurita made 176 of them, 12 by 12 pixels each.' },
    { t: 'Post-it Notes go on sale', y: 1980, b: '🗒️', w: 'Post-it Note', f: 'The glue was a failed attempt to make a super-strong adhesive.' },
    { t: 'Sliced bread is sold for the first time', y: 1928, b: '🍞', w: 'Sliced bread', f: 'In Chillicothe, Missouri. Hence “the best thing since sliced bread”.' },
    { t: 'The tin can is patented', y: 1810, b: '🥫', w: 'Tin can', f: 'By Peter Durand in Britain. You opened it with a hammer and chisel.' },
    { t: 'The first can opener is patented', y: 1858, b: '🔧', w: 'Can opener', f: 'Almost 50 years after the tin can. Before that, soldiers used bayonets.' },
    { t: 'Bubble wrap is invented', y: 1957, b: '🫧', w: 'Bubble wrap', f: 'It was meant to be textured wallpaper.' },
    { t: 'Ernő Rubik makes the first Rubik’s Cube', y: 1974, b: '🎲', w: "Rubik's Cube", f: 'It took him a month to solve it himself.' },
    { t: 'The modern zipper is patented', y: 1917, b: '🤐', w: 'Zipper', f: 'Gideon Sundback’s “separable fastener”. The name “zipper” came later.' },
    { t: 'The world’s first traffic light', y: 1868, b: '🚦', w: 'Traffic light', f: 'Outside the Houses of Parliament in London. It was gas-lit and exploded a month later.' },
    { t: 'Monopoly goes on sale from Parker Brothers', y: 1935, b: '🎩', w: 'Monopoly (game)', f: 'It was based on “The Landlord’s Game” by Lizzie Magie.' },
    { t: 'The LEGO brick gets its patent', y: 1958, b: '🧱', w: 'Lego', f: 'Bricks from then still fit together with bricks made today.' },
    { t: 'The teddy bear gets its name', y: 1902, b: '🧸', w: 'Teddy bear', f: 'After US president Theodore “Teddy” Roosevelt refused to shoot a tied-up bear.' },
    { t: 'The first text message is sent', y: 1992, b: '📱', w: 'SMS', f: 'It said “Merry Christmas”.' },
    { t: 'The first email between two computers', y: 1971, b: '📧', w: 'Email', f: 'Ray Tomlinson also picked the @ sign. He doesn’t remember what it said.' },
    { t: 'The first YouTube video is uploaded', y: 2005, b: '▶️', w: 'Me at the zoo', f: '“Me at the zoo”, 19 seconds about elephants’ long trunks.' },
    { t: 'Heinz starts selling tomato ketchup', y: 1876, b: '🍅', w: 'Heinz Tomato Ketchup', f: 'Ketchup had been around for years, but mostly made from mushrooms or walnuts.' },
    { t: 'Nutella gets its name', y: 1964, b: '🌰', w: 'Nutella', f: 'Before that it was a hazelnut spread sold in blocks, “Pasta Gianduja”.' },
    { t: 'IKEA is founded', y: 1943, b: '🛋️', w: 'IKEA', f: 'Ingvar Kamprad was 17. It first sold pens, wallets and picture frames.' },
    { t: 'The Billy bookcase is launched', y: 1979, b: '📚', w: 'Billy (bookcase)', f: 'Named after an IKEA designer called Billy Liljedahl.' },
    { t: 'The dancing plague of Strasbourg', y: 1518, b: '💃', w: 'Dancing plague of 1518', f: 'Hundreds of people danced for days and nobody really knows why.' },
    { t: 'Alfred Nobel patents dynamite', y: 1867, b: '🧨', w: 'Dynamite', f: 'His fortune from explosives later paid for the Nobel Prizes.' },
    { t: 'The Mona Lisa is stolen from the Louvre', y: 1911, b: '🖼️', w: 'Mona Lisa', f: 'It was missing for two years. Picasso was questioned.' },
    { t: 'The first Tour de France', y: 1903, b: '🚴', w: 'Tour de France', f: 'It was invented by a newspaper to sell more copies.' },
    { t: 'The first modern Olympic Games, in Athens', y: 1896, b: '🥈', w: 'Panathenaic Stadium', f: 'Winners got a silver medal and an olive branch. No gold.' },
    { t: 'The Rosetta Stone is found', y: 1799, b: '🪨', w: 'Rosetta Stone', f: 'By French soldiers in Egypt. It helped crack hieroglyphs.' },
    { t: 'Big Ben first rings out over London', y: 1859, b: '🕰️', w: 'Big Ben', f: 'Big Ben is the bell, not the tower.' },
    { t: 'Wikipedia goes online', y: 2001, b: '🔎', w: 'Wikipedia', f: 'It started as a side project to a stricter encyclopedia called Nupedia.' },
    { t: 'Spotify launches', y: 2008, b: '🎵', w: 'Spotify', f: 'From Stockholm, first by invitation only.' },
    { t: 'Building starts on the Leaning Tower of Pisa', y: 1173, b: '🏗️', w: 'Leaning Tower of Pisa', f: 'It started to lean before the third floor was finished.' },
    { t: 'Vesuvius buries Pompeii', y: 79, b: '🌋', w: 'Pompeii', f: 'The ash kept bread, graffiti and even dogs in place for 1,700 years.' }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = OVNING;
  else rot.TIDSLINJEN_OVNING = OVNING;
})(typeof window !== 'undefined' ? window : globalThis);
