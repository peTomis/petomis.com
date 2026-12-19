// Hooks
import { useTranslation } from "next-i18next/pages"

// Atoms
import LanguageToggle, { type LanguageState } from "@/ui/atoms/language-switch"

// Components
import LogoIcon from "@/ui/logo/logoIcon"

interface Props {
  language: LanguageState
}

/** A thin line, the year, the mark and the signature; the language switch from md up. */
const Footer = ({ language }: Props) => {
  const { t } = useTranslation("common")
  const currentYear = new Date().getFullYear()

  return (
    <footer id="footer" className="w-full border-t border-white/[.07]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 w-full max-w-[1200px] mx-auto pt-4 pb-5 px-[22px] split:pb-4 split:px-8">
        <p className="inline-flex flex-wrap items-center gap-2 m-0 font-mono text-[12px] text-ink-faint">
          <span>© {currentYear}</span>
          <LogoIcon width={16} height={16} />
          <span>Giuseppe Tomis — {t("footer.builtWith")}</span>
        </p>
        {/* Phones already have the switch in the header, always in view. */}
        <div className="hidden md:block">
          <LanguageToggle {...language} variant="footer" />
        </div>
      </div>
    </footer>
  )
}

export default Footer
