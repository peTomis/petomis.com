// External Imports
import { useState, type CSSProperties } from "react"

// Components
import WorkCard from "./components/work-card"
import WorkDetails from "./components/work-details"

// Hooks
import { useTranslation } from "next-i18next/pages"
import { type Project, useProjects } from "@/hooks/useProjects"

// Atoms
import SectionDivider from "@/ui/atoms/section-divider"

// Utils
import { WebsiteSection, sectionContainer } from "@/utils"
import { cn } from "@/utils/cn"

/**
 * Work: worlds in two columns. The right column sinks by the room the title
 * takes on phones; on wide screens the title is for screen readers only, so
 * the worlds speak for themselves. The first row's worlds are larger, and
 * each column keeps its planets on its outer side. Phones stack them in one
 * column, alternating sides, under the title.
 */
const Work = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<
    Project["id"] | undefined
  >(undefined)
  const projects = useProjects()
  // Resolve from current translations instead of retaining an old snapshot.
  const selectedProject = projects.find((project) => project.id === selectedProjectId)
  const { t } = useTranslation("home")

  const card = (project: Project, index: number) => (
    // Phones read the worlds in data order, after the title (order 0); the
    // two columns take them in turn. `--order` holds any number of them.
    <div
      key={project.id}
      className="order-[var(--order)] split:order-none"
      style={{ "--order": index + 1 } as CSSProperties}
    >
      <WorkCard
        project={project}
        size={index < 2 ? "large" : "small"}
        side={index % 2 === 0 ? "left" : "right"}
        onOpenDetails={() => setSelectedProjectId(project.id)}
      />
    </div>
  )
  const columns = [0, 1].map((column) =>
    projects
      .map((project, index) => ({ project, index }))
      .filter(({ index }) => index % 2 === column)
  )

  return (
    <section
      id={WebsiteSection.WORK}
      aria-labelledby="work-title"
      className="relative pb-[72px] split:pt-[140px] split:pb-0"
    >
      <SectionDivider />
      <div
        className={cn(
          sectionContainer,
          "grid gap-y-14 split:grid-cols-2 split:grid-rows-[auto_1fr] split:gap-x-14 split:gap-y-0"
        )}
      >
        {/* On wide screens the cell keeps the height it had with the title
            shown (30 + 50 + 118px), so the right column still sinks. */}
        <div className="text-center split:col-start-2 split:row-start-1 split:h-[198px]">
          <h2
            id="work-title"
            className="m-0 font-extralight text-[46px] leading-[1.05] tracking-[-.03em] text-ink split:sr-only"
          >
            {t("projects.title")}
          </h2>
        </div>
        <div className="contents split:grid split:gap-y-[72px] split:col-start-1 split:row-start-1 split:row-span-2">
          {columns[0].map(({ project, index }) => card(project, index))}
        </div>
        <div className="contents split:grid split:gap-y-[72px] split:col-start-2 split:row-start-2">
          {columns[1].map(({ project, index }) => card(project, index))}
        </div>
      </div>
      {selectedProject && (
        <WorkDetails
          onClose={() => setSelectedProjectId(undefined)}
          project={selectedProject}
        />
      )}
    </section>
  )
}

export default Work
