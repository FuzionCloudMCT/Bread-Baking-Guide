# The Bread Table

A small Astro site exploring the basics of home bread baking, with a searchable equipment catalogue, five illustrated cultural bread profiles, five source-based recipes, a browser-local favorites board, and a fictional About Us story.

## Local development

Use Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

## Production preview

```sh
npm run build
npm run preview
```

The build runs Astro's TypeScript checks and writes the static site to `docs`.

Development and preview use the `/Bread-Baking-Guide/` base path; open the address printed by Astro, normally `http://127.0.0.1:4321/Bread-Baking-Guide/`.

## GitHub Pages

The site is configured for `https://fuzioncloudmct.github.io/Bread-Baking-Guide/`. The `site` and `base` settings in `astro.config.mjs` keep assets and internal links within the project path.

The workflow in `.github\workflows\deploy.yml` builds the site with Node.js 24, runs the comment storage tests, and deploys `docs` using GitHub Pages Actions after each push to `main`. It can also be started manually from the Actions tab. Generated files remain ignored locally; no separate deployment branch is needed.

The bread illustrations and icons are original SVG artwork stored locally. Only the equipment search and local favorites board need client-side JavaScript. Bread stories and recipes are static; recipes expand with native HTML details elements. There are no external UI dependencies.

## Equipment catalogue

Product copy, category, shopping links, and review-source evidence live in `src\data\equipment.ts`. Replace each `amazonUrl` with your own destination URL before production. Evidence links are separate from shopping links so their provenance can be retained when destinations change.

The catalogue uses original category illustrations, not product photos. Review snapshots come from indexed pages, sometimes from other Amazon marketplaces, and are not live US ratings. Each visible score names its source; unavailable scores are explicitly identified rather than estimated. Recheck exact models, ratings, availability, compatibility, and any required affiliate disclosures before publishing.

## Bread stories and recipes

The five cultural profiles live in `src\data\breads.ts`; the five recipes live in `src\data\recipes.ts`. Each includes a source link and a note on what it supports. Recipe instructions are original adaptations of published formulas, not claims of in-house testing. The lentil recipe is a skillet flatbread, not a risen loaf. Illustrations are stored in `src\assets` and rendered with Astro Image.

## Browser-local comments

The favorites board requires no login or backend. Comments are stored under `the-bread-table.favorites.v1` in localStorage for the current origin and browser profile; they are not public or synced across devices. A localhost preview and a deployed site have separate storage. Private browsing, clearing site data, and browser storage policies can affect persistence. Anyone using the browser profile can remove its comments.

Stored data is validated before display and rendered as plain text. Failed reads and writes display an error, and failed saves preserve the draft. The page supports individual removal and a confirmed local reset. This is a local demo board, not a production multi-user comment service.

Run the storage regression tests with:

```sh
node --test tests/favorites-storage.test.mjs
```

The About Us people, story, village, and contact information are explicitly fictional. Replace these placeholders before a real-world launch; the `.example` email address does not accept mail.
