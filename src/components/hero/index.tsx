// Components
import LensStage from "./components/lens-stage"

// Hooks
import { useTranslation } from "next-i18next/pages"

// Animations
import Plankton from "@/ui/animations/plankton"

// Utils
import { WebsiteSection } from "@/utils"

interface Props {
  /** The header, drawn on the hero's water. */
  header: React.ReactNode
}

/**
 * The dark water: plankton drifting behind the header and the hero. Phones
 * and portrait screens stack the copy over the mobile app; the two-column
 * layout puts the dashboard on the left and the name on the right, the
 * name's cap height level with the stage's top and the bio's last line with
 * its bottom.
 */
const Hero = ({ header }: Props) => {
  const { t } = useTranslation("home")
  const [firstName, ...rest] = t("welcome.name").split(" ")
  const lastName = rest.join(" ")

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
      className="relative pb-16 split:pb-0 split:min-h-[max(100vh,860px)]"
    >
      <Plankton />
      {header}

      <div className="relative z-[2] grid gap-16 w-full max-w-[1200px] mx-auto px-[22px] pt-12 split:grid-cols-[minmax(0,592fr)_minmax(0,488fr)] split:gap-x-14 split:gap-y-0 split:px-8 split:pt-[140px]">
        <div className="flex flex-col text-center split:justify-between split:text-left split:col-start-2 split:row-start-1">
          <h1 className="glow-text m-0 [font-weight:150] text-[60px] leading-[.98] tracking-[-.035em] text-ink split:text-[clamp(60px,calc(9.6vw-12px),104px)] split:leading-[.95] split:[text-box:trim-both_cap_alphabetic]">
            <span className="text-glow">{firstName}</span>
            <br />
            <span className="font-semibold">{lastName}</span>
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

      <p
        aria-hidden="true"
        className="hidden split:block absolute z-[2] left-1/2 bottom-10 -translate-x-1/2 m-0 font-mono text-[11px] tracking-[.3em] text-ink-placeholder"
      >
        {t("welcome.scroll")}
      </p>
    </section>
  )
}

export default Hero
