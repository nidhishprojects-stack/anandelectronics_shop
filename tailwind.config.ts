import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#f7fafc",
        "surface-dim": "#d7dadc",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f1f4f6",
        "surface-container": "#ebeef0",
        "on-surface": "#181c1e",
        "on-surface-variant": "#45474c",
        outline: "#76777c",
        "outline-variant": "#e2e8f0",
        primary: {
          DEFAULT: "#1a202c",
          container: "#1a202c",
        },
        secondary: {
          DEFAULT: "#555f71",
          container: "#d6e0f6",
        },
        accent: "#2c7a7b",
        tertiary: {
          DEFAULT: "#2c7a7b",
          container: "#002525",
        },
        error: "#ba1a1a",
      },
      fontFamily: {
        headline: ["var(--font-plus-jakarta)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
      },
      maxWidth: {
        container: "1280px",
      },
      spacing: {
        gutter: "24px",
        section: "48px",
        "section-xl": "80px",
      },
      boxShadow: {
        card: "0px 4px 12px rgba(26, 32, 44, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
