import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://bhfm-portifolio-xxv.vercel.app',
  integrations: [tailwind()],
  output: 'static',
});
