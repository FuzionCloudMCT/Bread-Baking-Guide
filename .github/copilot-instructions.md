# Astro Demo Site Guidelines

## Project Overview & Tech Stack
- Framework Astro (v7+) using TypeScript (`strict` mode).
- Goal Build fast, lightweight, content-driven demo sites with zero client-side JavaScript by default.
- Styling Standard semantic HTML with scoped `style` blocks inside `.astro` components, plus CSS custom properties (variables) in a global stylesheet (`srcstylesglobal.css`). Do not install Tailwind or external UI libraries unless explicitly requested.

## Architecture & Directory Structure
- `srcpages` — File-based routing (`.astro` or `.md` files).
- `srclayouts` — Reusable page shells (`BaseLayout.astro`) containing `html`, `head`, global styles, and navigationfooter slots.
- `srccomponents` — Small, modular, single-purpose `.astro` UI components.
- `srccontent.config.ts` — Content Collections using the Content Layer API (`glob()` or `file()` loaders) and `z` imported from `astrozod`.
- outDir is `./docs` for publishing to GitHub pages - please keep base paths in mind for internal links

## Coding Conventions
- Zero-JS First Keep components static HTMLCSS whenever possible. Only add `script` tags or `client` directives when interactive browser behavior is strictly required.
- Component Props Always define a TypeScript `interface Props` at the top of the `---` frontmatter block and destructure from `Astro.props`.
- HTML & Accessibility Use semantic HTML5 elements (`header`, `main`, `section`, `article`, `nav`, `footer`), proper heading hierarchy, and descriptive `alt` text on all images.
- Assets Place static images in `srcassets` and render them with Astro's built-in `Image ` component from `astroassets` for automatic optimization.

## Commands & Workflow
- Dev server `npm run dev`
- Production build & type check `npm run build`
- Before finishing a feature or page, verify there are no TypeScript or Astro build errors.
