// Components
import CertificationCard from "./components/certification-card"

// Hooks
import { useTranslation } from "next-i18next/pages"

// Data
import { certifications } from "@/data/certifications"

// Atoms
import Reveal from "@/ui/atoms/reveal"

// Molecules
import SectionHeader from "@/ui/molecules/section-header"

// Utils
import { WebsiteSection, sectionContainer, sectionNumber } from "@/utils"

const Certifications = () => {
  const { t } = useTranslation("home")

  if (certifications.length === 0) return null

  return (
    <section
      id={WebsiteSection.CERTIFICATIONS}
      aria-labelledby="experience-title"
      className="relative w-full my-12 sm:my-20 py-16 sm:py-[90px] font-manrope scroll-mt-24 bg-electric"
    >
      <div className={sectionContainer}>
        <SectionHeader
          index={sectionNumber(WebsiteSection.CERTIFICATIONS)}
          label={t("sections.skills")}
          title={t("certifications.title")}
          titleId="experience-title"
          description={t("certifications.description")}
          tone="onAccent"
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-7">
          {certifications.map((certification, index) => (
            <li key={certification.code}>
              <Reveal delay={index * 0.08} className="h-full">
                <CertificationCard {...certification} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Certifications
