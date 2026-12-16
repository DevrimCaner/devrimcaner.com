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
- Experience `url` and project `companyUrl` / `links.demo` / `links.github` are optional; when present they must be `http(s)` URLs.
- `description` is either a string (one paragraph) or an array of strings (bullet list).
- Projects (`projects.items`), all fields optional except `id`, `name`, `period`, `details` and `techs`. Each project gets a card on the home page; its "View details" button expands a panel inside the card (no separate page). Link to `#<id>` (e.g. `#devops-lab-maritimetrainer`) to open a card's details on load. `<Projects singleOpen>` makes the panels an accordion (default: cards open independently).
  - `name` and `company` (shown as "@ Company", linked by `companyUrl`).
  - Meta line: `period.display`, `role`, `context` → "2025 · Backend / DevOps · Solo project".
  - `summary`: 1-2 sentences for the card (max 3 lines; defaults to the first point of `details`).
  - `details`: the full text (a list of points or one paragraph); `highlights` (list) and `metrics` (e.g. `{ "value": "400+", "label": "ship-based servers" }`): shown in the card's details panel. A card with none of these gets no "View details" button.
  - `techs`: the card shows the first 4 plus a "+N" badge, using the same `TechBadge` component as the Experience section (colors from `src/data/tech-colors.json`).
  - `links`: `github` ("Source code") is always in the card footer, right of "View details"; `demo` ("Live demo") is shown at the bottom of the details panel (or in the card footer when there is no panel). `private: true` shows a "Private network" note when there is no GitHub/demo link.
  - `images` (optional; leaving it out and `[]` are the same): only the project's own images, there is never a fallback to other images. Each is a path in `public/` (e.g. `/projects/devops-lab/dashboard.svg`), an `http(s)` URL, or `{ "src": "...", "alt": "..." }` (otherwise "<name> screenshot N"). Shown at 16:10, so 1280×800 screenshots fit best.
    - Several images: image left, content right; up to 3 thumbnails (the third shows "+N"), a "‹ 1 / 3 ›" control, dots on phones; Clicking the image opens it full-screen.
    - One image: just the image (no thumbnails, counter or dots).
    - No images: a single-column, text-only card with no image area of any kind.
    - Missing local files are skipped at build time (with a warning); images that fail to load in the browser are removed, and with none left the card switches to the text-only layout.
  - `projects.layout`: `"feature"` (default; image left, content right from 900px) or `"grid"` (compact 2-column cards). The first 2 projects are shown, the rest behind "View all projects" (`INITIAL_VISIBLE` in `Projects.astro`).
  - Labels: `viewAll`, `showLess`, `viewDetails`, `hideDetails`, `liveDemo`, `sourceCode`, `privateNetwork`, `highlightsHeading`, `openImage`, `closeImage`, `previousImage`, `nextImage`.
- Experience `image` is an optional company logo: a path to an image in `public/` (e.g. `/mtr.jpeg`) or an `http(s)` URL. Square images work best. When it is missing, or the file does not exist in `public/`, `public/company-default.svg` is shown instead.
- Certificates (`certificates.items`): `{ id, name, issuer?, logo, logoAlt?, logoBg?, issuedAt?, expectedDate?, status, credentialId?, verifyUrl?, order? }`. Adding one needs no component changes.
  - `status`: `"verified"`, `"in-progress"` or `"expired"`. Dates are `"YYYY-MM"` or `"YYYY"` (shown as "Issued Aug 2025"; `expectedDate` as "Expected Mar 2027" next to the In progress badge).
  - `logo`: an image in `public/` (e.g. `/certificates/harvard.png`) shown in a fixed square tile (64px, 56px on phones; use images of at least 128px). `logoBg`: `"dark"` (default), `"light"` (solid light tile for grey/dark/low-contrast logos, e.g. the grey AWS badges) or `"none"` (no tile).
  - `verifyUrl` makes the whole card a link to the credential (new tab); without it the card is static.
  - Order: by `order` if given, otherwise verified first, then in progress, then expired, newest first. The first 4 are shown, the rest behind "View all certificates (N)" (`INITIAL_VISIBLE_CERTS` in `Certificates.astro`).
  - Labels: `verified`, `inProgress`, `expired`, `issued`, `expected`, `credentialId`, `viewCredential`, `viewAll`, `showLess`.
- Technology badges are neutral grey by default; a technology's brand color only shows on hover (pointer devices). Colors live in `src/data/tech-colors.json` (technology name → hex color; matching ignores case and surrounding spaces), passed to the badge as the `--brand` CSS variable. Keep colors at 4.5:1 contrast or better on the dark card background; light mode darkens them automatically. A technology without an entry just brightens to the normal text color on hover, and the dev server logs a warning for it. Badges never use the primary blue, which is reserved for links.
- `navigation.sections` holds the top-menu labels (`about`, `projects`, `certificates`, `experience`).
- `navigation.labels` holds the navbar's aria-labels (`sectionsNav`, `openMenu`, `closeMenu`, `mobileNav`, `language`, `switchToLight`, `switchToDark`), and `navigation.languageNames` the names in the language menu (`{ "en": "English", "tr": "Türkçe" }`). The current section is highlighted while scrolling (scroll-spy).
- `about.showMore` / `about.showLess` are the About button labels. About text longer than ~400 characters is shortened with "Show more"; the limit is a constant at the top of `About.astro`.
- `skills` is kept in the files but not rendered, as before. `src/data/data.json` is an older, unused copy of the content kept for reference.

## Project structure

- `src/pages/` — routes: `[lang]/index.astro` (both locales), `index.astro` (language redirect), `404.astro`.
- `src/layouts/BaseLayout.astro` — `<head>` metadata, hreflang alternates, and the pre-paint theme script.
- `src/lib/layout.js` — the page container (max width + side padding) shared by the header and every section; change it there only.
- `src/components/` — page sections and UI, in page order: `Header` (top navigation), `Profile`, `About`, `Projects`, `Certificates`, `Experience`. The interactive parts (theme switch, language picker (a custom dropdown; a segmented control in the mobile menu), mobile menu, Show more / Show all, scroll-to-top) are Astro components with small inline scripts; no client framework is shipped. Without JavaScript, all text and projects are simply shown in full.
- `src/lib/` — content loading/validation and shared constants.
- `src/styles/global.css` — Tailwind entry point and the color palette for both schemes (edit the `--c-*` variables to retheme).
- `public/` — static assets, favicon, `robots.txt`, `sitemap.xml`, and the custom-domain `CNAME` file.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` (and on manual dispatch): `npm ci`, `npm audit --omit=dev`, `npm run build`, then publishes `dist/` to GitHub Pages. Pull requests are audited and built by `.github/workflows/ci.yml`. Only `main` may deploy (the `github-pages` environment rejects other branches), so `dev` is not deployed; merge it into `main` to publish.

The site is served from the custom domain in `public/CNAME`, so it builds at the root. If it is ever published under a project path (`<user>.github.io/<repo>/`), the workflow passes that path to the build as `BASE_PATH` automatically.

Static hosting cannot add response headers. Configure CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, and frame protection at the hosting/CDN layer.
