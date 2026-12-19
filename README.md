# petomis.com

Giuseppe Tomis’s personal portfolio, built with Next.js, React, TypeScript, and Tailwind CSS.
Features a hero that shows a product with the code running underneath it, a responsive project grid and work experience details.
Available in English and Italian, with a Formspree contact form and links to professional profiles.

## Features

- **Introduction and background:** a hero on a dark sea of drifting plankton, with a mock product screen and a glass lens that drifts over it, revealing the API calls, queries and infrastructure underneath; a short professional introduction; and an About section that opens with a statement and backs it with figures.
- **Work:** each project is a world (its photo in deep blue, its logo in white) rising over a card with the role, description, technology tags, collaborators, and website or GitHub links where available, in two staggered columns on wide screens and one column on phones. The current selection includes Binderly, Pienissimo, Metch, and Anubi Digital.
- **Work experience details:** employment cards open a dark window, the project's world rising over its top edge, with the role, story, responsibilities, and technology stack. The dialog supports keyboard navigation, Escape to close, and focus restoration.
- **English and Italian:** translated page content and project descriptions, a language switch, localized routes, and a language preference saved in the browser.
- **Contact:** a Formspree form with name, email, and message validation, a spam honeypot, and submission feedback, alongside email, GitHub, and LinkedIn links.
- **Visual design (v4, Bioluminescence):** a near-black ground where light comes from the things themselves: one bioluminescent blue, glowing figures and accent words, thin Sora type, trail links with a glowing underline, and underline form fields. The plankton, the lens, the certification loupe and the counting figures account for reduced-motion preferences.
- **Search and sharing metadata:** localized titles and descriptions, canonical and alternate language links, Open Graph and Twitter cards, and Person/WebSite structured data.

The homepage renders Hero, About, Work, and Contact sections. Certification components exist in the repository but are not rendered on the homepage until there is a real certification to list in `src/data/certifications.ts`.

## Stack

- Next.js (Pages Router), React, and TypeScript
- Tailwind CSS
- i18next and react-i18next for translations
- Formspree for contact form submissions

## Development

```bash
yarn install
yarn dev
```

Available checks: `yarn type-check`, `yarn lint` (no warnings allowed), `yarn test`, and
`yarn knip` (unused files, exports and dependencies; configured in `knip.jsonc`).
`yarn ci` runs them in sequence. GitHub Actions (`.github/workflows/ci.yml`) runs
`yarn ci`, a check build with Turbopack (`yarn build:turbopack`: `next dev` uses
Turbopack, production uses webpack), the production build and the browser tests on
every push to `main` and on every pull request.

For production, use `yarn build` followed by `yarn start`.

Browser regression tests for the project details dialog run with
`yarn test:browser` after a production build. Install the test browser once with
`yarn playwright install chromium`. The tests start their own server on port 3100
and cover keyboard focus, background isolation, dismissal and scroll restoration
at desktop and mobile viewport sizes.

## Commit messages

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/):
`type(scope): subject`, with the scope optional and in parentheses.

```
feat(hero): new animation
fix(a11y): remove duplicate contact heading
chore: next update
```

Types: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`,
`style`, `test`. `feat[ui]: ...` (square brackets) is rejected. `yarn install`
sets up a `commit-msg` hook (husky) that checks each message with commitlint
(`commitlint.config.mjs`); CI checks the commits of every push and pull request too.

## Content and configuration

- `src/containers/home/index.tsx`: homepage sections and their order.
- `src/data/projects.tsx`: projects, technologies, collaborators, and translation keys.
- `src/data/about.ts`: About section statistics.
- `public/locales/en-US/` and `public/locales/it-IT/`: translated interface text and project descriptions.
- `src/config/site.ts`: contact address, profile links, and project URLs.
- `src/components/contact/index.tsx`: contact form and Formspree integration.
- `src/pages/index.tsx`: homepage metadata and static translation loading.

## Email signature images

The email signature loads its images from their static URLs,
`https://www.petomis.com/images/<name>` (the profile picture, the link, mail,
map and phone icons in the site's accent blue `#3fb8ff`, and the logos in
`public/images/`). No code imports them, so keep their names and
paths: `tests/signature-images.test.cjs` lists them and fails if one is
renamed or deleted. Never point the signature at `/_next/...` URLs: those
change between builds.

## Deployment

AWS Amplify hosts the site and builds it from `main`, but its auto-build is
off: it would publish a push before CI has checked it. The `deploy` job in
`.github/workflows/ci.yml` runs after every check passes on a push to `main`
and calls the branch's Amplify incoming webhook, stored in the repository
secret `AMPLIFY_WEBHOOK_URL`. Without that secret the job fails and nothing is
deployed. To deploy by hand, run the job again or start a build in the Amplify
console.

## Contact form spam protection

The form forwards its hidden `_gotcha` field to Formspree, which silently ignores
submissions when this field is filled. Browser validation and length limits are
usability checks; direct requests can bypass them, and a honeypot alone does not
stop bots that omit the field.

Before deployment, verify the settings for form `xbjvjwln` in the Formspree
dashboard: keep server-verified CAPTCHA/spam protection enabled and configure
the allowed production domain. These account settings cannot be verified from
this repository. Domain restrictions are an additional filter, not authentication.
See the [Formspree honeypot documentation](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/).

## Security headers

The headers are defined once, in `security-headers.mjs`, which `next.config.mjs`
uses when running Next.js directly. `customHttp.yml` applies them at the Amplify
CDN and must repeat the production values: `yarn test` fails when the two differ.
The CSP permits same-origin scripts and fonts (self-hosted with `next/font`) and
AJAX requests to Formspree.
Inline styles are allowed for animations, but inline executable scripts and framing
are blocked. If an embedded CAPTCHA is added, explicitly allow its required
script, frame and connection origins before enabling it.

HSTS applies for one year to this host only (no `includeSubDomains` or preload).
Development omits HSTS/HTTPS upgrades and permits the tooling's eval and WebSocket
connections. After deployment, verify response headers on `/`, `/it-IT`, a 404
and static assets, and check the browser console and contact form for CSP errors.
