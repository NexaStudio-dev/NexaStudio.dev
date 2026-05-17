import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        absolute: "#050816",
        nexo: {
          blue: "#3B82F6",
          cyan: "#22D3EE",
          violet: "#8B5CF6",
          white: "#F8FAFC"
        }
      },
      fontFamily: {
        display: ["var(--font-space)", "var(--font-sora)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(34, 211, 238, 0.24)",
        violet: "0 0 54px rgba(139, 92, 246, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
