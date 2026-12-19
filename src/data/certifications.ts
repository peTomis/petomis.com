export interface Certification {
  /** Short code shown in the medallion when there's no badge image. */
  code: string
  name: string
  issuer: string
  year: number
  /** Public credential URL for the "Verify" link. */
  url: string
  /** Badge image path (e.g. `/images/certifications/aws.png`). */
  image?: string
}

/**
 * Only real, verifiable certifications, each with its own credential URL.
 * Empty on purpose: the section renders nothing until there is one.
 */
export const certifications: Certification[] = []
