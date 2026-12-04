/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        econet: {
          DEFAULT: "#0F4A4A",
          dark: "#0A3636",
          light: "#1A6B6B",
        },
        ecocash: {
          DEFAULT: "#0057B8",
          light: "#E8F1FB",
        },
        surface: "#F7F9F8",
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};