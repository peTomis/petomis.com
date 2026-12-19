import { useEffect, useState } from "react"

// Hooks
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
 * One figure of a `<dl>`: a thin glowing number that counts up from 0
 * (cubic ease-out) the first time it scrolls into view, its label and a
 * line of context. Renders the final value when there's nothing to animate.
 */
const StatCard = ({ value, prefix = "", suffix, label, context }: Props) => {
  const { ref, state } = useRevealOnScroll<HTMLDivElement>()
  // Animation progress, 0 to 1. Only read while the figure is waiting or
  // revealed: a static figure shows the final value straight away.
  const [progress, setProgress] = useState(0)
  const count =
    state === "static"
      ? value
      : Math.round(value * (1 - Math.pow(1 - progress, 3)))

  useEffect(() => {
    if (state !== "revealed") return

    let raf = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_DURATION)
      setProgress(t)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [state])

  return (
    <div ref={ref}>
      <dt className="glow-text font-extralight text-[44px] leading-none tracking-[-.04em] tabular-nums text-ink split:text-[56px]">
        {/* The counting number is decorative; screen readers get the final value. */}
        <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
        <span aria-hidden="true">{`${prefix}${count}${suffix}`}</span>
      </dt>
      <dd className="mt-3 mx-0 mb-0 text-[15px] text-ink-body">
        {label}
        {context && (
          <span className="block mt-1 text-[13px] font-light text-ink-muted">
            {context}
          </span>
        )}
      </dd>
    </div>
  )
}

export default StatCard
