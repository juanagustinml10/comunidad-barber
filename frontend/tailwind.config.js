/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Impact', 'Haettenschweiler', 'sans-serif'],
      },
      colors: {
        ink: '#0a0a0b',
        carbon: '#121214',
        graphite: '#18181b',
        line: '#26262a',
        bone: '#f4f1ea',
        muted: '#9b9ba1',
        brass: '#c9a45c',
        'brass-soft': '#e0c793',
      },
    },
  },
  plugins: [],
}
