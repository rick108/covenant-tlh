import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://covenant-tlh.org',
  output: 'static',
  adapter: cloudflare({
    // Pre-optimize local <Image /> assets at build time for Cloudflare Pages
    imageService: 'compile',
  }),
  vite: {
    plugins: [tailwindcss()],
  },
});
