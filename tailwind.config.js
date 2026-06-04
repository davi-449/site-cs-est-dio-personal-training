/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carbono: '#0B0C10',
        onyx: '#12131C',
        gold: {
          50: '#fdfbe7',
          100: '#faf7c1',
          200: '#f5ee83',
          300: '#eedf48',
          400: '#e2ca1d',
          500: '#cbb013',
          600: '#a3840c',
          700: '#82620d',
          800: '#D4AF37', // Custom Ouro Champanhe
          900: '#5c400f',
          950: '#342105',
        },
        champagne: '#F3E5AB',
        scientific: '#10B981',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Syne"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-premium': '0 8px 32px 0 rgba(212, 175, 55, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.05)',
      }
    },
  },
  plugins: [],
}
