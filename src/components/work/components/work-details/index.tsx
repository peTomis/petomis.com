// External libraries
import { Fragment, useId, useRef } from "react"

// Components
import Planet from "../planet"

// Hooks
import type { Project } from "@/hooks/useProjects"
import { useVortex } from "@/hooks/useVortex"
import { useTranslation } from "next-i18next/pages"

// Molecules
import Dialog from "@/ui/molecules/dialog"

interface Props {
  project: Project
  onClose: () => void
}

// Mono caption over a block ("Stack", "What I did").
const caption =
  "m-0 font-mono text-[12px] font-medium tracking-[.12em] uppercase text-cyan"

// The heading's box, shared by the real heading and its loose letters so
// both break their lines alike.
const heading = "text-center"
const roleLine =
  "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 m-0 font-mono text-[14px] text-cyan"
const employeeTag =
  "inline-flex items-center gap-2.5 text-[12px] font-medium tracking-[.08em] uppercase whitespace-nowrap text-ink-muted"
const title =
  "mt-3 mb-0 font-extralight text-[46px] leading-[1.04] tracking-[-.03em] text-ink split:text-[64px]"

// The copies the vortex tears off each letter of the heading: unseen until
// then (useVortex puts them on their letter and moves them).
const ECHOES = [1, 2, 3]

/** Text as loose letters, so the vortex can take them one at a time, each
 * followed by its copies. Words stay whole across line breaks. For the eyes
 * only: the real text is read from the heading it doubles. */
const Letters = ({ children }: { children: string }) => (
  <span>
    {children.split(/(\s+)/).map((part, index) =>
      part.trim() === "" ? (
        part && " "
      ) : (
        <span key={index} className="inline-block whitespace-nowrap">
          {Array.from(part, (letter, at) => (
            <Fragment key={at}>
              <span data-letter className="vortex-letter">
                {letter}
              </span>
              {ECHOES.map(echo => (
                <span key={echo} data-echo className="vortex-letter vortex-echo">
                  {letter}
                </span>
              ))}
            </Fragment>
          ))}
        </span>
      )
    )}
  </span>
)

/**
 * A job's details: the card's world rises over the lit top edge of a dark
 * window, with macOS lights (the red one closes it; on phones any of them)
 * and no title bar. Clicking the world opens the project's site. The story
 * and stack stay in view on the left while what I did scrolls on the right;
 * phones stack them, with Visit site fixed at the window's bottom.
 * Scrolling feeds the world: it swallows the heading letter by letter
 * (useVortex), and the rest fades before reaching it. Modal: focus is
 * trapped and restored, Escape or a click on the backdrop closes it, the
 * page behind doesn't scroll.
 */
