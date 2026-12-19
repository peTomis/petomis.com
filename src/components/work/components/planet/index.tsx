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
}

/**
 * A project's world: its surface photo turned deep-blue and shaded at the
 * edge, the logo in white, under a glass rim. The size comes from the
 * `--planet` of its card or window (styles/tailwind.css).
 */
const Planet = ({ background, logo, sizes, className }: Props) => (
  <div className={cn("planet", className)}>
    <Image src={background} alt="" fill sizes={sizes} className="planet-surface" />
    <span aria-hidden="true" className="planet-tint" />
    <span aria-hidden="true" className="planet-shade" />
    <span className="planet-logo">{logo}</span>
    <span aria-hidden="true" className="planet-rim" />
  </div>
)

export default Planet
