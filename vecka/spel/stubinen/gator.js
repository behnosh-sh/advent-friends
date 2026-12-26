// Fuse (Stubinen): övningsgåtorna i klartext (Behnosh får se dem). Veckans gåta står förvrängd i stubinen.js.
// Format: [ledtråd|svar], och ledtrådar kan ligga i ledtrådar. Svaret på en inre ledtråd fälls in i den yttre.
// Hela gåtan är en enda yttre ledtråd. Svar: bara bokstäver a–z, ett ord.
(function (rot) {
  var OVNING = [
    "[Tower of [what fills an [sixty [units of time with 60 seconds each|minutes]|hour]glass|sand] that the [rising [salt water body|sea] water|tide] washes away, built with a [pail|bucket] and a [small digging tool|spade]|sandcastle]",
    "[Winter figure made of [frozen white [corn ___, a breakfast cereal|flakes]|snow], with two [black lumps burned in old stoves|coals] for eyes, a [long knitted thing for your [part between head and shoulders|neck]|scarf] and an [orange vegetable that [long-eared pets that hop|rabbits] love|carrot] for a nose|snowman]",
    "[Colorful winged insect that starts life as a [crawling larva that eats [green parts of a tree|leaves]|caterpillar]: [yellow spread made from the [thick top part of [what a farm cow gives|milk]|cream]|butter] + [what birds and [machines with wings at an airport|planes] do|fly]|butterfly]",
    "[Person who spends hours in the [place where you can [take home for a while|borrow] books|library]: [something with [numbered sheets of [what is made from trees|paper]|pages]|book] + [wriggly animal that [robins and other|birds] like to eat|worm]|bookworm]",
    "[Tall [color of a lemon|yellow] plant whose [things you plant to grow new plants|seeds] are a popular snack: the [star that our [home planet|earth] goes around|sun] + a [rose or a [small purple flower used in soap|lavender], for example|flower]|sunflower]",
    "[Colorful arc after a storm, with [how many days in a week|seven] colors and a pot of [metal of a [person who comes in first|winner]'s medal|gold] at its end: [water falling from gray [things floating in the sky|clouds]|rain] + [ribbon knot on a [wrapped gift|present]|bow]|rainbow]",
    "[Trip after a [big marriage party|wedding], often to a sunny [piece of land surrounded by water|island]: [sweet stuff made by a [striped insect that stings|bee]|honey] + [what shines in the [opposite of day|night] sky, sometimes full|moon]|honeymoon]",
    "[Sport with [one more than ten|eleven] players per team and a [person with a whistle who makes the calls|referee]: [the part of your body with five [little piggies|toes]|foot] + [formal dance where the [girl who lost a [glass footwear|slipper]|cinderella] went|ball]|football]"
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = OVNING;
  else rot.STUBINEN_OVNING = OVNING;
})(typeof window !== 'undefined' ? window : globalThis);
