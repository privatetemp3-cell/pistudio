import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pi: {
          navy: {
            950: '#060D15',
            900: '#071421',
            850: '#0A1A2A',
            800: '#0E2233',
            700: '#15314A',
          },
          blue: {
            300: '#5BA8FF',
            400: '#087BFF',
            500: '#2B6CF2',
            600: '#1F4CA6',
          },
          soft: '#F5F7FA',
          grey: '#8A93A3',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      boxShadow: {
        'blue-glow': '0 0 0 1px rgba(8,123,255,0.35), 0 10px 40px -8px rgba(8,123,255,0.45)',
        'blue-glow-sm': '0 0 0 1px rgba(8,123,255,0.25), 0 4px 20px -4px rgba(8,123,255,0.30)',
        'card': '0 8px 24px -8px rgba(3,8,15,0.45)',
      },
      animation: {
        'pulse-ring': 'pulse-ring 3s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}

export default config
