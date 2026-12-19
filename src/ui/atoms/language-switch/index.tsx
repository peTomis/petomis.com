// Hooks
import type { SupportedLanguage } from "@/hooks/useLanguage"
import { useTranslation } from "next-i18next/pages"

// Utils
import { cn } from "@/utils/cn"

/** What `useLanguage` returns, called once per page. */
export interface LanguageState {
  languages: SupportedLanguage[]
  language: SupportedLanguage
  setLanguage: (_language: SupportedLanguage) => void
}

interface LanguageToggleProps extends LanguageState {
  /** Header: "EN IT". Footer: bold, with a slash ("EN / IT"). */
  variant?: "header" | "footer"
}

/**
 * Language switch: one button showing both codes, the current one lit.
 * Pressing it switches to the other language (the site has two).
 */
const LanguageToggle = ({
  languages,
  language,
  setLanguage,
  variant = "header",
}: LanguageToggleProps) => {
  const { t } = useTranslation("common")
  const next =
    languages.find((item) => item.code !== language.code) ?? language

  return (
    <button
      type="button"
      lang={language.code}
      aria-label={t("language.toggle", {
        current: t(`language.names.${language.code}`),
        next: t(`language.names.${next.code}`),
        interpolation: { escapeValue: false },
      })}
      onClick={() => setLanguage(next)}
      className={cn(
        "inline-flex items-center min-h-11 px-2 font-mono text-[12px] transition-colors duration-300",
        variant === "footer"
          ? "font-bold tracking-[.5px] text-ink-faint hover:text-ink-label"
          : "text-ink-muted hover:text-ink-label"
      )}
    >
      {languages.map((item, index) => (
        <span key={item.code} aria-hidden="true">
          {index > 0 && (variant === "footer" ? "\u00a0/\u00a0" : "\u00a0")}
          <span className={cn(item.code === language.code && "text-ink")}>
            {item.short}
          </span>
        </span>
      ))}
    </button>
  )
}

export default LanguageToggle
