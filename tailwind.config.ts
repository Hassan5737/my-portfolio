import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#07060d",
        surface: "#0c0a15",
        raised: "#131022",
        ink: "#f1efff",
        muted: "#a9a3c4",
        faint: "#8b85a8",
        accent: "#8c7bff",
        "accent-2": "#6e8bff",
        "accent-3": "#9bd8ff",
        "accent-ink": "#0b0818",
        line: "rgba(198,192,255,0.14)",
        "line-soft": "rgba(198,192,255,0.07)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1360px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
