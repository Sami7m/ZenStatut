const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      fontFamily: {
        sans: ["Manrope", ...defaultTheme.fontFamily.sans]
      },
      colors: {
        brand: {
          green: "#10B981",
          blue: "#3B82F6",
          dark: "#0F172A"
        }
      },
      boxShadow: {
        soft: "0 20px 45px -25px rgba(15, 23, 42, 0.45)",
        subtle: "0 12px 30px -20px rgba(15, 23, 42, 0.35)"
      },
      backgroundImage: {
        'hero-grid': "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(59,130,246,0.12))",
        'card-gradient': "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(59,130,246,0.08))"
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: 0.65 },
          '70%': { transform: 'scale(1.05)', opacity: 0 },
          '100%': { transform: 'scale(0.95)', opacity: 0 }
        }
      },
      animation: {
        'pulse-ring': 'pulse-ring 2.5s infinite'
      }
    }
  },
  plugins: []
};
