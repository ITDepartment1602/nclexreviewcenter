/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm academic cream + ink
        paper: '#F7F1E7',
        panel: '#FFFDF8',
        ink: '#2A171B',
        muted: '#7B6A66',
        line: '#E8DECB',
        // Brand: academic burgundy
        brand: {
          50: '#FBEEF0',
          100: '#F6D9DE',
          200: '#E9AEB8',
          300: '#D67E8E',
          400: '#B14E62',
          500: '#8E2A40',
          600: '#6E1B2E',
          700: '#5A1626',
          800: '#49121F',
          900: '#3A0E19',
        },
        // Accent: aged gold
        gold: {
          100: '#F7ECCF',
          200: '#ECD79B',
          300: '#DDBC60',
          400: '#C8A24B',
          500: '#B0852A',
          600: '#8C6720',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Newsreader', 'Georgia', 'serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        nums: ['Newsreader', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(42,23,27,0.04), 0 18px 40px -24px rgba(42,23,27,0.22)',
        lift: '0 30px 60px -28px rgba(90,22,38,0.40)',
        gold: '0 30px 70px -30px rgba(176,133,42,0.55)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(42,23,27,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(42,23,27,0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
