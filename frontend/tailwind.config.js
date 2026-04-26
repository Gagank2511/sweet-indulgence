/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pink: { DEFAULT: '#E8547A', light: '#FFF0F4', medium: '#F5C0CD', dark: '#C43360' },
        cream: '#FAF8F6',
        brown: '#4A2C2A',
        gold: '#C9A84C',
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", 'serif'],
        sans: ["'DM Sans'", 'sans-serif'],
      },
    },
  },
  plugins: [],
  important: '#root',
};
