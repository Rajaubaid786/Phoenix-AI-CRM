/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        bg: '#0a0a0a',
        card: '#111111',
        soft: '#1a1a1a',
        primary: '#f97316',
        'primary-hover': '#ea6c10',
        text: '#f0f0f0',
        subtext: '#888888',
      }
    },
  },
  plugins: [],
}