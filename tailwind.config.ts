import type { Config } from "tailwindcss";

const config: Config = {
  // hover styles only where a real pointer exists, so they do not stick after a tap
  future: { hoverOnlyWhenSupported: true },
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F0E6",
        sand: "#E9E3D3",
        ink: "#0D0D0F",
        soft: "#5C5C66",
        line: "rgba(13,13,15,0.14)",
        brand: "#2B47FF",
        lime: "#D6FF3D",
        wa: "#25D366",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        pop: "6px 6px 0 0 #0D0D0F",
        "pop-sm": "3px 3px 0 0 #0D0D0F",
        soft: "0 24px 60px -24px rgba(13,13,15,0.35)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        blink: { "50%": { opacity: "0" } },
        float: { "0%,100%": { transform: "translateY(0) rotate(var(--r,0deg))" }, "50%": { transform: "translateY(-8px) rotate(var(--r,0deg))" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        blink: "blink 1s step-end infinite",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
