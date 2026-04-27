import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px"
      }
    },
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#f5f7fb",
        muted: "#94a3b8",
        card: "rgba(15, 23, 42, 0.5)",
        border: "rgba(148, 163, 184, 0.18)",
        accent: "#3b82f6",
        accentSecondary: "#8b5cf6"
      },
      fontFamily: {
        sans: ["Sora", "Manrope", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(148,163,184,0.12), 0 24px 80px rgba(15, 23, 42, 0.45)"
      },
      animation: {
        float: "float 10s ease-in-out infinite",
        shine: "shine 14s linear infinite",
        marquee: "marquee 26s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shine: {
          "0%": { transform: "translateX(-20%)" },
          "100%": { transform: "translateX(120%)" }
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
