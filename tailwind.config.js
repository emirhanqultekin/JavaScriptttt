/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      // kahve temasi icin biraz sicak sarimsi bir tone ekledim, tailwind'in
      // varsayilan amber/stone paleti zaten cok iyi ama arka plan icin bir tık daha kremsi bir ton istedim
      colors: {
        kahvekrem: "#FBF7F0",
      },
      fontFamily: {
        baslik: ["Georgia", "serif"],
      },
    },
  },
  plugins: [],
}
