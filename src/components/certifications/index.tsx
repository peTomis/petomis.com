// External libraries
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

// Hooks
import { useTranslation } from "next-i18next/pages"

// Config
import { externalLinks } from "@/config/site"

// Data
import { certifications } from "@/data/certifications"

// Atoms
import SectionDivider from "@/ui/atoms/section-divider"

// Utils
import { WebsiteSection, sectionContainer } from "@/utils"

// How long the loupe rests on a badge before moving to the next.
const ADVANCE_MS = 3200

/**
 * Certifications: the hero's lens passes over dark badges and lights one at
 * a time, with its issuer, name, year and a Verify link below. It moves on
 * by itself every few seconds unless the visitor points at a badge or
 * prefers reduced motion; hovering, focusing or pressing a badge picks it.
 * Renders nothing while there is no certification to show.
 */
const Certifications = () => {
  const { t } = useTranslation("home")
  const [active, setActive] = useState(0)
  const held = useRef(false)

  useEffect(() => {
    if (certifications.length < 2) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)")
    const timer = setInterval(() => {
      if (held.current || still.matches) return
      setActive((current) => (current + 1) % certifications.length)
    }, ADVANCE_MS)
    return () => clearInterval(timer)
  }, [])

  if (certifications.length === 0) return null
  const current = certifications[active]

  return (
    <section
      id={WebsiteSection.CERTIFICATIONS}
      aria-labelledby="certifications-title"
      className="relative pb-[72px] split:pt-28 split:pb-0"
    >
      <SectionDivider />
      <div className={`${sectionContainer} split:grid split:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] split:gap-[72px] split:items-center`}>
        <div className="text-center split:text-left">
          <h2
            id="certifications-title"
            className="m-0 font-extralight text-[46px] leading-[1.05] tracking-[-.03em] text-ink split:text-[48px]"
          >
            {t("certifications.title")}
          </h2>
          <p className="max-w-[440px] mx-auto mt-4 mb-0 text-[16px] font-light leading-[1.65] text-ink-label [text-wrap:balance] split:mx-0 split:text-[17px] split:[text-wrap:wrap]">
            {t("certifications.description")}
          </p>
          <a
            href={externalLinks.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="trail mt-[18px]"
          >
            {t("certifications.all")}
          </a>
        </div>
        <div
          onMouseEnter={() => { held.current = true }}
          onMouseLeave={() => { held.current = false }}
        >
          <div className="loupe" role="group" aria-label={t("certifications.title")}>
            <span
              aria-hidden="true"
              className="loupe-lens"
              style={{ "--i": active } as React.CSSProperties}
            />
            {certifications.map((certification, index) => (
              <button
                key={certification.code}
                type="button"
                className="seal"
                aria-pressed={index === active}
                aria-label={`${certification.issuer}, ${certification.name}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                {certification.image ? (
                  <Image src={certification.image} alt="" fill sizes="100px" className="object-contain" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center font-mono text-[10px] text-ink-label">
                    {certification.code}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="min-h-24 px-[14px] text-center split:min-h-[110px] split:px-[25px] split:text-left">
            <p className="m-0 font-mono text-[12px] tracking-[.14em] uppercase text-cyan">
              {current.issuer}
            </p>
            <h3 className="mt-2.5 mb-0 text-[22px] font-light leading-[1.25] text-ink split:text-[26px]">
              {current.name}
            </h3>
            <p className="mt-2.5 mb-0 font-mono text-[13px] text-ink-muted">
              {t("certifications.issued", { year: current.year })}
              {" · "}
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("certifications.verifyLabel", {
                  name: current.name,
                  interpolation: { escapeValue: false },
                })}
                className="text-foam border-b border-foam/40 transition-colors duration-300 hover:text-white"
              >
                {t("certifications.verify")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications
