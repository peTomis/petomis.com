import { useId } from "react"

// Icons
import LogoIcon from "@/ui/logo/logoIcon"

/**
 * Phones and portrait screens only. One column loses the change of layout
 * that marks a new section on desktop, so each section from Certifications
 * on opens under a thin neon wave, with the pe mark where it crosses the
 * middle.
 */
const SectionDivider = () => {
  // One mask per divider: ids must be unique in the page.
  const maskId = `pe-gap-${useId().replace(/:/g, "")}`

  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center h-10 mx-[22px] mb-14 split:hidden"
    >
      <svg
        viewBox="0 0 346 40"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 w-full h-10 overflow-visible [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)]"
      >
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="-10" width="346" height="60">
          <rect x="0" y="-10" width="346" height="60" fill="#fff" />
          <rect x="158" y="5" width="30" height="30" rx="7" fill="#000" />
        </mask>
        <path
          d="M0 20 C 58 6, 115 6, 173 20 S 288 34, 346 20"
          mask={`url(#${maskId})`}
          fill="none"
          stroke="#7fd4ff"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="relative drop-shadow-[0_0_10px_rgba(63,184,255,.55)]">
        <LogoIcon width={22} height={22} />
      </span>
    </div>
  )
}

export default SectionDivider
