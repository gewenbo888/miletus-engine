import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Deep ocean / Aegean night
        abyss:   "#070d18",
        sea:     "#0a1628",
        sea2:    "#0e2238",
        sea3:    "#13314f",
        aegean:  "#1c4a6e",
        // Glowing geometry / teal
        teal:    "#5fd4c4",
        cyan:    "#6fe3f0",
        // Gold / bronze (sun, sand, instruments)
        gold:    "#c9a24b",
        goldlt:  "#e6c071",
        bronze:  "#8a6a2f",
        // Parchment / papyrus
        parch:   "#e9dcc0",
        parch2:  "#d4c4a0",
        // Accents
        rouge:   "#c2553f",
        violet:  "#8a7bd8",
        ink: {
          DEFAULT: "#eaf0f6",
          dim:     "#aebccd",
          mute:    "#6c7e92",
          faint:   "#3a4a5e",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Serif SC"', "serif"],
        serif:   ['"Spectral"', '"Noto Serif SC"', "serif"],
        sans:    ['"Spectral"', '"Noto Serif SC"', "ui-serif", "serif"],
        mono:    ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh:      ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        glow:   "0 0 30px -6px rgba(95,212,196,0.35)",
        gold:   "0 0 26px -6px rgba(201,162,75,0.4)",
        deep:   "0 30px 80px -40px rgba(95,212,196,0.25)",
      },
      animation: {
        drift:  "drift 40s linear infinite",
        twinkle:"twinkle 4s ease-in-out infinite",
        pulse2: "pulse2 3s ease-in-out infinite",
        sail:   "sail 24s linear infinite",
      },
      keyframes: {
        twinkle: { "0%,100%": { opacity: "0.3" }, "50%": { opacity: "1" } },
        pulse2:  { "0%,100%": { opacity: "0.5" }, "50%": { opacity: "1" } },
        drift:   { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        sail:    { "0%": { transform: "translateX(-10%)" }, "100%": { transform: "translateX(110%)" } },
      },
    },
  },
  plugins: [],
};
export default config;
