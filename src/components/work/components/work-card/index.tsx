// External libraries
import { useRef } from "react"

// Components
import Planet from "../planet"

// Hooks
import { useTranslation } from "next-i18next/pages"
import type { Project } from "@/hooks/useProjects"

// Utils
import { cn } from "@/utils/cn"

const MAX_TOOLS = 5

interface Props {
  project: Project
  /** The first row's worlds are larger. */
  size: "large" | "small"
  /** Which side of the dome the planet stands on. */
  side: "left" | "right"
  onOpenDetails: () => void
}

/**
 * A project as a world rising over the arc of its dome: the planet carries
 * the logo, the dome the role, description, stack, collaborators and links.
 * Hovering it with a mouse lifts the planet. Clicking the planet
 * opens the project's details when it has them, else its site (as Visit
 * site does).
 */
const WorkCard = ({ project, size, side, onOpenDetails }: Props) => {
  // The planet is out of the tab order and hidden from screen readers, so
  // it must not be where focus returns when the details close: opening from
  // it hands focus to Details first, and the dialog gives it back there.
  const detailsButton = useRef<HTMLButtonElement>(null)
  const openFromPlanet = () => {
    detailsButton.current?.focus({ preventScroll: true })
    onOpenDetails()
  }
  const { t } = useTranslation("home")
  const { t: tJobs } = useTranslation("jobs")
  const { name, logo, background, description, website, employee } = project
  const tools = (project.tools ?? []).slice(0, MAX_TOOLS)

  return (
    <article className={cn("work-card", size === "small" && "is-small")}>
      <h3 className="sr-only">{name}</h3>
      <Planet
        background={background}
        logo={logo}
        sizes="(orientation: landscape) and (min-width: 901px) 340px, 220px"
        className={side === "left" ? "left-[6%]" : "right-[6%]"}
        onClick={employee ? openFromPlanet : undefined}
        href={employee ? undefined : website}
      />
      <div className="dome">
        {project.role && (
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 m-0 font-mono text-[14px] text-cyan">
            {project.role}
            {employee && (
              <span className="inline-flex items-center gap-2.5 text-[12px] font-medium tracking-[.08em] uppercase whitespace-nowrap text-ink-muted">
                <span aria-hidden="true" className="employee-mark" />
                {tJobs("projects.employeeTag")}
              </span>
            )}
          </p>
        )}
        <p className="mt-6 mb-0 text-[16px] font-light leading-[1.65] text-ink-secondary split:text-[17px]">
          {description}
        </p>
        {tools.length > 0 && (
          <ul
            aria-label={t("work.stack")}
            className="flex flex-wrap gap-x-[18px] gap-y-1.5 mt-5 mb-0 p-0 list-none font-mono text-[14px] text-ink-label"
          >
            {tools.map((tool) => (
              <li key={tool.name}>{tool.name}</li>
            ))}
          </ul>
        )}
        {project.collaborators.length > 0 && (
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3.5 mb-0 text-[14px] text-ink-muted">
            {t("projects.with")}
            {project.collaborators.map((collaborator) => (
              <a
                key={collaborator.url}
                href={collaborator.url}
                target="_blank"
                rel="noopener noreferrer"
                className="trail trail-sm"
              >
                {collaborator.name}
              </a>
            ))}
          </p>
        )}
        <div className="flex flex-wrap gap-x-8 gap-y-2 mt-2">
          {employee && (
            <button
              type="button"
              ref={detailsButton}
              onClick={onOpenDetails}
              aria-label={t("projects.detailsLabel", {
                name,
                interpolation: { escapeValue: false },
              })}
              className="trail"
            >
              {t("projects.details")}
            </button>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name}, GitHub`}
              className="trail"
            >
              GitHub
            </a>
          )}
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("projects.visitLabel", {
              name,
              interpolation: { escapeValue: false },
            })}
            className="trail"
          >
            {t("projects.visit")}
          </a>
        </div>
      </div>
      {employee && (
        // The details dialog is rendered only once opened, and crawlers
        // never open it: this copy of its text puts it in the server-rendered
        // page. `hidden` keeps it out of view and of the accessibility tree;
        // people read it in the dialog.
        <div hidden>
          {project.sentences.map((sentence, index) => (
            <p key={index}>{sentence}</p>
          ))}
          {project.tasks && project.tasks.length > 0 && (
            <ul>
              {project.tasks.map((task) => (
                <li key={task.title}>
                  <p>{task.title}</p>
                  <p>{task.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  )
}

export default WorkCard
