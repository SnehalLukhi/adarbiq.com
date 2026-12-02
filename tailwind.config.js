/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette: white, Royal Blue #2446d8, Cyan #16b9d4, mist #eef3ff, ink #17213a
        royal: {
          DEFAULT: '#2446d8',
          50: '#eef3ff',
          100: '#dce5fb',
          200: '#c3d0f8',
          300: '#93a8f0',
          400: '#5f7ce8',
          500: '#2446d8',
          600: '#1d3bb8',
          700: '#172f96',
          800: '#11246f',
          900: '#0c1a52',
        },
        cyan: {
          DEFAULT: '#16b9d4',
          50: '#eaf8fb',
          100: '#d3f1f7',
          200: '#a6e3ee',
          400: '#4ccde2',
          500: '#16b9d4',
          600: '#0e93aa',
        },
        ink: {
          DEFAULT: '#17213a',
          700: '#2e3a5a',
          600: '#4a5675',
          500: '#5d688a',
          400: '#8e98b6',
        },
        mist: '#eef3ff',
        edge: '#d6e0fa',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(36, 70, 216, 0.05), 0 8px 24px -12px rgba(36, 70, 216, 0.18)',
        lift: '0 2px 4px rgba(36, 70, 216, 0.06), 0 18px 36px -14px rgba(36, 70, 216, 0.32)',
        frame: '0 30px 60px -28px rgba(23, 33, 58, 0.35)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.8)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.45s ease-out both',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        drift: 'drift 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
