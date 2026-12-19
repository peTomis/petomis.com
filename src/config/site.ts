/**
 * Static, public configuration for the site.
 *
 * These values used to live in the `env` block of `next.config.js`, which was a
 * misuse of env vars: they are not secrets and never change per environment.
 * Keeping them here as typed constants gives autocomplete and type-safety.
 */

/** Public origin, without a trailing slash. public/robots.txt and
 * public/sitemap.xml repeat it: tests/site-urls.test.cjs checks they agree. */
export const siteUrl = "https://www.petomis.com"

export const contactEmail = "giuseppe@petomis.com"

export const externalLinks = {
  github: "https://github.com/peTomis",
  credly: "https://www.credly.com/users/petomis",
  linkedin: "https://www.linkedin.com/in/petomis",
  twitter: "https://twitter.com/peTomis",
} as const

export const projectWebsites = {
  anubidigital: "https://www.anubidigital.com",
  metch: "https://app.metch.gg",
  binderly: "https://binderly.petomis.com",
  pienissimo: "https://www.pienissimo.pro/it/home/",
} as const
