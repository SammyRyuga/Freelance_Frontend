/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors:{
          light: "#DDDBF1",
          dark: "#342346",
          "jet-black": "#2d3142",
          "silver": "#bfc0c0",
          "white": "#ffffff",
          "coral-glow": "#ef8354",
          "blue-slate": "#4f5d75",
      },
      fontFamily:{
        fjord: ["'Fjord One'", "serif"],
        sansita: ["Sansita", "sans-serif"],

      }

    },
  },
  plugins: [],
}