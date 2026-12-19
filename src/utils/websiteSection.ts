/**
 * DOM `id` anchors of the page sections. Each value must match the `id`
 * rendered by its section; the header links and the hero links point here.
 */
export const WebsiteSection = {
  TOP: "top",
  ABOUT: "about",
  CERTIFICATIONS: "certifications",
  PROJECTS: "work",
  CONTACT: "contact",
} as const

export type WebsiteSection = (typeof WebsiteSection)[keyof typeof WebsiteSection]

/**
 * Numbered sections in page order; drives the "01 / about" section labels
 * and the top bar's section links.
 */
const NUMBERED_SECTIONS: WebsiteSection[] = [
  WebsiteSection.ABOUT,
  WebsiteSection.PROJECTS,
  WebsiteSection.CONTACT,
]

export const sectionNumber = (section: WebsiteSection) =>
  NUMBERED_SECTIONS.indexOf(section) + 1

/** Shared centered column for page sections (matches the hero). */
export const sectionContainer =
  "w-full max-w-[1200px] mx-auto px-[22px] sm:px-6 wide:px-8"
