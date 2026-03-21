/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        ui: ['"Outfit"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        g: {
          50:  '#FFFAED',
          100: '#FFF0C2',
          200: '#FFD966',
          300: '#F5C230',
          DEFAULT: '#D4930A',
          500: '#B87A06',
          600: '#9A6304',
        },
        n: {
          950: '#080709',
          900: '#0E0D10',
          800: '#141318',
          750: '#18171C',
          700: '#1E1D23',
          600: '#252430',
          500: '#353440',
          400: '#4E4D5C',
          300: '#6E6D7E',
          200: '#9896A8',
          100: '#C5C3D0',
          50:  '#EDECF2',
        },
      },
    },
  },
  plugins: [],
}
