import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './context/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        turmeric: '#FFC21A',
        char: '#21140C',
        chilli: '#C8210F',
        'chilli-dark': '#A3180A',
      },
      fontFamily: {
        sign: ['var(--font-overpass)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
