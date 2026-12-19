// Components
import StatCard from "./components/stat-card"

// Hooks
import { useTranslation } from "next-i18next/pages"

// Data
import { aboutStats } from "@/data/about"

// Utils
import { WebsiteSection, sectionContainer } from "@/utils"

/** About: the opening statement, the story, and the figures that back it. */
const About = () => {
  const { t } = useTranslation("home")

  return (
    <section
      id={WebsiteSection.ABOUT}
      aria-labelledby="about-title"
      className="relative pt-[72px] pb-[72px] split:pt-[140px] split:pb-0"
    >
      <div className={sectionContainer}>
        <h2 id="about-title" className="statement text-center split:text-left">
          {t("about.titleStart")} <b>{t("about.titleAccent")}</b>
        </h2>
        <div className="grid items-start gap-12 mt-10 split:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] split:gap-24 split:mt-16">
          <div className="flex flex-col gap-5 text-[16px] font-light leading-[1.7] text-ink-label split:text-[17px]">
            <p className="m-0">{t("about.p1")}</p>
            <p className="m-0">{t("about.p2")}</p>
            <p className="m-0">{t("about.p3")}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-8 m-0 split:gap-x-8 split:gap-y-10">
            {aboutStats.map(({ value, prefix, suffix, key }) => (
              <StatCard
                key={key}
                value={value}
                prefix={prefix}
                suffix={suffix}
                label={t(`about.stats.${key}.label`)}
                context={t(`about.stats.${key}.context`)}
              />
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About
