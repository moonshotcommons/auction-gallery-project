/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nouns-yellow': '#FFD23F',
        'nouns-red': '#E93D82',
        'nouns-blue': '#4FB3D9',
        'nouns-green': '#5FBD7A',
        'nouns-cool': '#d5d7e1',
        'nouns-warm': '#e1d7d5',
      },
      fontFamily: {
        'pixel': ['monospace'],
      },
    },
  },
  plugins: [],
}