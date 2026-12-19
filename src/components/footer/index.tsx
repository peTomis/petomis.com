// Hooks
import { useTranslation } from "next-i18next/pages"

// Atoms
import LanguageToggle, { type LanguageState } from "@/ui/atoms/language-switch"

// Components
import LogoIcon from "@/ui/logo/logoIcon"

// Utils
import { sectionContainer } from "@/utils"
import { cn } from "@/utils/cn"

interface Props {
  language: LanguageState
}

const Footer = ({ language }: Props) => {
  const { t } = useTranslation("common")
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="footer-container"
      className="w-full border-t border-white/[.07]"
    >
      <div className="w-full">
        <div
          className={cn(
            sectionContainer,
            "flex flex-col items-center justify-between gap-4 py-4 sm:flex-row"
          )}
        >
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 font-mono text-[12px] text-ink-faint">
            <span>© {currentYear}</span>
            <LogoIcon width={16} height={16} />
            <span>Giuseppe Tomis — {t("footer.builtWith")}</span>
          </p>
          <LanguageToggle {...language} variant="footer" />
        </div>
      </div>
    </footer>
  )
}

export default Footer
