// External libraries
import Image, { type StaticImageData } from "next/image"

// Utils
import { cn } from "@/utils/cn"

interface Props {
  /** The surface photo, shown in deep-blue monochrome. */
  background: StaticImageData
  /** The project's logo in white: it names the project. */
  logo: React.ReactNode
  /** Sizes hint for the surface image. */
  sizes: string
  className?: string
  /** Makes the world a mouse shortcut to an action the card already
   * offers as a labelled button (Details). */
  onClick?: () => void
  /** Makes the world a link to the project's site, in a new tab: a
   * shortcut to the labelled Visit site link next to it. */
  href?: string
}

/**
 * A project's world: its surface photo turned deep-blue and shaded at the
 * edge, the logo in white, under a glass rim. The size comes from the
 * `--planet` of its card or window (styles/tailwind.css).
 */
const Planet = ({ background, logo, sizes, className, onClick, href }: Props) => {
  const layers = (
    <>
      <Image src={background} alt="" fill sizes={sizes} draggable={false} className="planet-surface" />
      <span aria-hidden="true" className="planet-tint" />
      <span aria-hidden="true" className="planet-shade" />
      <span className="planet-logo">{logo}</span>
      <span aria-hidden="true" className="planet-rim" />
    </>
  )

  // Clickable worlds stay out of the tab order and the accessibility tree:
  // keyboard and screen reader users get the same action from the card's
  // labelled Details button or Visit site link, so it isn't announced twice.
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={cn("planet", className)}
      >
        {layers}
      </a>
    )
  }
  return onClick ? (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onClick={onClick}
      className={cn("planet", className)}
    >
      {layers}
    </button>
  ) : (
    <div className={cn("planet", className)}>{layers}</div>
  )
}

export default Planet
