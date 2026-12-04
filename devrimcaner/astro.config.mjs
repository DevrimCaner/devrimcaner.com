import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output for GitHub Pages. The custom domain (public/CNAME) serves the
// site from the root. BASE_PATH is only needed when publishing to a project
// subpath such as https://<user>.github.io/<repo>/ — the deploy workflow
// passes it through from actions/configure-pages.
export default defineConfig({
  site: 'https://devrimcaner.com',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
