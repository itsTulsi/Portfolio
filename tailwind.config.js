/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0A0A0A',
        surface: '#111111',
        raised: '#1A1A1A',
        line: '#2A2A2A',
        edge: '#6B6B6B',
        fg: { DEFAULT: '#F5F5F5', 2: '#B8B8B8', 3: '#8F8F8F' },
        vermilion: { DEFAULT: '#FF6240', hover: '#FF7A5C' },
        sand: '#E9D8BC',
        steel: '#8DB4DC',
        plum: '#33204D',
      },
      fontFamily: { sans: ['"Anek Latin"', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '1200px' },
    },
  },
  plugins: [],
};
