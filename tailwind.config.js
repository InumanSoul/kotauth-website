/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--kotauth-${name}) / <alpha-value>)`;

module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      // Every color is a --kotauth-* token from src/styles/global.css; dark values live on html.dark.
      colors: {
        kotauth: {
          primary: token('primary'),
          'primary-light': token('primary-light'),
          'primary-dark': token('primary-dark'),
          'on-hero': token('on-hero'),
          ink: token('ink'),
          hero: token('hero'),
          link: token('link'),
          danger: token('danger'),
          bg: {
            primary: token('bg-primary'),
            secondary: token('bg-secondary'),
            code: token('bg-code'),
          },
          surface: {
            1: token('surface-1'),
            2: token('surface-2'),
            3: token('surface-3'),
          },
          text: {
            primary: token('text-primary'),
            secondary: token('text-secondary'),
            tertiary: token('text-tertiary'),
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        heading: ['var(--font-heading)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
};
