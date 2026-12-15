import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { withBase } from './content.js';

const isRemote = (src) => /^https?:\/\//.test(src ?? '');

/**
 * Does a local image ("/projects/x.png", served from public/) exist?
 * Remote http(s) images are always assumed to exist. A missing local file
 * prints a build warning so a typo in the JSON is easy to spot.
 */
export const imageExists = (src, context = 'image') => {
  if (!src) return false;
  if (isRemote(src)) return true;
  const exists = existsSync(join(process.cwd(), 'public', src));
  if (!exists) console.warn(`[${context}] Image not found in public/: ${src}`);
  return exists;
};

/** URL to use in <img src>: remote URLs as-is, local paths with the base path. */
export const imageUrl = (src) => (isRemote(src) ? src : withBase(src));