const WorkDetails = ({ onClose, project }: Props) => {
  const { t } = useTranslation("home")
  const { t: tJobs } = useTranslation("jobs")
  const titleId = useId()
  const tasksId = useId()
  const scroller = useRef<HTMLDivElement>(null)
  const place = useRef<HTMLElement>(null)
  const letters = useRef<HTMLDivElement>(null)
  const sphere = useRef<HTMLSpanElement>(null)
  const { name, logo, background, website, sentences, tasks = [], tools = [] } = project
  const tag = tJobs("projects.employeeTag")

  useVortex({ scroller, place, letters, sphere }, `${project.role} ${tag} ${name}`)

  return (
    <Dialog
      onClose={onClose}
      labelledBy={titleId}
      className="window w-full max-w-[1080px] h-full max-h-[748px] outline-none animate-window-in [--planet:128px] [--planet-logo:.5] split:[--planet:196px] split:[--planet-logo:.64]"
    >
      <span ref={sphere} aria-hidden="true" className="vortex-ring" />
      <Planet background={background} logo={logo} sizes="196px" href={website} />

      {/* The lights: one Close button. On phones the whole row is its touch
          target, so a tap on any light closes; on wide screens only the red
          light (and a little room around it) takes the click. */}
      <button
        type="button"
        onClick={onClose}
        aria-label={t("work.close")}
        className="group/close absolute z-[3] left-2 top-1 flex items-center gap-2 min-h-11 px-2.5 rounded-xl split:left-6 split:top-[22px] split:min-h-0 split:p-2 split:-m-2 split:pointer-events-none"
      >
        <span className="relative grid place-items-center w-3.5 h-3.5 rounded-full bg-[#ff5f57] pointer-events-auto before:absolute before:-inset-2 before:content-[''] split:w-3 split:h-3">
          <svg
            aria-hidden="true"
            width="7"
            height="7"
            viewBox="0 0 10 10"
            stroke="#4d0000"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="opacity-0 transition-opacity duration-200 group-hover/close:opacity-100 group-focus-visible/close:opacity-100"
          >
            <path d="M2 2l6 6M8 2 2 8" />
          </svg>
        </span>
        <span aria-hidden="true" className="w-3.5 h-3.5 rounded-full bg-[#febc2e] split:w-3 split:h-3" />
        <span aria-hidden="true" className="w-3.5 h-3.5 rounded-full bg-[#28c840] split:w-3 split:h-3" />
      </button>

      <div
        ref={scroller}
        className="window-body absolute inset-0 overflow-y-auto rounded-[27px] px-[22px] pt-[76px] pb-[136px] split:px-[72px] split:pt-[124px] split:pb-[72px]"
      >
        {/* The real heading: read, clicked and selected, never seen. The
            letters over the window are what shows. */}
        <header ref={place} className={`${heading} opacity-0`}>
          {project.role && (
            <p className={roleLine}>
              {project.role}
              <span className={employeeTag}>
                <span aria-hidden="true" className="employee-mark" />
                {tag}
              </span>
            </p>
          )}
          <h2 id={titleId} className={title}>
            {name}
          </h2>
        </header>

        <div className="grid items-start gap-11 mt-9 split:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] split:gap-[72px] split:mt-[52px]">
          <div className="split:sticky split:top-0">
            <div className="flex flex-col gap-4 text-[17px] font-light leading-[1.7] text-ink-secondary">
              {sentences.map((sentence, index) => (
                <p key={index} className="m-0">
                  {sentence}
                </p>
              ))}
            </div>
            {tools.length > 0 && (
              <>
                <p className={`${caption} mt-9`}>{t("work.stack")}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-3.5 mt-3.5 mb-0 p-0 list-none font-mono text-[14px] text-ink-secondary">
                  {tools.map((tool) => (
                    <li key={tool.name} className="inline-flex items-center gap-[9px]">
                      {tool.icon && (
                        <span
                          aria-hidden="true"
                          className="flex fill-white [&_svg]:block [&_svg]:h-[18px] [&_svg]:w-auto"
                        >
                          {tool.icon}
                        </span>
                      )}
                      {tool.name}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="hidden mt-6 split:block">
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="trail"
              >
                {t("projects.visit")}
              </a>
            </div>
          </div>

          {tasks.length > 0 && (
            <section aria-labelledby={tasksId}>
              <h3 id={tasksId} className={caption}>
                {t("work.tasks")}
              </h3>
              <ul className="mt-[18px] mb-0 p-0 list-none">
                {tasks.map((task) => (
                  <li key={task.title} className="py-[22px] border-t border-cyan/[.12]">
                    <h4 className="m-0 text-[19px] font-normal leading-[1.35] tracking-[-.005em] text-ink">
                      {task.title}
                    </h4>
                    <p className="mt-2 mb-0 text-[15px] font-light leading-[1.7] text-ink-label">
                      {task.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {/* Phones: Visit site stays at the bottom of the window, over the
          body's fade, instead of ending up in the middle of the text. */}
      <div className="absolute z-[3] inset-x-0 bottom-0 flex justify-center pt-4 pb-6 split:hidden">
        <a href={website} target="_blank" rel="noopener noreferrer" className="trail">
          {t("projects.visit")}
        </a>
      </div>

      <div
        ref={letters}
        aria-hidden="true"
        className="vortex-letters absolute inset-0 z-[5] px-[22px] pt-[76px] pointer-events-none split:px-[72px] split:pt-[124px]"
      >
        <div className={heading}>
          {project.role && (
            <p className={roleLine}>
              <Letters>{project.role}</Letters>
              <span className={employeeTag}>
                <span data-letter className="employee-mark" />
                {ECHOES.map(echo => (
                  <span key={echo} data-echo className="employee-mark vortex-echo" />
                ))}
                <Letters>{tag}</Letters>
              </span>
            </p>
          )}
          <p className={title}>
            <Letters>{name}</Letters>
          </p>
        </div>
      </div>
    </Dialog>
  )
}

export default WorkDetails
