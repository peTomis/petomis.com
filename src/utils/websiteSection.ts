/**
 * DOM `id` anchors of the page sections. Each value must match the `id`
 * rendered by its section; the header links and the hero links point here.
 */
export const WebsiteSection = {
  TOP: "top",
  ABOUT: "about",
  CERTIFICATIONS: "certifications",
  WORK: "work",
  CONTACT: "contact",
} as const

export type WebsiteSection = (typeof WebsiteSection)[keyof typeof WebsiteSection]

/** Shared centered column for page sections: 1136px of content. */
export const sectionContainer =
  "w-full max-w-[1200px] mx-auto px-[22px] split:px-8"
