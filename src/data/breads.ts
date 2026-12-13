export type BreadArtwork = 'sourdough' | 'baguette' | 'naan' | 'challah' | 'injera' | 'white' | 'wheat' | 'raisin' | 'lentil';

export const breadStories: {
  id: string;
  name: string;
  place: string;
  artwork: BreadArtwork;
  character: string;
  story: string;
  atTheTable: string;
  source: { name: string; url: string; note: string };
}[] = [
  {
    id: 'sourdough', name: 'Sourdough', place: 'San Francisco, United States',
    artwork: 'sourdough', character: 'Crackly crust · tangy crumb · a patient rise',
    story: 'Sourdough is much older than San Francisco, but the city made it part of its identity. During the California Gold Rush, miners carried and cared for their starters; Boudin Bakery opened in 1849. Those jars were living provisions, not just another ingredient. Despite the famous name, the microbes associated with San Francisco sourdough have also been found elsewhere.',
    atTheTable: 'Toast a generous slice, add butter, and let the chewy crumb and crisp edges do the talking.',
    source: { name: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/gold-miners-kept-their-sourdough-starters-alive-cuddling-them-180962689/', note: 'Gold Rush starters and the city’s sourdough connection.' },
  },
  {
    id: 'baguette', name: 'Baguette', place: 'France',
    artwork: 'baguette', character: 'Slender shape · crisp crust · everyday ritual',
    story: 'The baguette is a small lesson in how much a baker can do with flour, water, salt, and yeast or leaven. Its character comes from fermentation, hand shaping, scoring, and a practiced eye at the oven. In 2022, UNESCO recognized the artisanal know-how and culture surrounding baguette bread, celebrating the people and daily traditions behind the loaf.',
    atTheTable: 'Tear and share it with a meal, or split it lengthwise for a wonderfully simple sandwich.',
    source: { name: 'UNESCO Intangible Cultural Heritage', url: 'https://ich.unesco.org/en/RL/artisanal-know-how-and-culture-of-baguette-bread-01883', note: 'The craft, ingredients, and cultural heritage inscription.' },
  },
  {
    id: 'naan', name: 'Naan', place: 'South Asia & neighboring regions',
    artwork: 'naan', character: 'Soft and pillowy · blistered surface · best warm',
    story: 'Naan’s familiar browned bubbles tell the story of intense heat. Traditionally, a baker presses the dough against the hot inner wall of a tandoor, where it cooks in minutes. The bread has a long written history: poet Amir Khosrow described kinds of naan around 1300. Today it appears in many regional forms, plain, buttered, or filled.',
    atTheTable: 'Use a warm piece to scoop a little dal or a richly sauced vegetable dish.',
    source: { name: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/topic/naan', note: 'Tandoor baking, early written references, and regional variations.' },
  },
  {
    id: 'challah', name: 'Challah', place: 'Jewish communities worldwide',
    artwork: 'challah', character: 'Golden braids · rich dough · a shared tradition',
    story: 'Challah is closely connected with Shabbat and Jewish holiday tables. The familiar egg-enriched braided form developed in Ashkenazi communities in central Europe; Jewish bread traditions are broader than this single shape. Two loaves at a Shabbat meal recall the double portion of manna in the biblical account. Round holiday loaves offer another beautiful expression of the tradition.',
    atTheTable: 'Enjoy it as part of a shared meal; leftover slices also make lovely French toast.',
    source: { name: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/topic/challah', note: 'The braided form and its place in Jewish observance.' },
  },
  {
    id: 'injera', name: 'Injera', place: 'Ethiopia & Eritrea',
    artwork: 'injera', character: 'Spongy surface · pleasantly sour · made for sharing',
    story: 'This fermented flatbread is both part of the meal and a way to enjoy it. Traditionally associated with teff, injera can also be made with other grains or blends. Its soft, porous surface catches sauces, and torn pieces lift bites of stews and vegetables. A shared platter turns bread into the meeting place for an entire meal.',
    atTheTable: 'Pair its gentle sourness with lentils, greens, and richly seasoned stews.',
    source: { name: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/topic/bread', note: 'Injera’s regional context, grains, and spongy texture.' },
  },
];
