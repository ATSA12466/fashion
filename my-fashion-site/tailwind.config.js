/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0b0b0b',
          white: '#ffffff',
          gold: '#b6934c',
          'gold-light': '#d4b778',
          'gold-dark': '#8a6e35',
        }
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmerMove 3s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        shimmerMove: {
          '0%': { left: '-120%' },
          '50%': { left: '120%' },
          '100%': { left: '120%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
    },
  },
  plugins: [],
}