const plugin = require("tailwindcss/plugin")

// Breakpoints, smallest first (Tailwind orders its media queries by this
// object). `wide` is also where the two-column `split` layout starts.
const screens = {
  // Phones end here: more side padding, larger type and spacing.
  sm: "561px",
  // The header shows its section links.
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
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out both",
        "window-in": "window-in 0.45s cubic-bezier(.16,1,.3,1) both",
        "scroll-cue": "scroll-cue 1.8s infinite",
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
        // The hero's scroll cue: the wheel rolls down and fades.
        "scroll-cue": {
          "0%": { transform: "translateY(0)", opacity: 0 },
          "30%, 60%": { opacity: 1 },
          "100%": { transform: "translateY(10px)", opacity: 0 },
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
        // The hero mockup's product blue (lens-stage only).
        electric: "#1ea7ff",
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
