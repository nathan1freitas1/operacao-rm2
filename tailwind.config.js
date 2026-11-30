/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#06111F', 900: '#0B1F3A', 800: '#12294A', 700: '#1C3A63', 600: '#2A4C7A' },
        gold: { 300: '#DCC59A', 400: '#C6A66E', 500: '#B08D57', 600: '#94733F', 700: '#76592E' },
        off: { DEFAULT: '#F7F5F0', 100: '#FBFAF7', 200: '#EFECE4' },
        steel: { 50: '#F2F5F9', 100: '#E6EBF2', 200: '#C9D3E0', 300: '#A6B4C7', 400: '#8A9BB3', 500: '#5E7491', 600: '#4A5E7A', 700: '#3F536E' },
        ok: { 50: '#ECF7F0', 500: '#2E8B57', 700: '#1F6B41' },
        bad: { 50: '#FCEDEC', 500: '#C0392B', 700: '#962D22' },
        warn: { 50: '#FDF5E6', 500: '#C98A12', 700: '#9A6A0C' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,31,58,.06), 0 4px 16px rgba(11,31,58,.06)',
        lift: '0 8px 28px rgba(11,31,58,.14)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(6px)' }, '100%': { opacity: 1, transform: 'none' } },
        pop: { '0%': { transform: 'scale(.9)', opacity: 0 }, '100%': { transform: 'scale(1)', opacity: 1 } },
      },
      animation: { 'fade-up': 'fadeUp .25s ease-out both', pop: 'pop .2s ease-out both' },
    },
  },
  plugins: [],
}
