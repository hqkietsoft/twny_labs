/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        twny: {
          purple: '#7B2FF7',
          pink: '#F72585',
          blue: '#4361EE',
          yellow: '#FFD60A',
          dark: '#0B0914',
          card: '#161224',
          gray: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Fredoka', 'Quicksand', 'sans-serif'],
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px #000000',
        'neo-lg': '8px 8px 0px 0px #000000',
        'neo-pink': '4px 4px 0px 0px #F72585',
        'neo-purple': '4px 4px 0px 0px #7B2FF7',
        'neo-yellow': '4px 4px 0px 0px #FFD60A',
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
}
