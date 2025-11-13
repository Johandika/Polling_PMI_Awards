/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B6B", // Fun red
        secondary: "#FFD93D", // Fun yellow
        accent: "#6BFFB8", // Fun green
        background: "#F7F7F7",
        "text-dark": "#333333",
        "text-light": "#FFFFFF",
      },
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
      },
      boxShadow: {
        fun: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05), 5px 5px 0px #FFD93D",
      },
      keyframes: {
        "bounce-slow": {
          "0%, 100%": { transform: "translateY(-5%)" },
          "50%": { transform: "translateY(0)" },
        },
      },
      animation: {
        "bounce-slow": "bounce-slow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
