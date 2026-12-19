import { useEffect, useState } from "react"

// Hooks
import { useTranslation } from "next-i18next/pages"
import useRevealOnScroll from "@/hooks/useRevealOnScroll"

const COUNT_DURATION = 1400

interface Props {
  value: number
  prefix?: string
  suffix: string
  label: string
  context?: string
}

/**
 * Stat tile whose number counts up from 0 (cubic ease-out) the first time it
 * scrolls into view. Renders the final value when there's nothing to animate.
 */
const StatCard = ({ value, prefix = "", suffix, label, context }: Props) => {
  const { t } = useTranslation("home")
  const isComingSoon = value === 0
  const { ref, state } = useRevealOnScroll<HTMLDivElement>()
  // Animation progress, 0 to 1. Only read while the tile is waiting or
  // revealed: a static tile shows the final value straight away.
  const [progress, setProgress] = useState(0)
  const count =
    state === "static"
      ? value
      : Math.round(value * (1 - Math.pow(1 - progress, 3)))

  useEffect(() => {
    if (value === 0 || state !== "revealed") return

    let raf = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_DURATION)
      setProgress(t)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [state, value])

  return (
    <div
      ref={ref}
      className="px-5 py-6 rounded-card glass glass-interactive"
    >
      {/* The animated number is decorative; screen readers get the final value. */}
      <p className="sr-only">
        {isComingSoon ? t("about.soon") : `${prefix}${value}${suffix}`} {label}
        {context && `. ${context}`}
      </p>
      <div aria-hidden="true">
        <div className="flex items-center gap-[3px] font-grotesk font-bold text-electric">
          {!isComingSoon && prefix && (
            <span className="text-[38px] leading-none">{prefix}</span>
          )}
          <span className="text-[38px] leading-none">
            {isComingSoon ? t("about.soon") : count}
          </span>
          {!isComingSoon && suffix && (
            <span className="text-[24px] leading-none">{suffix}</span>
          )}
        </div>
        <div className="mt-[10px] font-manrope text-[13px] leading-[1.4] text-ink-muted">
          {label}
        </div>
        {context && (
          <div className="mt-1 font-manrope text-[12px] leading-[1.4] text-ink-faint">
            {context}
          </div>
        )}
      </div>
    </div>
  )
}

export default StatCard
