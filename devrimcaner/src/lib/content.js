import { z } from 'astro/zod';
import en from '../data/en.json';
import tr from '../data/tr.json';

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
  }),
  about: z.object({
    heading: z.string(),
    content: z.string(),
  }),
  experience: z.object({
    heading: z.string(),
    items: z.array(
      z.object({
        id: z.string(),
        company: z.string(),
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
    items: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        description,
        url: externalUrl.optional(),
        period: z.object({ display: z.string() }),
        techs: z.array(z.string()),
      }),
    ),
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

/** Prefix a site-relative path with the configured base path. */
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
