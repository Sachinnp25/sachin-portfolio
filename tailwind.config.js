/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0B0E",
        panel: "#13151A",
        panel2: "#181B22",
        ink: "#E8E6E1",
        inkDim: "#9A9A96",
        inkFaint: "#66666A",
        blue: "#6C8EF5",
        blueDim: "#4A5FB0",
        amber: "#F5A623",
        line: "#2A2D34",
        lineSoft: "#1D1F26",
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};
