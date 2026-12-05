# Raquel & Company

Website for [raquelandcompany.com](https://raquelandcompany.com), built with React, React Bootstrap and Sass, bundled with [Vite](https://vite.dev). Hosted on AWS Amplify.

## Requirements

Node 24 (see `.nvmrc`). With nvm: `nvm install && nvm use`.

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Dev server at http://localhost:3000 with instant reload |
| `npm run build` | Type-checks, then builds the production site into `build/` (what Amplify deploys) |
| `npm run preview` | Serves the `build/` folder locally to check a production build |
| `npm test` | Runs the tests (Vitest) |
| `npm run lint` | Lints the TypeScript (ESLint) |

## Project layout

- `index.html` – the page shell; Vite injects the app here
- `public/` – files copied as-is (favicon, manifest, robots.txt)
- `src/components/` – one folder per page
- `src/data/` – page content (services, stylists, products, policies…)
- `src/images/` – images; pages that pick an image by file name use `getImage()` from `src/util/images.ts`
- `vite.config.ts` – build, dev server and test config
