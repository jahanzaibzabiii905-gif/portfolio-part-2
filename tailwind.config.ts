import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F1A",
        surface: "#12182B",
        "surface-2": "#1A2138",
        violet: "#6C5CE7",
        teal: "#00D9C0",
        coral: "#FF6B6B",
        mist: "#F4F6FB",
        "mist-dim": "#9BA3C0",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "stack-gradient": "linear-gradient(135deg, #6C5CE7 0%, #00D9C0 100%)",
        "stack-gradient-soft":
          "linear-gradient(135deg, rgba(108,92,231,0.15) 0%, rgba(0,217,192,0.15) 100%)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(108,92,231,0.25) 0%, rgba(11,15,26,0) 60%)",
      },
      animation: {
        "stack-in": "stackIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        scan: "scan 3s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        stackIn: {
          "0%": { opacity: "0", transform: "translateY(24px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
