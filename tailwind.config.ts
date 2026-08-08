import type { Config } from "tailwindcss";

// Every value here traces back to the approved Design System doc.
// No raw hex/px values are permitted in component code — if a value isn't
// here, it isn't in the system, and the design token audit should catch it.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0B0B0A",
          secondary: "#131311",
          tertiary: "#1C1C19",
        },
        fg: {
          primary: "#F5F3EE",
          secondary: "#A8A49B",
          tertiary: "#6B685F",
        },
        border: {
          subtle: "#26241F",
          strong: "#3A362E",
        },
        accent: {
          DEFAULT: "#C77D3F",
          dim: "#8A5A2E",
        },
        success: "#5FA875",
        error: "#C4573F",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.4" }],
        sm: ["0.875rem", { lineHeight: "1.5" }],
        base: ["1rem", { lineHeight: "1.6" }],
        lg: ["1.25rem", { lineHeight: "1.5" }],
        xl: ["1.5625rem", { lineHeight: "1.3" }],
        "2xl": ["1.9375rem", { lineHeight: "1.2" }],
        "3xl": ["2.4375rem", { lineHeight: "1.15" }],
        "4xl": ["3.0625rem", { lineHeight: "1.1" }],
      },
      spacing: {
        "1.5x": "12px",
      },
      borderRadius: {
        none: "0px",
        sm: "4px",
        md: "8px",
        full: "999px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.4)",
        md: "0 4px 16px rgba(0,0,0,0.5)",
        lg: "0 16px 48px rgba(0,0,0,0.6)",
        accent: "0 0 32px rgba(199,125,63,0.15)",
      },
      transitionTimingFunction: {
        precise: "cubic-bezier(0.65, 0, 0.35, 1)",
        "out-soft": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        micro: "120ms",
        standard: "250ms",
        reveal: "500ms",
      },
      maxWidth: {
        content: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
