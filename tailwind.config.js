const plugin = require("tailwindcss/plugin")

// Breakpoints, smallest first (Tailwind orders its media queries by this
// object). `wide` is also where the two-column `split` layout starts.
const screens = {
  // Phones end here: more side padding, larger type and spacing.
  sm: "561px",
  // The top bar shows its section links.
  md: "768px",
  wide: "901px",
  lg: "1024px",
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      borderRadius: {
        // The work details window.
        window: "28px",
        // v3: cards, panels, toasts and the contact form.
        card: "22px",
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out both",
        "window-in": "window-in 0.45s cubic-bezier(.16,1,.3,1) both",
        // v3 only.
        "float-y": "float-y 8s ease-in-out infinite",
        "scroll-cue": "scroll-cue 1.8s infinite",
        reveal: "reveal 0.8s cubic-bezier(.2,.7,.2,1) both",
        "toast-in": "toast-in 0.5s cubic-bezier(.2,.9,.3,1.1) both",
        "toast-out": "toast-out 0.4s ease-in both",
        "toast-drop": "toast-drop 0.5s cubic-bezier(.2,.9,.3,1.1) both",
        "toast-lift": "toast-lift 0.4s ease-in both",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        "window-in": {
          "0%": { opacity: 0, transform: "translateY(16px) scale(.98)" },
          "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
        },
        // v3 only.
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
      transitionTimingFunction: {
        // Slow settle used by every glow, rise and underline.
        glow: "cubic-bezier(.16,1,.3,1)",
      },
      colors: {
        // Page ground (the abyss) and the lit water at the top of the hero.
        night: "#02060d",
        deep: "#06182c",
        // Floor under a dark badge (certification seals).
        trench: "#04101c",
        // Colour laid over the greyscale surface of a planet.
        tint: "#0a3a66",
        // The one accent: bioluminescent blue. `light` is a trail link,
        // `soft` its hover.
        glow: {
          DEFAULT: "#3fb8ff",
          light: "#5cc3ff",
          soft: "#9edbff",
        },
        // Cold highlights: eyebrows and focus (`cyan`), the send button and
        // lit rims (`foam`).
        cyan: "#7ff0ff",
        foam: "#bff6ff",
        // Text on night, strongest to faintest. Every step is at least
        // 4.5:1 on night.
        ink: {
          DEFAULT: "#eaf7ff",
          body: "#dbeeff",
          secondary: "#c3d8ee",
          label: "#a9c3e0",
          muted: "#8fb0d3",
          faint: "#7b90ad",
          placeholder: "#7598c0",
        },
        // The hero mockup's product blue (lens-stage only). `light`, `dark`
        // and `ink` are v3's glossy accent, gone once every section is v4.
        electric: {
          DEFAULT: "#1ea7ff",
          light: "#5cc3ff",
          dark: "#138fe0",
          ink: "#04111d",
        },
        // v3 only: fill under floating glass, the availability dot and the
        // project cards' brand grounds (src/data/projectColors.ts).
        panel: "#0a101e",
        online: "#34d399",
        project: {
          anubidigital: "#5d0a0a",
          pienissimo: "#fca5a5",
          red: "#f10000",
          binderly: "#553800",
        },
        // The logo mark's colour, as in favicon.svg and the PNG app icons.
        logo: "#43b3e6",
      },
    },
    fontFamily: {
      // Variables set by next/font in src/pages/_app.tsx (self-hosted).
      // Sora is the site's voice; Space Grotesk and Manrope only draw the
      // hero mockup and the Binderly wordmark.
      sora: ["var(--font-sora)", "system-ui", "sans-serif"],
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
