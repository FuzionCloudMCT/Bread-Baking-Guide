export const topics = [
  {
    slug: 'equipment-needed',
    title: 'Equipment Needed',
    shortTitle: 'A few good tools',
    category: 'THE ESSENTIALS',
    description: 'Start simple. Discover the everyday tools that help turn a little flour and water into something wonderful.',
    introduction: 'You do not need a professional kitchen to bake a beautiful loaf. A mixing bowl, a reliable scale, and a little space to work are a lovely place to begin.',
    next: 'A practical guide to bowls, scales, baking pans, and the tools worth making room for.',
    icon: 'bowl',
  },
  {
    slug: 'types-of-bread',
    title: 'Types of Bread',
    shortTitle: 'Find your favorite loaf',
    category: 'A WORLD OF BREAD',
    description: 'Crusty, soft, rustic, or rich. Get to know the loaves that make every table a little more inviting.',
    introduction: 'From a crisp baguette to a soft sandwich loaf, bread takes countless delicious forms. Each has its own texture, traditions, and place at the table.',
    next: 'An introduction to familiar loaves, their textures, and what makes each one special.',
    icon: 'loaf',
  },
  {
    slug: 'basic-recipes',
    title: 'Basic Recipes',
    shortTitle: 'Your first homemade loaf',
    category: 'LET’S GET BAKING',
    description: 'A little patience, a few ingredients, and a delicious place to start. Make your first bake a happy one.',
    introduction: 'A great first loaf does not have to be complicated. We will start with approachable recipes and clear steps, leaving plenty of room to learn as you bake.',
    next: 'Beginner-friendly recipes with ingredient measurements, timing, and step-by-step instructions.',
    icon: 'recipe',
  },
  {
    slug: 'share-your-favorites',
    title: 'Share Your Favorites',
    shortTitle: 'Better when shared',
    category: 'AROUND THE TABLE',
    description: 'There is a story behind every favorite loaf. This will be a place for yours.',
    introduction: 'Maybe it is the loaf your family always makes, a new recipe you love, or a happy first attempt. Bread brings people together, and we look forward to making room for your stories.',
    next: 'A space for favorite breads, baking stories, and inspiration from fellow home bakers. Submissions are not available yet.',
    icon: 'loaf',
  },
  {
    slug: 'about-us',
    title: 'About Us',
    shortTitle: 'A love of simple things',
    category: 'OUR LITTLE CORNER',
    description: 'A welcoming guide for curious people who want to make bread at home.',
    introduction: 'This guide is growing into a friendly starting point for home bread baking. Our idea is simple: make the basics feel approachable, celebrate the process, and enjoy what comes out of the oven.',
    next: 'More about the people and purpose behind this guide.',
    icon: 'bowl',
  },
] as const;

export function pageUrl(slug = '') {
  return `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${slug ? `${slug}/` : ''}`;
}
