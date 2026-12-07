import type { Config } from "tailwindcss";

/** Fluid sizes: u12 = calc(var(--u) * 12). --u is 1px on a 390x844 phone and grows/shrinks to fit any screen (see globals.css). */
const scale = (max: number) => Object.fromEntries(Array.from({ length: max }, (_, i) => [`u${i + 1}`, `calc(var(--u) * ${i + 1})`]));

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      spacing: scale(720),
      fontSize: scale(120),
      borderRadius: scale(60),
      maxWidth: scale(720),
      colors: {
        night: { DEFAULT: "#0e1430", plum: "#1f2a4d" },
        ruby: "#c62828",
        cream: "#f6f1e7",
        ivory: "#fbf8f3",
        gold: { light: "#ecd88a", DEFAULT: "#c9a227", dark: "#8f7318" },
        maroon: { DEFAULT: "#2c3a66", deep: "#1f2a4d" },
        magenta: "#a3185f",
        saffron: "#f28c38",
        blush: "#f4a3b5",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        display: ["var(--font-display)", "serif"],
        script: ["var(--font-script)", "cursive"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
