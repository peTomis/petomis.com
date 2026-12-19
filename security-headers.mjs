// The site's security headers, in one place. next.config.mjs serves them when
// Next.js runs directly; customHttp.yml (AWS Amplify's CDN) must repeat the
// production values, and tests/security-headers.test.cjs fails when it doesn't.
//
// Pages Router emits external scripts and inert JSON (the build uses webpack:
// Turbopack adds an inline bootstrap script that script-src 'self' blocks, so
// the page never hydrates); inline styles are used by animations. Fonts are
// self-hosted by next/font. Development needs eval for tooling and must not
// force HTTPS.

/** @param {{ production: boolean }} options */
export const contentSecurityPolicy = ({ production }) =>
  [
    "default-src 'self'",
    `script-src 'self'${production ? "" : " 'unsafe-eval' 'unsafe-inline'"}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data:",
    `connect-src 'self' https://formspree.io${production ? "" : " ws: wss:"}`,
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self' https://formspree.io",
    "frame-ancestors 'none'",
    ...(production ? ["upgrade-insecure-requests"] : []),
  ].join("; ")

/**
 * @param {{ production: boolean }} options
 * @returns {{ key: string, value: string }[]}
 */
export const securityHeaders = ({ production }) => [
  { key: "Content-Security-Policy", value: contentSecurityPolicy({ production }) },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  ...(production
    ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
    : []),
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
]
