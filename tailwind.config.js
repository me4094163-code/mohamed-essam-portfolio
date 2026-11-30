/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#060B19',
        lightBg: '#F8FAFC',
        aiCyan: '#06B6D4',
        dataTeal: '#10B981',
        biAmber: '#F59E0B',
      },
    },
  },
  plugins: [],
}
