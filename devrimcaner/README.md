# devrimcaner.com

A static, bilingual (English / Turkish) portfolio built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), in plain JavaScript. The build output is plain HTML, CSS, and a few small scripts: no backend or server runtime.

## Requirements

- Node.js 22.23.4 or later (see `.nvmrc`)
- npm 10 or later

## Local development

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

## Routes

| URL    | Page                                                                                       |
| ------ | ------------------------------------------------------------------------------------------ |
| `/en/` | English portfolio (`src/data/en.json`)                                                     |
| `/tr/` | Turkish portfolio (`src/data/tr.json`)                                                     |
| `/`    | Sends visitors to their saved language (or English), keeping any `#section` anchor         |
| 404    | `src/pages/404.astro`, served by GitHub Pages for unknown URLs                             |

The language picker in the header switches between `/en/` and `/tr/` and remembers the choice (localStorage `portfolio-language`). The light/dark switch defaults to dark and remembers the choice (localStorage `portfolio-theme`).

## Editing content

Edit `src/data/en.json` and `src/data/tr.json`, then commit and push. Both files follow the same shape, which `src/lib/content.js` validates at build time — a missing field or malformed URL fails `npm run build` with a message naming the file and field.

- Every project and experience entry needs a unique `id`.
- Project and experience `url` values are optional; when present they must be `http(s)` URLs.
- `description` is either a string (one paragraph) or an array of strings (bullet list).
- Experience `image` is an optional company logo: a path to an image in `public/` (e.g. `/mtr.jpeg`) or an `http(s)` URL. Square images work best. When it is missing, or the file does not exist in `public/`, `public/company-default.svg` is shown instead.
- Certificate `badge` is a path to an image in `public/` (e.g. `/certificates/harvard.png`). Add an optional `url` to make the whole certificate card open that link in a new tab.
- Technology chip colors live in `src/data/tech-colors.json` (technology name → hex color, names exactly as in the `techs` arrays). Change a color there and it updates everywhere; a technology without an entry uses the primary blue.
- `navigation.sections` holds the top-menu labels (`about`, `projects`, `certificates`, `experience`).
- `about.showMore` / `about.showLess` and `projects.showAll` are the button labels. About text longer than ~400 characters is shortened with "Show more"; only the first two projects are shown until "Show all" is clicked (both limits are constants at the top of `About.astro` and `Projects.astro`).
- `skills` is kept in the files but not rendered, as before. `src/data/data.json` is an older, unused copy of the content kept for reference.

## Project structure

- `src/pages/` — routes: `[lang]/index.astro` (both locales), `index.astro` (language redirect), `404.astro`.
- `src/layouts/BaseLayout.astro` — `<head>` metadata, hreflang alternates, and the pre-paint theme script.
- `src/components/` — page sections and UI, in page order: `Header` (top navigation), `Profile`, `About`, `Projects`, `Certificates`, `Experience`. The interactive parts (theme switch, language picker, mobile menu, Show more / Show all, scroll-to-top) are Astro components with small inline scripts; no client framework is shipped. Without JavaScript, all text and projects are simply shown in full.
- `src/lib/` — content loading/validation and shared constants.
- `src/styles/global.css` — Tailwind entry point and the color palette for both schemes (edit the `--c-*` variables to retheme).
- `public/` — static assets, favicon, `robots.txt`, `sitemap.xml`, and the custom-domain `CNAME` file.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` or `dev` (and on manual dispatch): `npm ci`, `npm audit --omit=dev`, `npm run build`, then publishes `dist/` to GitHub Pages. Pull requests are audited and built by `.github/workflows/ci.yml`.

The site is served from the custom domain in `public/CNAME`, so it builds at the root. If it is ever published under a project path (`<user>.github.io/<repo>/`), the workflow passes that path to the build as `BASE_PATH` automatically.

Static hosting cannot add response headers. Configure CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, and frame protection at the hosting/CDN layer.
