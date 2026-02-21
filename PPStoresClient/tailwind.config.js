/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Rubik", "sans-serif"],
        mainLogo: ["Satisfy", "sans-serif"],
        heroHeading: ["Jersey 15", "sans-serif"],
      },
      colors: {
        customPrimary: "#522258",
      },
    },
  },
  plugins: [],
};
