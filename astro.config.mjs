// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://saurabhshakya.dev',
  integrations: [react(), mdx(), sitemap()],

  // Self-hosted + preloaded fonts with metric-matched fallbacks: the hero no longer
  // reflows when the web fonts arrive.
  fonts: [
    { provider: fontProviders.google(), name: 'Cormorant Garamond', cssVariable: '--font-cormorant', weights: [400, 500, 600], styles: ['normal', 'italic'], subsets: ['latin'], fallbacks: ['Georgia', 'serif'] },
    { provider: fontProviders.google(), name: 'Inter', cssVariable: '--font-inter', weights: [300, 400, 500, 600], styles: ['normal'], subsets: ['latin'], fallbacks: ['system-ui', 'sans-serif'] },
    { provider: fontProviders.google(), name: 'JetBrains Mono', cssVariable: '--font-jbmono', weights: [300, 400, 500, 600], styles: ['normal'], subsets: ['latin'], fallbacks: ['monospace'] },
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});