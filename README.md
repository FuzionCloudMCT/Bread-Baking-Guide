# The Bread Table

A small, static Astro site exploring the basics of home bread baking. The home page is complete; the five topic pages are starting points for future content.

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

Before publishing to a project repository on GitHub Pages, set `base` in `astro.config.mjs` to the repository path (for example `/Bread-Baking-Guide`) and set `site` to the public origin. Internal navigation uses Astro's configured base path.

The bread illustration and icons are original SVG artwork stored locally. The site has no client-side JavaScript or external UI dependencies. Sharing submissions are not implemented.
