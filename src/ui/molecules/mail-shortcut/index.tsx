import { useEffect, useId, useRef, useState } from "react"

// Atoms
import Button from "@/ui/atoms/button"

// Config
import { contactEmail } from "@/config/site"

// Hooks
import { useTranslation } from "next-i18next/pages"

// Utils
import { cn } from "@/utils/cn"

const TOPICS = ["project", "role", "hello"] as const
type Topic = (typeof TOPICS)[number]

interface Props {
  visible: boolean
}

/**
 * Floating "write to me" button: my initials with a green online dot. It
 * opens a small glass panel above it to pick what the email is about, copy
 * the address, or open the mail app with the subject filled in.
 *
 * The panel is a non-modal disclosure: it closes on Escape (focus returns to
 * the button), on a click outside, or when the button hides.
 *
 * Stays mounted so it can fade in/out; `inert` keeps it out of tab order and
 * the accessibility tree while hidden.
 */
const MailShortcut = ({ visible }: Props) => {
  const { t } = useTranslation("home")
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState<Topic>("project")
  const [copied, setCopied] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const titleId = useId()

  const label = t("redirects.writeToMe")
  const subject = t(`mailPanel.topics.${topic}.subject`)
  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`

  // Hidden while the contact section is on screen: close with it. Adjusted
  // during render (not in an effect) so the panel never paints open first.
  const [wasVisible, setWasVisible] = useState(visible)
  if (visible !== wasVisible) {
    setWasVisible(visible)
    if (!visible) setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    // Start keyboard users on the selected topic.
    panelRef.current
      ?.querySelector<HTMLButtonElement>("[aria-pressed='true']")
      ?.focus()

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopied(true)
    } catch {
      // Clipboard blocked: the address is on screen to copy by hand.
    }
  }

  return (
    <div
      ref={rootRef}
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed z-[55] bottom-[18px] right-[18px] sm:bottom-[26px] sm:right-[26px] flex flex-col items-end gap-3 transition-[opacity,transform] duration-300",
        visible
          ? "opacity-100"
          : "opacity-0 translate-y-3 scale-90 pointer-events-none"
      )}
    >
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          className="glass w-[min(340px,calc(100vw-36px))] p-5 rounded-card bg-panel/[.85] font-manrope origin-bottom-right animate-window-in"
        >
          <p
            id={titleId}
            className="m-0 font-grotesk text-[18px] font-semibold text-ink"
          >
            {t("mailPanel.title")}
          </p>
          <p className="m-0 mt-1 text-[14px] leading-[1.5] text-ink-muted">
            {t("mailPanel.subtitle")}
          </p>

          <div
            role="group"
            aria-label={t("mailPanel.topicsLabel")}
            className="flex flex-wrap gap-2 mt-[14px]"
          >
            {TOPICS.map((current) => {
              const isOn = current === topic
              return (
                <button
                  key={current}
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => setTopic(current)}
                  className={cn(
                    "min-h-9 px-[14px] rounded-full border text-[13px] transition-colors duration-200",
                    isOn
                      ? "border-electric-light bg-electric/[.22] text-ink font-bold"
                      : "border-white/[.14] text-ink-secondary font-semibold hover:bg-white/[.06]"
                  )}
                >
                  {t(`mailPanel.topics.${current}.label`)}
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-between gap-3 mt-4 py-[10px] pl-[14px] pr-3 rounded-xl bg-white/[.04] border border-white/[.08]">
            <span className="font-mono text-[13px] text-ink-secondary truncate">
              {contactEmail}
            </span>
            <button
              type="button"
              onClick={copyEmail}
              className="shrink-0 min-h-8 px-[10px] rounded-lg bg-white/[.08] text-[12px] font-bold text-ink-secondary transition-colors duration-200 hover:bg-white/[.14] hover:text-ink"
            >
              <span aria-live="polite">
                {copied ? t("mailPanel.copied") : t("mailPanel.copy")}
              </span>
            </button>
          </div>

          <Button href={mailto} size="sm" className="w-full mt-[14px]">
            {t("mailPanel.open")}
          </Button>
        </div>
      )}

      <div className="group flex items-center gap-[10px]">
        {!open && (
          <span
            aria-hidden="true"
            className="glass px-[14px] py-2 rounded-full text-[13px] font-semibold text-ink whitespace-nowrap shadow-none opacity-0 translate-x-[6px] pointer-events-none transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 [@media(hover:none)]:hidden"
          >
            {label}
          </span>
        )}
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? t("mailPanel.close") : label}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          className="relative grid place-items-center w-14 h-14 p-0 rounded-full glass-bubble text-electric-ink font-grotesk text-[17px] font-bold select-none transition-transform duration-300 hover:-translate-y-[3px] hover:scale-[1.04]"
        >
          {open ? (
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <>
              <span aria-hidden="true">GT</span>
              <span
                aria-hidden="true"
                className="absolute right-px top-px w-[14px] h-[14px] rounded-full bg-online shadow-[0_0_0_3px_theme(colors.night)]"
              />
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default MailShortcut
