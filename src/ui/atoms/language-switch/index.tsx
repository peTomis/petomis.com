// External libraries
import type { MouseEvent } from "react"
import { useRouter } from "next/router"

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
 * Language switch: one link showing both codes, the current one lit.
 * Pressing it switches to the other language (the site has two). It is a
 * real link to the other language's page, so crawlers follow it from one
 * version to the other; a plain click stays a client-side switch, and a
 * modified click (new tab, new window) follows the link.
 */
const LanguageToggle = ({
  languages,
  language,
  setLanguage,
  variant = "header",
}: LanguageToggleProps) => {
  const { t } = useTranslation("common")
  const { defaultLocale } = useRouter()
  const next =
    languages.find((item) => item.code !== language.code) ?? language
  const href = next.code === defaultLocale ? "/" : `/${next.code}`

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setLanguage(next)
  }

  return (
    <a
      href={href}
      hrefLang={next.code.slice(0, 2)}
      lang={language.code}
      aria-label={t("language.toggle", {
        current: t(`language.names.${language.code}`),
        next: t(`language.names.${next.code}`),
        interpolation: { escapeValue: false },
      })}
      onClick={onClick}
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
    </a>
  )
}

export default LanguageToggle
