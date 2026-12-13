import type { BreadArtwork } from './breads';

interface Recipe {
  id: string;
  name: string;
  artwork: BreadArtwork;
  label: string;
  description: string;
  yield: string;
  time: string;
  equipment: string;
  allergens: string;
  ingredients: string[];
  steps: string[];
  tip: string;
  storage: string;
  source: { name: string; url: string; note: string };
}

export const recipes: Recipe[] = [
  {
    id: 'sourdough', name: 'Simple Overnight Sourdough', artwork: 'sourdough',
    label: 'A slow, satisfying beginning',
    description: 'A naturally leavened loaf with a deeply golden crust. No kneading marathon, just a lively starter, a few folds, and an overnight rest.',
    yield: '1 large round loaf', time: 'About 16–18 hours, plus cooling; mostly resting',
    equipment: 'Large bowl; covered oven-safe baker or 5–6 quart Dutch oven rated for 500°F / 260°C',
    allergens: 'Contains wheat.',
    ingredients: ['227g ripe, bubbly sourdough starter at 100% hydration (equal flour and water by weight)', '397g lukewarm water', '600g bread flour', '18g fine table salt'],
    steps: [
      'Stir the starter, water, flour, and salt together in a large bowl until no dry flour remains. Cover; the dough will be sticky rather than smooth.',
      'Rest at room temperature for 3 hours. After each hour, use damp hands to lift and fold the dough over itself several times. Cover between folds.',
      'After the third fold, refrigerate the covered dough for at least 8 hours, or up to 48 hours.',
      'Turn out onto a floured surface, gather into a ball, and rest covered for 15 minutes. Shape into a round and place in a lightly greased, room-temperature covered baker. Leave covered at room temperature for about 2½–3 hours, until relaxed and expanded.',
      'During the last hour of proofing, preheat the oven, not the pot, to 500°F / 260°C. Check that the entire baker, including lid and knob, is rated for this temperature.',
      'Carefully score the top about ½ inch deep. Cover, place the baker in the oven, and immediately lower the oven to 450°F / 230°C. Bake covered for 45 minutes.',
      'Using dry oven mitts, carefully lift the lid away from you to release steam. Bake uncovered for 10–15 minutes more, until deeply browned and at least 210°F / 99°C in the center. Transfer to a rack and cool completely before slicing.',
    ],
    tip: 'Use an established, recently fed starter that rises reliably, not unfed discard. A starter made from scratch takes several days or longer to become ready. Rise times depend on your starter and room temperature.',
    storage: 'Wrap the cooled loaf and keep at room temperature for a few days, or slice and freeze for longer storage.',
    source: { name: 'King Arthur Baking: No-Knead Sourdough Bread', url: 'https://www.kingarthurbaking.com/recipes/no-knead-sourdough-bread-recipe', note: 'Formula and covered-baker method adapted; optional malt omitted. Instructions written for this guide.' },
  },
  {
    id: 'white', name: 'Everyday White Sandwich Bread', artwork: 'white',
    label: 'Your first everyday loaf',
    description: 'A soft, buttery loaf with a tender crust, ready for a lunchbox sandwich or the first warm slice with jam.',
    yield: '1 loaf', time: 'About 3–4 hours, plus cooling',
    equipment: '8½ × 4½ inch loaf pan; mixing bowl',
    allergens: 'Contains wheat and milk.',
    ingredients: ['360g all-purpose flour', '113g milk', '113–152g water, enough for a soft dough', '57g melted butter, cooled to lukewarm', '25g granulated sugar', '8g fine table salt', '2 teaspoons instant yeast'],
    steps: [
      'Lightly grease the pan. Combine the milk and water so the liquid is lukewarm, not hot. Start with the smaller amount of water.',
      'Mix all ingredients, then knead by hand for about 6–8 minutes until smooth and elastic. Add the remaining water a little at a time only if the dough feels dry.',
      'Place in a lightly greased bowl, cover, and rest for 1–2 hours, until noticeably puffy.',
      'Press out large air bubbles and roll into an 8-inch log. Place seam-side down in the pan and cover loosely. Let rise for about 1 hour, until the dough crowns roughly 1 inch above the rim.',
      'Near the end of the rise, preheat to 350°F / 175°C. Uncover and bake for 30–35 minutes, until golden and about 190°F / 88°C in the center.',
      'Turn the loaf out onto a rack and allow it to cool before slicing.',
    ],
    tip: 'The dough should feel soft, not stiff. A cooler kitchen may need a longer rise; watch the dough as well as the clock.',
    storage: 'Keep the cooled loaf well wrapped at room temperature for a few days; freeze for longer storage.',
    source: { name: 'King Arthur Baking: Classic Sandwich Bread', url: 'https://www.kingarthurbaking.com/recipes/classic-sandwich-bread-recipe', note: 'Ingredient quantities and baking guidance adapted, with original beginner-focused instructions.' },
  },
  {
    id: 'wheat', name: 'No-Knead Whole Wheat Bread', artwork: 'wheat',
    label: 'Whole-grain comfort',
    description: 'A moist, close-textured loaf made entirely with whole wheat flour. The soft dough goes straight into its pan, without hand kneading.',
    yield: '1 loaf', time: 'About 2 hours, plus cooling',
    equipment: '8½ × 4½ inch loaf pan; sturdy spoon or mixer',
    allergens: 'Contains wheat and milk.',
    ingredients: ['227g lukewarm water', '57g orange juice', '50g vegetable oil', '64g maple syrup', '2 teaspoons instant yeast', '28g nonfat dry milk', '8g fine table salt', '340g golden (white) whole wheat flour'],
    steps: [
      'Grease the pan generously, including the corners. Mix all ingredients in a large bowl.',
      'Beat vigorously with a sturdy spoon or suitable mixer for about 3 minutes. Expect a very sticky, soft dough rather than a ball you can knead.',
      'Scoop into the pan and smooth the top with wet fingers. Cover loosely, leaving room for expansion.',
      'Let rise for 60–90 minutes, until the dough reaches the rim or just above it. Preheat the oven to 350°F / 175°C toward the end of the rise.',
      'Bake uncovered for 40–45 minutes. After 20 minutes, loosely cover the top with foil to limit browning. The center should reach 190–195°F / 88–91°C.',
      'Rest in the pan for 5 minutes, then turn onto a rack. Cool completely so the crumb can set before slicing.',
    ],
    tip: 'Golden whole wheat is a whole-grain flour made from white wheat, not refined white flour. Use the specified small pan; a larger pan will give a lower loaf.',
    storage: 'Wrap when completely cool. Keep at cool room temperature for 2–3 days, or freeze slices.',
    source: { name: 'King Arthur Baking: No-Knead 100% Whole Wheat Bread', url: 'https://www.kingarthurbaking.com/recipes/no-knead-100-whole-wheat-bread-recipe', note: 'Published formula adapted using the listed oil and maple syrup options; instructions rewritten.' },
  },
  {
    id: 'raisin', name: 'Cinnamon Raisin Bread', artwork: 'raisin',
    label: 'Made for a slow breakfast',
    description: 'Raisins, oats, and cinnamon make a gently sweet loaf that feels right beside a pot of tea. The cinnamon is mixed into the dough, so there is no swirl to wrestle with.',
    yield: '1 loaf', time: 'About 4½–5 hours, plus cooling',
    equipment: '8½ × 4½ inch loaf pan; mixing bowl',
    allergens: 'Contains wheat, milk, and oats.',
    ingredients: ['170g lukewarm milk', '28g softened butter', '85g raisins', '45g old-fashioned rolled oats', '50g packed brown sugar', '8g fine table salt', '1 teaspoon ground cinnamon', '2½ teaspoons instant yeast (osmotolerant yeast works well)', '57–74g lukewarm water', '360g all-purpose flour'],
    steps: [
      'Mix all ingredients, starting with 57g water. Knead until soft and reasonably smooth, adding a little more water if needed; the fruit and oats will leave some texture.',
      'Set in a greased bowl, cover, and rise for about 2 hours, until puffy. This enriched dough may rise more slowly than a plain loaf.',
      'Gently press out large bubbles, shape into a log, and set in a greased pan. Cover loosely and rise for another 1½–2 hours, until 1–1½ inches above the rim.',
      'Preheat to 350°F / 175°C near the end of proofing. Uncover and bake for 40–45 minutes, until deep golden and at least 190°F / 88°C in the center.',
      'If the top darkens too early, loosely tent it with foil for the final 10–15 minutes. Let the loaf stand in the pan for 5 minutes, then turn onto a rack to cool fully.',
    ],
    tip: 'For a simpler finish, this version skips the source recipe’s optional cinnamon-sugar topping. Toast cooled slices to bring out the cinnamon.',
    storage: 'Wrap the cooled loaf and enjoy within a few days, or freeze individual slices.',
    source: { name: 'King Arthur Baking: Cinnamon Raisin Bread', url: 'https://www.kingarthurbaking.com/recipes/cinnamon-raisin-bread-recipe', note: 'Formula adapted without the topping; method expressed in original wording.' },
  },
  {
    id: 'lentil', name: 'Simple Red Lentil Flatbread', artwork: 'lentil',
    label: 'A little different, wonderfully simple',
    description: 'A soft, skillet-cooked flatbread made from soaked lentils rather than flour. This is a wrap-style bread, not a risen sandwich loaf.',
    yield: 'About 6 flatbreads, depending on size', time: 'About 2–3 hours including soaking and batch cooking',
    equipment: 'High-speed blender; nonstick skillet; wide spatula',
    allergens: 'Contains lentils. No wheat ingredients; use verified gluten-free ingredients and equipment if needed.',
    ingredients: ['1 US cup dry split red lentils, rinsed and checked for debris', '2 US cups (475ml) water for soaking and blending', 'A pinch of salt, optional', 'A pinch of ground cumin or dried herbs, optional'],
    steps: [
      'Combine the rinsed lentils and measured water in a bowl. Soak for 1–2 hours until softened; keep the soaking water for the batter.',
      'Blend the lentils and all their water until completely smooth. Add optional salt or seasonings, and rest the batter for a few minutes.',
      'Heat a good nonstick skillet over medium heat. Pour in roughly ⅓–½ cup batter and gently spread into a small, even round, about ¼ inch thick.',
      'Cook for about 2–3 minutes, until the surface starts to set and the underside releases. Flip carefully and cook for another 1–2 minutes, or longer as needed until cooked through with no wet center. Reduce the heat if the outside browns before the center sets.',
      'Repeat with the remaining batter. Let each flatbread cool briefly, then serve with a dip or wrap around your favorite filling. Do not taste uncooked lentil batter.',
    ],
    tip: 'Use split red lentils, not green or brown lentils. Blend thoroughly and make a small test flatbread first to find the right heat for your pan.',
    storage: 'Cool, separate with parchment, and refrigerate in a sealed container for up to 3–4 days. Rewarm in a skillet.',
    source: { name: 'Shane & Simple: Red Lentil Flatbread', url: 'https://shaneandsimple.com/vegan-red-lentil-flatbread-2-ingredients/', note: 'Based on recipe developer Shane Martin’s published lentil-batter technique. This specialist recipe source supplies the soaking ratio and skillet method; it is not a laboratory-tested food-safety source.' },
  },
];
