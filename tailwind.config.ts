import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./sections/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#050505",
        ink: "#f4f4f0",
        mist: "#b3b3ad",
        line: "rgba(255,255,255,0.12)",
        panel: "#0d0d0d",
      },
      fontFamily: {
        arabic: ["var(--font-arabic)", "sans-serif"],
        bebas: ["var(--font-bebas)", "sans-serif"],
        sans: ["var(--font-bebas)", "sans-serif"],
      },
      letterSpacing: {
        editorial: "-0.06em",
      },
      boxShadow: {
        frame: "0 24px 80px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;
