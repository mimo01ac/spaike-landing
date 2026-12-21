import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Designretning dec. 2026: kølig mineralgrund i stedet for creme, navy som felt,
        // amber kun som fyld. Token-navnene (cream, cream-deep) er beholdt, så hele
        // sitet skifter grund ét sted; se docs/design-retning-2026-12.md.
        ink: "#0f1a2e",
        "ink-soft": "#33405a",
        cream: "#dbe4e8",
        "cream-deep": "#ccd8de",
        rule: "#b4c3cb",
        "rule-dark": "#2c3854",
        muted: "#52607a",
        papir: "#ffffff",
        amber: {
          DEFAULT: "#d4a857",
          dark: "#80591a",
          soft: "#e8c98a",
        },
      },
      fontFamily: {
        // "serif" er historisk navn: det er display-skriften (Familjen Grotesk).
        serif: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
      },
      maxWidth: {
        content: "72rem",
        editorial: "84rem",
      },
      letterSpacing: {
        widest: "0.18em",
        wider: "0.16em",
      },
    },
  },
  plugins: [],
};

export default config;
