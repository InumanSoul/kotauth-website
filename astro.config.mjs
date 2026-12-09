import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Only the weights the design uses, Latin subset (covers es and pt-br accents).
const fontFile = (pkg, weight) => `@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2`;
const family = (name, cssVariable, pkg, weights, fallbacks) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks,
  options: {
    variants: weights.map((weight) => ({ weight, style: 'normal', src: [fontFile(pkg, weight)] })),
  },
});

// Static output goes to ./dist, served by Cloudflare Workers static assets.
export default defineConfig({
  site: 'https://kotauth.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'pt-br'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es', 'pt-br': 'pt-BR' },
      },
    }),
  ],
  fonts: [
    family('Space Grotesk', '--font-heading', 'space-grotesk', [500, 700], ['system-ui', 'sans-serif']),
    family('Plus Jakarta Sans', '--font-sans', 'plus-jakarta-sans', [400, 500, 600, 700], ['system-ui', 'sans-serif']),
    family('JetBrains Mono', '--font-mono', 'jetbrains-mono', [400, 500], ['monospace']),
  ],
  server: {
    host: true,
    port: 4321,
  },
});
