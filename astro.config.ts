import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.licenciamentoambientalrio.com.br',
  output: 'static',
  integrations: [tailwind(), mdx(), sitemap({ filter: (page) => !/\/(termos|privacidade)\/?$/.test(page) })],
  build: {
    inlineStylesheets: 'always',
  },
});
