import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#080D18",
          900: "#0B1120",
          800: "#131B2E",
          700: "#1B2540",
          600: "#293656",
        },
        signal: {
          amber: "#FFB454",
          amberDim: "#8A6633",
          cyan: "#5EEAD4",
          cyanDim: "#2F6E64",
        },
        ash: {
          100: "#E6EDF5",
          300: "#B7C3D9",
          500: "#7C8AA5",
          700: "#4C5670",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      keyframes: {
        sweep: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        blip: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        sweep: "sweep 2.4s ease-in-out infinite",
        blip: "blip 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
