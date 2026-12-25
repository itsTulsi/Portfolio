/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: 'rgb(var(--rgb-night) / <alpha-value>)',
        surface: 'rgb(var(--rgb-surface) / <alpha-value>)',
        raised: 'rgb(var(--rgb-raised) / <alpha-value>)',
        line: 'rgb(var(--rgb-line) / <alpha-value>)',
        edge: 'rgb(var(--rgb-edge) / <alpha-value>)',
        ink: 'rgb(var(--rgb-ink) / <alpha-value>)',
        'on-vermilion': 'rgb(var(--rgb-on-vermilion) / <alpha-value>)',
        fg: {
          DEFAULT: 'rgb(var(--rgb-fg) / <alpha-value>)',
          2: 'rgb(var(--rgb-fg-2) / <alpha-value>)',
          3: 'rgb(var(--rgb-fg-3) / <alpha-value>)',
        },
        vermilion: {
          DEFAULT: 'rgb(var(--rgb-vermilion) / <alpha-value>)',
          hover: 'rgb(var(--rgb-vermilion-hover) / <alpha-value>)',
        },
        sand: {
          DEFAULT: 'rgb(var(--rgb-sand) / <alpha-value>)',
          fg: 'rgb(var(--rgb-sand-fg) / <alpha-value>)',
        },
        steel: {
          DEFAULT: 'rgb(var(--rgb-steel) / <alpha-value>)',
          card: 'rgb(var(--rgb-steel-card) / <alpha-value>)',
        },
        plum: 'rgb(var(--rgb-plum) / <alpha-value>)',
      },
      fontFamily: { sans: ['"Anek Latin"', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '1200px' },
    },
  },
  plugins: [],
};
