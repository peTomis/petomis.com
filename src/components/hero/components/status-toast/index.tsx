import { useEffect, useState } from "react"

// Logo
import LogoIcon from "@/ui/logo/logoIcon"

// Timings (ms): wait for the hero entrance, then stay readable for a while.
const SHOW_AFTER = 1400
const VISIBLE_FOR = 5200
const EXIT_DURATION = 400

type Phase = "hidden" | "in" | "out"

interface Props {
  title: string
  body: string
  time: string
}

/**
 * Availability notice styled as an in-app push notification, shown once.
 * Phones: centred at the very top, dropping in from above like a system
 * notification. Larger screens: top-right corner of the screen under the top
 * bar, sliding in from the right. It stays for a few seconds, then leaves and is removed.
 */
const StatusToast = ({ title, body, time }: Props) => {
  const [phase, setPhase] = useState<Phase>("hidden")

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("in"), SHOW_AFTER),
      setTimeout(() => setPhase("out"), SHOW_AFTER + VISIBLE_FOR),
      setTimeout(
        () => setPhase("hidden"),
        SHOW_AFTER + VISIBLE_FOR + EXIT_DURATION
      ),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    // The live region stays mounted so screen readers announce the text when
    // it appears. Same full-width frame and padding as the top bar, so on
    // larger screens the notification sits at the screen's right edge, lined
    // up with the bar, not with the page content.
    <div
      role="status"
      className="fixed z-30 inset-x-0 top-3 md:top-[84px] px-3 lg:px-4 pointer-events-none"
    >
      <div className="flex justify-center md:justify-end w-full">
        {phase !== "hidden" && (
          <div
            className={
              phase === "in"
                ? "animate-toast-drop md:animate-toast-in"
                : "animate-toast-lift md:animate-toast-out"
            }
          >
            <div className="glass flex items-start gap-3 w-[300px] max-w-[calc(100vw-24px)] p-[14px] rounded-[22px] bg-[rgba(10,16,30,.94)] md:bg-[rgba(10,16,30,.78)] font-manrope">
              <span
                aria-hidden="true"
                className="shrink-0 grid place-items-center w-10 h-10 rounded-[11px] bg-night border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,.12)]"
              >
                <LogoIcon width={22} height={22} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="m-0 text-[14px] font-bold text-ink truncate">
                    {title}
                  </p>
                  <span className="shrink-0 text-[12px] text-ink-muted">
                    {time}
                  </span>
                </div>
                <p className="m-0 mt-[2px] text-[14px] leading-[1.4] text-ink-secondary">
                  {body}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StatusToast
