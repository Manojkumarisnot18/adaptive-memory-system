/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'due': '#EF4444',      // Red
        'upcoming': '#F59E0B', // Yellow
        'mastered': '#10B981', // Green
      },
    },
  },
  plugins: [],
}
