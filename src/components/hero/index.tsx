// External libraries
import { useEffect, useState } from "react"

// Components
import LensStage from "./components/lens-stage"

// Hooks
import { useTranslation } from "next-i18next/pages"

// Utils
import { WebsiteSection } from "@/utils"
import { cn } from "@/utils/cn"

/**
 * The opening, over the page's plankton (HomePageContainer). Phones
 * and portrait screens stack the copy over the mobile app; the two-column
 * layout puts the dashboard on the left and the name on the right, the
 * name's cap height level with the stage's top and the bio's last line with
 * its bottom, centred in the screen under the header, over a scroll cue.
 */
const Hero = () => {
  const { t } = useTranslation("home")
  const [firstName, ...rest] = t("welcome.name").split(" ")
  const lastName = rest.join(" ")
  // The scroll cue has done its job once the page moves (the same 8px the
  // header uses); it comes back at the very top.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  const links = (
    <>
      <a href={`#${WebsiteSection.WORK}`} className="trail trail-lead">
        {t("welcome.viewWork")}
      </a>
      <a href={`#${WebsiteSection.CONTACT}`} className="trail trail-soft">
        {t("welcome.getInTouch")}
      </a>
    </>
  )

  return (
    <section
      id={WebsiteSection.TOP}
      className="relative pb-16 split:flex split:flex-col split:pb-0 split:min-h-screen"
    >
      {/* Room for the fixed header at its roomy, top-of-page height. */}
      <div aria-hidden="true" className="flex-none h-20 split:h-[100px]" />

      <div className="relative z-[2] grid gap-16 w-full max-w-[1200px] mx-auto px-[22px] pt-12 split:grid-cols-[minmax(0,592fr)_minmax(0,488fr)] split:gap-x-14 split:gap-y-0 split:px-8 split:my-auto split:pt-12 split:pb-[136px]">
        <div className="flex flex-col text-center split:justify-between split:text-left split:col-start-2 split:row-start-1">
          <h1 className="glow-text-strong m-0 [font-weight:150] text-[60px] leading-[.98] tracking-[-.035em] text-ink split:text-[clamp(60px,calc(9.6vw-12px),104px)] split:leading-[.95] split:[text-box:trim-both_cap_alphabetic]">
            {/* Left-aligned, each line gives back its first letter's side
                bearing (Sora's light G and semibold T), so the ink of both
                lines meets the column's edge, with the bio below. */}
            <span className="text-glow split:-ml-[.068em]">{firstName}</span>
            <br />
            <span className="font-semibold split:-ml-[.023em]">{lastName}</span>
          </h1>
          <div>
            <p className="mt-[30px] mb-0 font-mono text-[13px] tracking-[.14em] uppercase text-cyan">
              {t("welcome.job")}
            </p>
            <p className="max-w-[340px] mx-auto mt-[18px] mb-0 text-[18px] font-light leading-[1.65] text-ink-label [text-wrap:pretty] split:max-w-[470px] split:mx-0 split:[text-box:trim-end_cap_alphabetic]">
              {t("welcome.bio")}
            </p>
          </div>
          <div className="flex items-center justify-center gap-7 mt-8 split:hidden">
            {links}
          </div>
        </div>

        <div className="hidden split:flex items-center gap-10 mt-[30px] col-start-2 row-start-2">
          {links}
        </div>

        <div className="relative flex justify-center split:block split:col-start-1 split:row-start-1">
          <div
            aria-hidden="true"
            className="absolute -inset-x-[22px] -inset-y-10 rounded-full bg-[radial-gradient(closest-side,rgba(63,184,255,.2),transparent)] split:-inset-20"
          />
          <LensStage
            label={t("welcome.visual")}
            mobileLabel={t("welcome.visualMobile")}
          />
        </div>
      </div>

      {/* Scroll cue: a mouse with its wheel rolling down. Only where the
          two-column hero fills the screen and there is a mouse to scroll.
          It fades out as soon as the page scrolls. */}
      <div
        aria-hidden="true"
        className={cn(
          "hidden split:[@media(pointer:fine)]:flex absolute z-[2] left-1/2 bottom-10 -translate-x-1/2 flex-col items-center gap-2.5 transition-opacity duration-500",
          scrolled && "opacity-0"
        )}
      >
        <span className="font-mono text-[11px] tracking-[.3em] text-ink-placeholder">
          {t("welcome.scroll")}
        </span>
        <span className="flex justify-center w-[22px] h-9 pt-[7px] box-border rounded-xl border-[1.5px] border-cyan/40 shadow-[0_0_14px_-4px_rgba(63,184,255,.6)]">
          <span className="w-[3px] h-[7px] rounded-sm bg-cyan shadow-[0_0_8px_#3fb8ff] animate-scroll-cue motion-reduce:animate-none" />
        </span>
      </div>
    </section>
  )
}

export default Hero
