/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9", // Sky 500 - vivid enough for both
        secondary: "#64748b", // Slate 500
        accent: "#f43f5e", // Rose 500
        background: "var(--bg-background)",
        surface: "var(--bg-surface)",
        border: "var(--border-color)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
