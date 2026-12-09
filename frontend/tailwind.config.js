/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        surface: "#0A0A0D",
        "on-surface": "#FFFFFF",
        "surface-secondary": "#121318",
        "on-surface-secondary": "#FFFFFF",
        "surface-card": "#16181F",
        "on-surface-card": "#FFFFFF",
        "surface-elevated": "#1E2029",
        "on-surface-elevated": "#FFFFFF",
        "on-surface-muted": "#8A8F9E",
        primary: "#E5A93C",
        "on-primary": "#0A0A0D",
        "primary-hover": "#F2BC52",
        "on-primary-hover": "#0A0A0D",
        "primary-container": "#2A2111",
        "on-primary-container": "#F7CE7D",
        secondary: "#7C8DA6",
        "on-secondary": "#0A0A0D",
        "secondary-container": "#1C222D",
        "on-secondary-container": "#CBD5E1",
        "action-white": "#FFFFFF",
        "on-action-white": "#0A0A0D",
        border: "#242731",
        "border-subtle": "#1A1C24",
        success: "#22C55E",
        "on-success": "#052E16",
        "success-container": "#0E291A",
        "on-success-container": "#4ADE80",
        warning: "#E5A93C",
        "on-warning": "#0A0A0D",
        "warning-container": "#2A2111",
        "on-warning-container": "#F7CE7D",
        error: "#EF4444",
        "on-error": "#1C1C1C",
        "error-container": "#2E1216",
        "on-error-container": "#F87171",
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "16px",
        lg: "20px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "32px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "sans-serif"],
        headline: ["var(--font-geist-sans)", "sans-serif"],
        title: ["var(--font-geist-sans)", "sans-serif"],
        body: ["var(--font-geist-sans)", "sans-serif"],
        label: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        "display-lg": [
          "36px",
          { lineHeight: "44px", letterSpacing: "-0.75px", fontWeight: "500" },
        ],
        "display-lg-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.5px", fontWeight: "500" },
        ],
        "headline-lg": [
          "28px",
          { lineHeight: "36px", letterSpacing: "-0.5px", fontWeight: "500" },
        ],
        "headline-md": [
          "20px",
          { lineHeight: "28px", letterSpacing: "-0.25px", fontWeight: "500" },
        ],
        "title-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "-0.1px", fontWeight: "500" },
        ],
        "body-lg": [
          "16px",
          { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "14px",
          { lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-sm": [
          "13px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "500" },
        ],
        "label-md": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "500" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "500" },
        ],
        "mono-md": [
          "13px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "mono-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0px", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "200ms",
        "surface-exit": "150ms",
      },
      keyframes: {
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        indeterminate: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(250%)" },
        },
      },
      animation: {
        "spin-slow": "spinSlow 2.2s linear infinite",
        indeterminate: "indeterminate 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
