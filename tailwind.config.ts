import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      colors: {
        ink: "var(--color-ink)",
        paper: "var(--color-paper)",
        accent: "var(--color-accent)",
        accentSoft: "var(--color-accent-soft)",
        sky: "var(--color-sky)",
        sand: "var(--color-sand)",
        mint: "var(--color-mint)",
        shadow: "var(--color-shadow)"
      },
      boxShadow: {
        punch: "0 18px 40px -28px rgba(0,0,0,0.6)",
        card: "0 18px 35px -24px rgba(0,0,0,0.45)"
      },
      borderRadius: {
        xl: "18px",
        '2xl': "26px"
      }
    }
  },
  plugins: []
};

export default config;
