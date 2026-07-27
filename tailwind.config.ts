import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FAFAF8",
        "bg-alt": "#F1F2ED",
        navy: {
          DEFAULT: "#0B1E36",
          2: "#0F2942",
        },
        petrol: "#123B4E",
        graphite: "#2B2F33",
        gold: {
          DEFAULT: "#A9834F",
          light: "#CDAD7D",
        },
        ink: "#14171A",
        muted: "#5B6169",
      },
      borderColor: {
        line: "rgba(11,30,54,0.12)",
        "line-strong": "rgba(11,30,54,0.22)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "2px",
      },
      maxWidth: {
        wrap: "1240px",
      },
      transitionTimingFunction: {
        signature: "cubic-bezier(.16,.8,.24,1)",
      },
      keyframes: {
        draw: {
          to: { strokeDashoffset: "0" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "100%": { transform: "scale(1.5)", opacity: "0" },
        },
        scrolldrop: {
          "0%": { top: "-40%" },
          "100%": { top: "100%" },
        },
      },
      animation: {
        draw: "draw 3.2s cubic-bezier(.16,.8,.24,1) forwards",
        floaty: "floaty 7s ease-in-out infinite",
        pulseRing: "pulseRing 2.4s ease-out infinite",
        scrolldrop: "scrolldrop 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
