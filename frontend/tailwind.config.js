/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New color palette
        primary: {
          50: '#fdf8f7',
          100: '#fbeae9',
          200: '#f5d0cc',
          300: '#ebb4b0',
          400: '#dd8c85',
          500: '#DDC3C3', // Light pink
          600: '#c99a92',
          700: '#A64D79', // Deep pink
          800: '#8D5F8C', // Purple
          900: '#6B3F69', // Dark purple
        },
        secondary: '#A376A2', // Lavender
        accent: '#8D5F8C',   // Purple
        dark: '#1A1A1D',     // Almost black
        deepPurple: '#3B1C32', // Deep purple
        richPurple: '#6A1E55', // Rich purple
        lightPink: '#DDC3C3',  // Light pink
        deepPink: '#A64D79',   // Deep pink
      }
    },
  },
  plugins: [],
}