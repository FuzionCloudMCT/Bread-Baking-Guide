export const equipmentCategories = [
  'Mixers & accessories',
  'Dough & proofing',
  'Ovens & bread pans',
  'Measure & finish',
] as const;

export type EquipmentCategory = (typeof equipmentCategories)[number];
export type EquipmentIllustration = 'mixer' | 'hook' | 'shield' | 'whisk' | 'scraper' | 'basket' | 'lame' | 'oven' | 'pan' | 'scale' | 'thermometer' | 'brush' | 'knife' | 'rack' | 'cups';

interface ReviewEvidence {
  url: string;
  source: string;
  note: string;
  rating: number;
  count: number;
}

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  illustration: EquipmentIllustration;
  label: string;
  description: string;
  buyingNote: string;
  amazonUrl: string;
  evidence: ReviewEvidence;
}

export const equipment: Equipment[] = [
  {
    id: 'kitchenaid-artisan',
    name: 'KitchenAid Artisan 5-Quart Stand Mixer',
    category: 'Mixers & accessories', illustration: 'mixer', label: 'The countertop classic',
    description: 'Let the dough hook do the kneading while you enjoy the ritual. A tilt-head design makes it easy to add ingredients, and the 5-quart bowl suits everyday home baking.',
    buyingNote: 'Use the dough hook and follow the manual for kneading speed and batch limits. A mixer is optional, not essential.',
    amazonUrl: 'https://www.amazon.com/dp/B01H424IU4',
    evidence: { url: 'https://www.amazon.eg/-/en/KitchenAid-5-Qt-Tilt-Head-KSM150PSBM-Artisan/dp/B01H424IU4', source: 'Amazon Egypt', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.7, count: 686 },
  },
  {
    id: 'bosch-universal',
    name: 'Bosch Universal Plus 6.5-Quart Mixer Bundle',
    category: 'Mixers & accessories', illustration: 'mixer', label: 'For a bigger baking day',
    description: 'A roomy bowl and bottom-drive design leave the top open for adding flour and watching your dough come together. A satisfying step up for enthusiastic batch bakers.',
    buyingNote: 'This listing includes a dough hook and extender. Check the exact bundle, electrical voltage, and manual before buying.',
    amazonUrl: 'https://www.amazon.com/dp/B0CJCKHQGK',
    evidence: { url: 'https://www.amazon.ae/Nutrimill-Universal-Quarts-Extender-Bundle/dp/B0CJCKHQGK', source: 'Amazon UAE', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.6, count: 476 },
  },
  {
    id: 'kitchenaid-hook',
    name: 'KitchenAid K45DH Coated Dough Hook',
    category: 'Mixers & accessories', illustration: 'hook', label: 'A helping hand for dough',
    description: 'Give yeast dough a steady stretch and fold with a classic C-shaped hook. A useful replacement when your compatible mixer needs a fresh kneading attachment.',
    buyingNote: 'Check the mixer model and seller. K45DH-style third-party listings are not necessarily genuine KitchenAid parts.',
    amazonUrl: 'https://www.amazon.com/dp/B00005LD48',
    evidence: { url: 'https://www.amazon.de/-/en/KitchenAid-K45DH-dough-hook-mixer/dp/B00005LD48', source: 'Amazon Germany', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.5, count: 5226 },
  },
  {
    id: 'kitchenaid-shield',
    name: 'KitchenAid KSMTHPS Secure Fit Pouring Shield',
    category: 'Mixers & accessories', illustration: 'shield', label: 'A little less flour everywhere',
    description: 'Guide measured ingredients into the bowl instead of onto the counter. This snap-on shield makes adding flour a tidier part of your mixing routine.',
    buyingNote: 'For select 4.5- and 5-quart tilt-head stainless steel bowls. Verify bowl compatibility; it is not universal.',
    amazonUrl: 'https://www.amazon.com/dp/B09C149WFK',
    evidence: { url: 'https://www.amazon.ae/KitchenAid-KSMTHPS-Secure-Pouring-Tilt-Head/dp/B09C149WFK', source: 'Amazon UAE', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.6, count: 1747 },
  },
  {
    id: 'danish-whisk',
    name: 'Zulay Kitchen Acacia Danish Dough Whisk, 2-Pack',
    category: 'Dough & proofing', illustration: 'whisk', label: 'Mix by hand, happily',
    description: 'Open wire loops bring flour and water together without the sticky tangle of a balloon whisk. A wonderfully simple companion for rustic doughs and relaxed weekend bakes.',
    buyingNote: 'This link is for the wooden-handle two-pack. Check cleaning instructions for the wood handles.',
    amazonUrl: 'https://www.amazon.com/dp/B0CS6YJMFJ',
    evidence: { url: 'https://www.amazon.sg/Zulay-Kitchen-Danish-Dough-Whisk/dp/B0CS6YJMFJ', source: 'Amazon Singapore', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.5, count: 144 },
  },
  {
    id: 'oxo-scraper',
    name: 'OXO Good Grips Multi-Purpose Scraper',
    category: 'Dough & proofing', illustration: 'scraper', label: 'Small tool, big difference',
    description: 'Divide a soft dough, lift a shaped loaf, and sweep your worktop clean. The broad steel blade and comfortable grip make this a tool you will reach for beyond bread day.',
    buyingNote: 'Use on a suitable work surface. The blade includes inch markings for portioning.',
    amazonUrl: 'https://www.amazon.com/dp/B00004OCNJ',
    evidence: { url: 'https://www.amazon.ae/OXO-Stainless-Scraper-Chopper-Silver/dp/B00004OCNJ', source: 'Amazon UAE', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.8, count: 18382 },
  },
  {
    id: 'wertioo-banneton',
    name: 'WERTIOO 9-Inch Round Banneton Set',
    category: 'Dough & proofing', illustration: 'basket', label: 'A lovely place to rise',
    description: 'Support your boule during its final rest and give it those flour-dusted spiral rings. A round rattan basket brings a little bakery character to your home routine.',
    buyingNote: 'A proofing basket is not bakeware. Flour it before use and let it dry thoroughly after proofing.',
    amazonUrl: 'https://www.amazon.com/dp/B07FKC9T3Y',
    evidence: { url: 'https://www.amazon.com.au/23cm-Proofing-WERTIOO-Sourdough-Starter/dp/B07FKC9T3Y', source: 'Amazon Australia', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.5, count: 7282 },
  },
  {
    id: 'breadtopia-lame',
    name: 'Breadtopia Bread Lame with Blades & Box',
    category: 'Dough & proofing', illustration: 'lame', label: 'Make your signature',
    description: 'A deliberate slash helps guide your loaf as it opens in the oven. This replaceable-blade scorer makes that final flourish feel like part of the craft.',
    buyingNote: 'Exposed razor blades are extremely sharp. Use the storage box and keep away from children.',
    amazonUrl: 'https://www.amazon.com/dp/B009FCUYV4',
    evidence: { url: 'https://breadtopia.com/store/bread-lame/', source: 'Breadtopia customer reviews', note: 'Manufacturer-store reviews, not Amazon ratings.', rating: 4.52, count: 33 },
  },
  {
    id: 'lodge-double',
    name: 'Lodge 5-Quart Double Dutch Oven',
    category: 'Ovens & bread pans', illustration: 'oven', label: 'Rustic loaf essential',
    description: 'Turn your oven into a snug baking chamber for a crusty round loaf. The cast iron pot holds heat, and its clever lid doubles as a skillet for the rest of your cooking week.',
    buyingNote: 'Bare cast iron needs seasoning care. Check the selected listing and use dry oven mitts with hot cookware.',
    amazonUrl: 'https://www.amazon.com/dp/B000LEXR0K',
    evidence: { url: 'https://www.amazon.eg/-/en/Lodge-Pre-Seasoned-Cast-Iron-Handles/dp/B000LEXR0K', source: 'Amazon Egypt', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.7, count: 14838 },
  },
  {
    id: 'lodge-enamel',
    name: 'Lodge Essential Enamel 6-Quart Dutch Oven',
    category: 'Ovens & bread pans', illustration: 'oven', label: 'From loaf to Sunday supper',
    description: 'A colorful, versatile pot for bread days, slow braises, and cozy soups. Its enamel surface offers cast iron heat retention without a bare-iron seasoning routine.',
    buyingNote: 'Read the manufacturer guidance for empty preheating, temperature limits, and thermal shock before using a bread recipe.',
    amazonUrl: 'https://www.amazon.com/dp/B096KZV7FB',
    evidence: { url: 'https://www.amazon.com.au/Lodge-Enameled-Cast-Dutch-Cornflower/dp/B096KZV7FB', source: 'Amazon Australia', note: 'Indexed customer rating for this Cornflower Blue ASIN; US ratings may differ.', rating: 4.5, count: 3702 },
  },
  {
    id: 'le-creuset',
    name: 'Le Creuset 5.5-Quart Round Dutch Oven',
    category: 'Ovens & bread pans', illustration: 'oven', label: 'The special-occasion splurge',
    description: 'Bring a beautiful, multipurpose piece to the heart of your kitchen. The enameled cast iron body and generous handles make it as inviting for dinner as for your next golden loaf.',
    buyingNote: 'A premium option, not a bread-baking necessity. Follow Le Creuset guidance on preheating and knob temperature limits.',
    amazonUrl: 'https://www.amazon.com/dp/B07MXNZNHN',
    evidence: { url: 'https://www.amazon.com.au/Creuset-Enameled-Signature-Round-Dutch/dp/B07MXNZNHN', source: 'Amazon Australia', note: 'Indexed customer rating for this Sea Salt ASIN; US ratings may differ.', rating: 4.8, count: 1024 },
  },
  {
    id: 'usa-loaf',
    name: 'USA Pan 1-Pound Loaf Pans, Set of 2',
    category: 'Ovens & bread pans', illustration: 'pan', label: 'Your everyday sandwich loaf',
    description: 'Bake one loaf to keep and one to share. These traditional rectangular pans give sandwich bread a familiar shape and a coated surface for easier release.',
    buyingNote: 'Each baking surface is 8.5 by 4.5 inches. Match your recipe to the pan size and protect the coating.',
    amazonUrl: 'https://www.amazon.com/dp/B07B4L18FB',
    evidence: { url: 'https://www.amazon.ca/USA-Pan-Bakeware-Aluminized-Steel/dp/B07B4L18FB', source: 'Amazon Canada', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.7, count: 13103 },
  },
  {
    id: 'usa-pullman',
    name: 'USA Pan Pullman Loaf Pan with Cover, 9 × 4',
    category: 'Ovens & bread pans', illustration: 'pan', label: 'Perfectly square ambitions',
    description: 'Make neat, square-sided slices for sandwiches and French toast. The sliding lid gives a home-baked loaf the tidy silhouette of classic pain de mie.',
    buyingNote: 'Check dough quantity before closing the lid. The pan and cover are designed to work together.',
    amazonUrl: 'https://www.amazon.com/dp/B001TO3CN8',
    evidence: { url: 'https://www.amazon.com.be/-/en/1170PM-Bakeware-Pullman-Aluminized-Silver/dp/B001TO3CN8', source: 'Amazon Belgium', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.7, count: 7530 },
  },
  {
    id: 'oxo-scale',
    name: 'OXO Good Grips 11-Pound Food Scale',
    category: 'Measure & finish', illustration: 'scale', label: 'Start with a little precision',
    description: 'Weigh flour and water with less guesswork and fewer measuring cups to wash. The pull-out display stays visible when a large mixing bowl takes center stage.',
    buyingNote: 'A gram scale is a useful first upgrade. Check the selected model and battery requirements.',
    amazonUrl: 'https://www.amazon.com/dp/B079D9B82W',
    evidence: { url: 'https://www.amazon.com.au/OXO-Grips-Stainless-Pull-Out-Display/dp/B079D9B82W', source: 'Amazon Australia', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.7, count: 8718 },
  },
  {
    id: 'thermopro',
    name: 'ThermoPro TP19H Folding Thermometer',
    category: 'Measure & finish', illustration: 'thermometer', label: 'Take out the guesswork',
    description: 'Check water temperature before mixing and the center of a finished loaf. A folding probe and backlit display make this a handy companion for bread and everyday cooking.',
    buyingNote: 'Not an oven leave-in probe. Follow your recipe for target temperatures and clean the probe between uses.',
    amazonUrl: 'https://www.amazon.com/dp/B07XXSYLL8',
    evidence: { url: 'https://www.amazon.sg/ThermoPro-Digital-Thermometer-Ambidextrous-Waterproof/dp/B07XXSYLL8', source: 'Amazon Singapore', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.7, count: 52783 },
  },
  {
    id: 'rubbermaid-oven',
    name: 'Rubbermaid Stainless Steel Oven Thermometer',
    category: 'Measure & finish', illustration: 'thermometer', label: 'Get to know your oven',
    description: 'Give your oven dial a second opinion. A simple analog thermometer helps you understand the heat your bread is actually baking in, especially in an unfamiliar oven.',
    buyingNote: 'For monitoring oven air, not the inside of a loaf. Allow the thermometer to settle before reading.',
    amazonUrl: 'https://www.amazon.com/dp/B005KDEIZ0',
    evidence: { url: 'https://www.amazon.com.au/Rubbermaid-Commercial-FGTHO550-Monitoring-Thermometer/dp/B005KDEIZ0', source: 'Amazon Australia', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.5, count: 45010 },
  },
  {
    id: 'oxo-brush',
    name: 'OXO Good Grips Silicone Pastry Brush',
    category: 'Measure & finish', illustration: 'brush', label: 'The golden finishing touch',
    description: 'Brush rolls with a little melted butter or add an egg wash before baking. Flexible silicone bristles make the finishing touches feel wonderfully easy.',
    buyingNote: 'Use separate clean utensils for raw egg wash and finished bread.',
    amazonUrl: 'https://www.amazon.com/dp/B000JPSI8C',
    evidence: { url: 'https://www.amazon.nl/-/en/OXO-Silicone-bristles-thorough-comfortable/dp/B000JPSI8C', source: 'Amazon Netherlands', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.7, count: 11544 },
  },
  {
    id: 'mercer-knife',
    name: 'Mercer Millennia 10-Inch Bread Knife',
    category: 'Measure & finish', illustration: 'knife', label: 'Give that crust a clean cut',
    description: 'A long, wavy edge works through a crisp crust without squashing the soft middle. A comfortable handle makes sharing generous slices part of the pleasure.',
    buyingNote: 'M23210 model. Use a stable cutting board, keep fingers clear, and hand wash according to the care guide.',
    amazonUrl: 'https://www.amazon.com/dp/B000PS1HS6',
    evidence: { url: 'https://www.amazon.com.au/Mercer-Culinary-Millennia-10-Inch-Bread/dp/B000PS1HS6', source: 'Amazon Australia', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.8, count: 22005 },
  },
  {
    id: 'nordic-cooling-rack',
    name: 'Nordic Ware Copper Cooling Grid',
    category: 'Measure & finish', illustration: 'rack', label: 'Let a good loaf breathe',
    description: 'Give a freshly baked loaf a little breathing room while it cools. This copper-colored grid brings a warm finishing touch to the counter and helps keep the base off the worktop.',
    buyingNote: 'Model 43357. For cooling and serving only, not for use inside an oven.',
    amazonUrl: 'https://www.amazon.com/dp/B075HGX251',
    evidence: { url: 'https://www.amazon.ca/Nordic-Ware-43357-Cooling-Grid-Large/dp/B075HGX251', source: 'Amazon Canada', note: 'Indexed customer rating for this ASIN; US ratings may differ. Relatively small review sample.', rating: 4.4, count: 41 },
  },
  {
    id: 'oxo-measuring-cups',
    name: 'OXO Stainless Steel Measuring Cups, 4-Piece',
    category: 'Measure & finish', illustration: 'cups', label: 'A tidy set of everyday helpers',
    description: 'Scoop, level, and tuck them neatly away. Magnetic handles keep this nest of sturdy cups together for recipes that use volume measurements.',
    buyingNote: 'Includes US 1/4, 1/3, 1/2, and 1 cup measures. For flour, a gram scale is more repeatable than scooping.',
    amazonUrl: 'https://www.amazon.com/dp/B00L9WJZW2',
    evidence: { url: 'https://www.amazon.com.au/OXO-11132000-Stainless-Measuring-Magnetic/dp/B00L9WJZW2', source: 'Amazon Australia', note: 'Indexed customer rating for this ASIN; US ratings may differ.', rating: 4.8, count: 6448 },
  },
];
