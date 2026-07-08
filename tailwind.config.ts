import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0E1116",
        panel: "#171B22",
        panel2: "#1D2229",
        border: "#2A303A",
        amber: "#F5A623",
        teal: "#35C48A",
        red: "#E5484D",
        ink: "#E8EAED",
        muted: "#8B93A1",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
export default config;
