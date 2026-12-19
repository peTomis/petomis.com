/** Brand background colour (Tailwind class) for each project. */
export const ProjectColor = {
  ANUBIDIGITAL: "bg-project-anubidigital",
  PIENISSIMO: "bg-project-pienissimo",
  RED: "bg-project-red",
  BINDERLY: "bg-project-binderly",
} as const

export type ProjectColor = (typeof ProjectColor)[keyof typeof ProjectColor]

