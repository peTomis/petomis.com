// Hooks
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "next-i18next/pages"
import useActiveSection from "@/hooks/useActiveSection"

// Config
import { externalLinks } from "@/config/site"

// Data
import { certifications } from "@/data/certifications"

// Atoms
import LanguageToggle, { type LanguageState } from "@/ui/atoms/language-switch"

// Icons
import GitHub from "@/ui/icons/social/github"
import Linkedin from "@/ui/icons/social/linkedin"
import LogoIcon from "@/ui/logo/logoIcon"

// Utils
import { WebsiteSection } from "@/utils"
import { cn } from "@/utils/cn"

interface Props {
  language: LanguageState
}

// Page order. Defined once, so the scrollspy subscribes once.
const SECTION_IDS = [
  WebsiteSection.ABOUT,
  ...(certifications.length > 0 ? [WebsiteSection.CERTIFICATIONS] : []),
  WebsiteSection.WORK,
  WebsiteSection.CONTACT,
]

/**
 * The header stays at the top of the screen: the mark and name, the section
 * links (from 768px) and the social and language links. Over the hero it is
 * clear and roomy, on the plankton; once the page scrolls it tightens and
 * takes a dark, blurred ground so the sections pass under it.
 *
 * It also says where the reader is. From 768px a lit line slides under the
 * current section's link; below that, where the links don't fit, the name
 * next to the mark is a ticker that rolls to the current section's name.
 * Certifications is linked only once the section shows.
 */
const Header = ({ language }: Props) => {
  const { t } = useTranslation("home")
  const { t: tCommon } = useTranslation("common")

  const sections = [
    { id: WebsiteSection.ABOUT, label: t("sections.about") },
    ...(certifications.length > 0
      ? [{ id: WebsiteSection.CERTIFICATIONS, label: t("sections.certifications") }]
      : []),
    { id: WebsiteSection.WORK, label: t("sections.projects") },
    { id: WebsiteSection.CONTACT, label: t("sections.contact") },
  ]

  const active = useActiveSection(SECTION_IDS)
  const activeIndex = sections.findIndex(({ id }) => id === active)

  // The lit line under the current link: measured from the link itself.
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [line, setLine] = useState<{ left: number; width: number; visible: boolean } | null>(null)
  useEffect(() => {
    const measure = () => {
      const link = activeIndex >= 0 ? linkRefs.current[activeIndex] : null
      // Back over the hero the line fades out where it is.
      setLine((previous) =>
        link
          ? { left: link.offsetLeft, width: link.offsetWidth, visible: true }
          : previous && { ...previous, visible: false }
      )
    }
    measure()
    window.addEventListener("resize", measure)
    // Sora loads after first paint and changes the links' widths.
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener("resize", measure)
  }, [activeIndex, t])

  // Clear and roomy at the top of the page, compact and dark once it scrolls.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  const socials = [
    { href: externalLinks.github, label: tCommon("social.github"), icon: <GitHub />, size: "w-[17px] h-[17px]" },
    { href: externalLinks.linkedin, label: tCommon("social.linkedin"), icon: <Linkedin />, size: "w-4 h-4" },
  ]

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled
          ? "bg-night/[.72] border-cyan/[.08] backdrop-blur-[14px] backdrop-saturate-[1.4]"
          : "bg-transparent border-transparent"
      )}
    >
      <header
        className={cn(
          "flex items-center justify-between gap-6 w-full max-w-[1200px] mx-auto pl-[22px] pr-[14px] split:px-8 transition-[padding] duration-500 ease-glow",
          scrolled ? "py-2 split:py-3" : "py-[18px] split:py-7"
        )}
      >
        <a
          href={`#${WebsiteSection.TOP}`}
          className="inline-flex items-center gap-3 font-semibold tracking-[.02em] text-ink-body transition-colors duration-300 hover:text-white"
        >
          <span className="flex-none">
            <LogoIcon width={26} height={26} />
          </span>
          <span className="sr-only">Giuseppe Tomis</span>
          {/* Ticker: the name, then each section's name, stacked in a
              one-line window. Phones roll it to the current section; from
              768px the links show that, so it stays on the name. */}
          <span aria-hidden="true" className="block h-6 overflow-hidden">
            <span
              className="block transition-transform duration-[600ms] ease-glow [transform:translateY(calc(var(--tick)*-1.5rem))] md:[transform:none]"
              style={{ "--tick": activeIndex + 1 } as React.CSSProperties}
            >
              <span className="block leading-6">Giuseppe Tomis</span>
              {sections.map(({ id, label }) => (
                <span key={id} className="block leading-6 text-glow-light">
                  {label}
                </span>
              ))}
            </span>
          </span>
        </a>
        <nav
          aria-label={tCommon("nav.sections")}
          className="relative hidden md:flex gap-9 text-[14px]"
        >
          {sections.map(({ id, label }, index) => (
            <a
              key={id}
              ref={(element) => {
                linkRefs.current[index] = element
              }}
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className="text-ink-muted transition-colors duration-300 hover:text-white aria-[current]:text-ink"
            >
              {label}
            </a>
          ))}
          <span
            aria-hidden="true"
            className="absolute left-0 -bottom-2 h-px bg-gradient-to-r from-glow to-glow/30 shadow-[0_0_10px_#3fb8ff] transition-[transform,width,opacity] duration-[600ms] ease-glow"
            style={{
              opacity: line?.visible ? 1 : 0,
              width: line?.width ?? 0,
              transform: `translateX(${line?.left ?? 0}px)`,
            }}
          />
        </nav>
        <div className="flex items-center gap-1">
          {socials.map(({ href, label, icon, size }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex items-center justify-center w-11 h-11 text-ink-muted transition-colors duration-300 hover:text-white"
            >
              <span className={size}>{icon}</span>
            </a>
          ))}
          <LanguageToggle {...language} />
        </div>
      </header>
    </div>
  )
}

export default Header
