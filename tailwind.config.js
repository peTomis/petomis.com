const plugin = require("tailwindcss/plugin")

// Breakpoints, smallest first (Tailwind orders its media queries by this
// object). `wide` is also where the two-column `split` layout starts.
const screens = {
  // Phones end here: more side padding, larger type and spacing.
  sm: "561px",
  // The top bar shows its section links.
  md: "768px",
  wide: "901px",
  // The top bar shows the brand name next to the links.
  lg: "1024px",
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      borderRadius: {
        // Cards, panels, windows, toasts and the contact form.
        card: "22px",
      },
      animation: {
        "float-y": "float-y 8s ease-in-out infinite",
        "scroll-cue": "scroll-cue 1.8s infinite",
        reveal: "reveal 0.8s cubic-bezier(.2,.7,.2,1) both",
        "window-in": "window-in 0.35s cubic-bezier(.2,.9,.3,1.1) both",
        "fade-in": "fade-in 0.25s ease-out both",
        "toast-in": "toast-in 0.5s cubic-bezier(.2,.9,.3,1.1) both",
        "toast-out": "toast-out 0.4s ease-in both",
        "toast-drop": "toast-drop 0.5s cubic-bezier(.2,.9,.3,1.1) both",
        "toast-lift": "toast-lift 0.4s ease-in both",
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "scroll-cue": {
          "0%": { transform: "translateY(0)", opacity: 0 },
          "30%, 60%": { opacity: 1 },
          "100%": { transform: "translateY(10px)", opacity: 0 },
        },
        reveal: {
          "0%": { opacity: 0, transform: "translateY(28px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "window-in": {
          "0%": { opacity: 0, transform: "translateY(12px) scale(.96)" },
          "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
        },
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        "toast-in": {
          "0%": { opacity: 0, transform: "translateX(24px) scale(.96)" },
          "100%": { opacity: 1, transform: "translateX(0) scale(1)" },
        },
        "toast-out": {
          "0%": { opacity: 1, transform: "translateX(0)" },
          "100%": { opacity: 0, transform: "translateX(24px)" },
        },
        "toast-drop": {
          "0%": { opacity: 0, transform: "translateY(-120%)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "toast-lift": {
          "0%": { opacity: 1, transform: "translateY(0)" },
          "100%": { opacity: 0, transform: "translateY(-120%)" },
        },
      },
      colors: {
        // Page ground.
        night: "#060a12",
        // The one accent. `light` and `dark` are its gradient stops (glossy
        // pills, the monogram); `ink` is text on an electric fill.
        electric: {
          DEFAULT: "#1ea7ff",
          light: "#5cc3ff",
          dark: "#138fe0",
          ink: "#04111d",
        },
        // Text on night and glass, strongest to faintest.
        ink: {
          DEFAULT: "#eaf1fb",
          secondary: "#c4d2e6",
          label: "#9fb2cc",
          muted: "#8b9bb4",
          // At least 4.5:1 on night and on every glass surface it sits on
          // (4.7:1 on a hovered glass card, the lightest one).
          faint: "#7b90ad",
        },
        // Fill under floating glass (panels, popovers, windows, toasts).
        panel: "#0a101e",
        // Availability dot.
        online: "#34d399",
        // The logo mark's colour, as in favicon.svg and the PNG app icons.
        logo: "#43b3e6",
        // Client brand grounds for project cards (src/data/projectColors.ts).
        project: {
          anubidigital: "#5d0a0a",
          pienissimo: "#fca5a5",
          red: "#f10000",
          binderly: "#553800",
        },
      },
    },
    fontFamily: {
      // Variables set by next/font in src/pages/_app.tsx (self-hosted).
      grotesk: ["var(--font-grotesk)", "sans-serif"],
      manrope: ["var(--font-manrope)", "system-ui", "sans-serif"],
      mono: ["var(--font-mono)", "monospace"],
    },
    screens,
  },
  plugins: [
    // Multi-column layouts: wide AND landscape. Any portrait viewport
    // (tablets, rotated monitors, tall windows) keeps the stacked layout.
    plugin(({ addVariant }) => {
      addVariant(
        "split",
        `@media (min-width: ${screens.wide}) and (orientation: landscape)`
      )
    }),
  ],
}
