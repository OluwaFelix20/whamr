import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        wham: '#FF3C2F',
        'wham-dark': '#CC2418',
        ink: '#0D0D0D',
        paper: '#FAFAF8',
        'paper-2': '#F3F2EE',
        'paper-3': '#E8E6E0',
        mint: '#1EDEAA',
        violet: '#6C3FEE',
        gold: '#F5C842',
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '20px',
        xl: '32px',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
export default config
