# Raquel & Company

Website for [raquelandcompany.com](https://raquelandcompany.com), built with React, React Bootstrap and Sass, bundled with [Vite](https://vite.dev). Hosted on AWS Amplify.

## Requirements

Node 24 (see `.nvmrc`). With nvm: `nvm install && nvm use`.

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Dev server at http://localhost:3000 with instant reload |
| `npm run build` | Type-checks, builds the production site into `build/` (what Amplify deploys), then prerenders each page and writes `sitemap.xml` and `404.html` |
| `npm run preview` | Serves the `build/` folder locally to check a production build |
| `npm test` | Runs the tests (Vitest) |
| `npm run lint` | Lints the TypeScript (ESLint) |

## Project layout

- `index.html` – the page shell; Vite injects the app here
- `public/` – files copied as-is (favicon, manifest, robots.txt)
- `src/components/` – one folder per page
- `src/data/` – page content (services, stylists, products, policies…); `seo.ts` has each page's title and description. A new page needs a route in `App.tsx` and an entry in `seo.ts`
- `scripts/prerender.js` – last step of the build, turns each page into its own HTML file
- `src/images/` – images; pages that pick an image by file name use `getImage()` from `src/util/images.ts`
- `vite.config.ts` – build, dev server and test config

## Amplify rewrite rule

The rules live in the Amplify console (Hosting > Rewrites and redirects), not in this repo. The usual single-page-app rule, which rewrites every path without a known file extension to `/index.html`, must not be used: it hides the prerendered pages and `sitemap.xml`. Use this as the only catch-all rule instead:

```json
[{ "source": "/<*>", "target": "/404.html", "status": "404" }]
```
