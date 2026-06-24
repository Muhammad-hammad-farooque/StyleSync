/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0F0F0F',
        'bg-secondary': '#161616',
        'bg-card': '#1A1A1A',
        'gold-primary': '#C9A96E',
        'gold-light': '#F5E6C8',
        'gold-muted': 'rgba(201, 169, 110, 0.4)',
        'text-primary': '#F0EDE8',
        'text-secondary': '#8A8580',
        'border-subtle': 'rgba(201, 169, 110, 0.12)',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
