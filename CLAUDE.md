# petomis.com

## Keep the two claude.ai artifacts in sync

This repository has two companion artifacts on claude.ai. They mirror the code, so they must
never drift from it. Every change in this repository that affects what they show must also be
made in them, in the same task, without waiting to be asked:

| Artifact | Slug | What it mirrors |
| --- | --- | --- |
| **petomis - system design** (Design System) | `b49addaa-fa00-47bc-83c6-0b9b7ccf48b7` | Tokens (`tailwind.config.js`, `styles/tailwind.css`), the glass recipes, components in `src/ui` and `src/components` (guides and previews), logos, the brand guide (voice, colour, type, spacing, motion, accessibility) |
| **petomis - website** (Design canvas) | `8ed84509-ce3e-489f-8302-3df880a6ec30` | The site's pages as designs (`project/Main.dc.html` desktop, `project/Mobile.dc.html` mobile) and its own copy of the tokens (`project/ds/petomis/tokens.json`) |

What triggers an update:

- A colour, font, type size, spacing, radius, shadow or animation value is added, changed or removed: update the design system's `tokens.json`, `tokens.css`, `components/bundle.css` and any guide that names it, and the website's token copy and every screen that uses it.
- A component is added, removed or changes look or behaviour: update its guide and preview in the design system, and the screens in the website that show it.
- Site copy changes (`public/locales/*`): update the text in the website screens, and quoted examples in the design system's brand guide.
- A section, layout or asset (logo, icon, image) changes: update both where it appears.

How:

- Read each artifact's current files first (the user also edits them on the page): change only what the code change touches, and keep their edits.
- In the design system, write `project/design-system.json` last, with `lastChange` describing the change.
- Before changing the website canvas, read its type's instructions (`SKILL.md` in that artifact).
- Name both artifacts and what changed in them in your reply. If one could not be updated, say so plainly.
- Purely internal changes (tests, refactors with identical output, tooling) need no artifact update.
