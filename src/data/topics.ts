export const topics = [
  {
    slug: 'equipment-needed',
    title: 'Equipment Needed',
    shortTitle: 'A few good tools',
    category: 'THE ESSENTIALS',
    description: 'Start simple. Discover the everyday tools that help turn a little flour and water into something wonderful.',
    icon: 'bowl',
  },
  {
    slug: 'types-of-bread',
    title: 'Types of Bread',
    shortTitle: 'Find your favorite loaf',
    category: 'A WORLD OF BREAD',
    description: 'Crusty, soft, rustic, or rich. Get to know the loaves that make every table a little more inviting.',
    icon: 'loaf',
  },
  {
    slug: 'basic-recipes',
    title: 'Basic Recipes',
    shortTitle: 'Your first homemade loaf',
    category: 'LET’S GET BAKING',
    description: 'A little patience, a few ingredients, and a delicious place to start. Make your first bake a happy one.',
    icon: 'recipe',
  },
  {
    slug: 'share-your-favorites',
    title: 'Share Your Favorites',
    shortTitle: 'Better when shared',
    category: 'AROUND THE TABLE',
    description: 'There is a story behind every favorite loaf. Keep a note of yours on this browser.',
    icon: 'loaf',
  },
  {
    slug: 'about-us',
    title: 'About Us',
    shortTitle: 'A love of simple things',
    category: 'OUR LITTLE CORNER',
    description: 'A welcoming guide for curious people who want to make bread at home.',
    icon: 'bowl',
  },
] as const;

export function pageUrl(slug = '') {
  return `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${slug ? `${slug}/` : ''}`;
}
