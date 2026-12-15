import { z } from 'astro/zod';
import en from '../data/en.json';
import tr from '../data/tr.json';
import techColorsJson from '../data/tech-colors.json';

/**
 * Content contract for src/data/<locale>.json. Every locale file is parsed
 * against this schema at build time, so a malformed content edit fails
 * `npm run build` (and CI) instead of shipping a broken page.
 */
const description = z.union([z.string(), z.array(z.string())]);
const externalUrl = z.url({ protocol: /^https?$/ });

const schema = z.object({
  meta: z.object({
    title: z.string(),
    description: z.string(),
    locale: z.string(),
  }),
  navigation: z.object({
    name: z.string(),
    title: z.string(),
    bio: z.string().optional(),
    social: z.object({
      github: externalUrl.optional(),
      linkedin: externalUrl.optional(),
    }),
    // Top navigation labels, keyed by section id (see src/lib/sections.js).
    sections: z.record(z.string(), z.string()).optional(),
  }),
  about: z.object({
    heading: z.string(),
    content: z.string(),
    showMore: z.string().optional(),
    showLess: z.string().optional(),
  }),
  experience: z.object({
    heading: z.string(),
    items: z.array(
      z.object({
        id: z.string(),
        company: z.string(),
        // Company logo: a path in public/ (e.g. "/mtr.jpeg") or an http(s) URL.
        image: z.string().optional(),
        role: z.string(),
        period: z.string(),
        description,
        url: externalUrl.optional(),
        techs: z.array(z.string()),
      }),
    ),
  }),
  projects: z.object({
    heading: z.string(),
    // "feature" (default): full cards with gallery, alternating sides on wide
    // screens. "grid": compact 2-column cards (cover, title, summary, tags).
    layout: z.enum(['feature', 'grid']).optional(),
    items: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        // Shown under the name as "@ Company"; linked when companyUrl is set.
        company: z.string().optional(),
        companyUrl: externalUrl.optional(),
        // Meta row: "<period> · <role> · <context>", e.g. "2025 · Backend / DevOps · Solo project".
        period: z.object({ display: z.string() }),
        role: z.string().optional(),
        context: z.string().optional(),
        // Card: a 1-2 sentence summary (defaults to the first point of
        // details). The card's expandable "View details" panel shows details,
        // highlights and metrics.
        summary: z.string().optional(),
        highlights: z.array(z.string()).optional(),
        // Full text (a paragraph or a list of points).
        details: description,
        // Small stat boxes, e.g. { "value": "400+", "label": "ship-based servers" }.
        metrics: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
        techs: z.array(z.string()),
        // Screenshots: none, one, or several. Each is a path in public/, an
        // http(s) URL, or { src, alt }.
        images: z.array(z.union([z.string(), z.object({ src: z.string(), alt: z.string().optional() })])).optional(),
        // Optional links (shown in the card's details panel, or in the card
        // footer when there is no panel); each renders only when set.
        links: z
          .object({
            demo: externalUrl.optional(),
            github: externalUrl.optional(),
          })
          .optional(),
        // Not publicly reachable: shows a "Private network" badge instead of links.
        private: z.boolean().optional(),
      }),
    ),
    // Labels (all optional, English defaults in the components).
    viewAll: z.string().optional(),
    showLess: z.string().optional(),
    viewDetails: z.string().optional(),
    hideDetails: z.string().optional(),
    liveDemo: z.string().optional(),
    sourceCode: z.string().optional(),
    privateNetwork: z.string().optional(),
    highlightsHeading: z.string().optional(),
    openImage: z.string().optional(),
    closeImage: z.string().optional(),
    previousImage: z.string().optional(),
    nextImage: z.string().optional(),
  }),
  certificates: z
    .object({
      heading: z.string(),
      verifiedLabel: z.string(),
      completedLabel: z.string(),
      items: z.array(
        z.object({
          title: z.string(),
          badge: z.string(),
          verified: z.boolean(),
          url: externalUrl.optional(),
        }),
      ),
    })
    .optional(),
});

const parse = (locale, data) => {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in src/data/${locale}.json:\n${z.prettifyError(result.error)}`);
  }
  return data;
};

export const locales = [
  { code: 'en', label: 'EN', hreflang: 'en' },
  { code: 'tr', label: 'TR', hreflang: 'tr' },
];

export const defaultLocale = 'en';

const content = {
  en: parse('en', en),
  tr: parse('tr', tr),
};

export const getContent = (locale) => content[locale];

/**
 * Technology chip colors (src/data/tech-colors.json): one hex color per
 * technology name, exactly as written in the "techs" arrays. Technologies
 * without an entry use the primary blue.
 */
const techColors = z.record(z.string(), z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Use a 6-digit hex color, e.g. #F7DF1E')).parse(techColorsJson);

export const getTechColor = (tech) => techColors[tech] ?? null;

/** Prefix a site-relative path with the configured base path. */
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
