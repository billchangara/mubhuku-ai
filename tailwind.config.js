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
        teal: {
          DEFAULT: "#0D9488",
          light: "#CCFBF1",
          dark: "#0F766E",
        },
        mint: {
          DEFAULT: "#10B981",
          light: "#D1FAE5",
          dark: "#065F46",
        },
        coral: {
          DEFAULT: "#F97316",
          light: "#FFEDD5",
        },
        rose: {
          DEFAULT: "#E11D48",
          light: "#FFE4E6",
        },
        sky: {
          DEFAULT: "#0EA5E9",
          light: "#E0F2FE",
        },
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 74, 74, 0.06), 0 4px 12px rgba(15, 74, 74, 0.04)",
        "card-hover": "0 4px 12px rgba(15, 74, 74, 0.10)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 300ms ease-out",
        "scale-in": "scale-in 200ms ease-out",
      },
    },
  },
  plugins: [],
};