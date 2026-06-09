/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: '#E8871A',
        'deep-red': '#8B1E3F',
        gold: '#C8962C',
        ivory: '#FFF8ED',
        'kolkata-dark': '#1A1130',
        sage: '#4A7C59',
        terracotta: '#C45C26',
        cream: '#F5EDD8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        hind: ['"Hind Siliguri"', 'Hind', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fadeUp': 'fadeUp 0.6s ease-out forwards',
        'glow': 'glow 2.5s ease-in-out infinite',
        'wave': 'wave 1.2s ease-in-out infinite',
      },
      keyframes: {
        float: { '0%,100%': {transform:'translateY(0)'}, '50%': {transform:'translateY(-10px)'} },
        fadeUp: { 'from': {opacity:'0',transform:'translateY(20px)'}, 'to': {opacity:'1',transform:'translateY(0)'} },
        glow: { '0%,100%': {boxShadow:'0 0 15px rgba(232,135,26,.3)'}, '50%': {boxShadow:'0 0 35px rgba(232,135,26,.7)'} },
        wave: { '0%,100%': {transform:'scaleY(0.4)'}, '50%': {transform:'scaleY(1.6)'} },
      }
    }
  },
  plugins: []
}
