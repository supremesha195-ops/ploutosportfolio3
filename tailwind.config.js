/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}", // Scan all JS/TS/JSX/TSX files in the current directory and subdirectories
  ],
  darkMode: 'class', // Enable dark mode based on 'dark' class on HTML
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      colors: {
        // Define custom theme colors for easier use with Tailwind classes
        // These can replace the explicit CSS variables if you update your components to use them
        // For now, these are mainly for reference or future component updates
        'primary-bg-dark': '#1F2022', // Rich Gray
        'accent-gold': '#D4AF37',   // Metallic Gold
        'text-light-dark': '#E0E0E0', // Off-white for main text
        'text-medium-dark': '#A0A0A0', // Light gray for secondary text
        'bg-card-dark': '#2A2B2D',  // Slightly lighter rich gray for cards/sections
        'bg-darker-dark': '#1A1B1D', // Slightly darker rich gray for deeper sections/hover
        'border-dark-dark': '#333436', // Dark border
        'focus-offset-dark': '#000', // Black for strong focus ring contrast
      },
    },
  },
  plugins: [],
};