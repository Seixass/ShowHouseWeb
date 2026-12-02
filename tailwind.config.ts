import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#08080A",
        surface: "#121117",
        volt: "#CCFF00",
        magenta: "#FF1F7D",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(204,255,0,.55)" },
          "50%": { boxShadow: "0 0 0 14px rgba(204,255,0,0)" },
        },
      },
      animation: { pulseGlow: "pulseGlow 2s ease-out infinite" },
    },
  },
  plugins: [],
};
export default config;
