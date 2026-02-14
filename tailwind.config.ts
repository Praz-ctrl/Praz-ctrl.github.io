import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0a0e1a',
          card: '#0f1525',
          border: '#1a2137',
        },
        accent: {
          cyan: '#00d4ff',
          blue: '#0ea5e9',
          purple: '#8b5cf6',
        },
      },
      fontFamily: {
        sans: ['var(--font-sora)'],
        mono: ['var(--font-space-mono)'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': "linear-gradient(to right, #1a2137 1px, transparent 1px), linear-gradient(to bottom, #1a2137 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}
export default config