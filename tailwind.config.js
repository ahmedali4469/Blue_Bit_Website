/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef2ff",
          100: "#e9e7ff",
          500: "#4f46e5",
          700: "#3730a3",
        },
        accent: { 500: "#ff7a00" },
      },
      boxShadow: { soft: "0 10px 30px rgba(2,6,23,0.08)" },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg,#4f46e5 0%,#7c3aed 100%)",
      },
    },
  },
  plugins: [],
};
