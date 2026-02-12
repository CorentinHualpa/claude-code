import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: "#0a0a0f",
          "bg-secondary": "#12121a",
          "bg-tertiary": "#1a1a2e",
          border: "#2a2a3e",
          "border-light": "#3a3a5e",
          text: "#e0e0e8",
          "text-muted": "#6a6a8a",
        },
        neon: {
          green: "#00ff88",
          "green-dim": "#00cc6a",
          blue: "#00d4ff",
          "blue-dim": "#00a8cc",
          red: "#ff3366",
          "red-dim": "#cc2952",
          yellow: "#ffaa00",
          purple: "#aa66ff",
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', "monospace"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      animation: {
        ticker: "ticker 60s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "flash-green": "flash-green 0.6s ease-out",
        "flash-red": "flash-red 0.6s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-up": "slide-up 0.3s ease-out",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 5px rgba(0,255,136,0.15)" },
          "50%": { boxShadow: "0 0 20px rgba(0,255,136,0.35)" },
        },
        "flash-green": {
          "0%": { backgroundColor: "rgba(0,255,136,0.2)" },
          "100%": { backgroundColor: "transparent" },
        },
        "flash-red": {
          "0%": { backgroundColor: "rgba(255,51,102,0.2)" },
          "100%": { backgroundColor: "transparent" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        "glow-green": "0 0 15px rgba(0,255,136,0.3)",
        "glow-green-lg": "0 0 30px rgba(0,255,136,0.4)",
        "glow-blue": "0 0 15px rgba(0,212,255,0.3)",
        "glow-red": "0 0 15px rgba(255,51,102,0.3)",
        "glow-yellow": "0 0 15px rgba(255,170,0,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
