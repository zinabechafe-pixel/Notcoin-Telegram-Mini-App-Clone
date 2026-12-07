/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#2e2140',
        cream: '#fff7ef',
        coral: '#ff7a59',
        lavender: '#a98bfa',
        sun: '#ffc94d',
        mint: '#59d6b0',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'ui-rounded', 'Trebuchet MS', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'ui-rounded', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
