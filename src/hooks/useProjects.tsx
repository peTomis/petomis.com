// Hooks
import { useTranslation } from "next-i18next/pages"

// Data
import { projectsData, type Project, type ProjectTask } from "@/data/projects"

export type { Project } from "@/data/projects"

/**
 * Returns the projects shown in the projects section, with every user-facing string
 * resolved for the active locale. The static (translation-independent) part
 * lives in `@/data/projects`.
 */
export function useProjects(): Project[] {
  const { t } = useTranslation("jobs")

  return projectsData.map(
    ({ roleKey, periodKey, descriptionKey, sentenceKeys, taskKeys, ...project }) => {
      const tasks: ProjectTask[] = taskKeys.map((key) => ({
        title: t(`${key}.title`),
        description: t(`${key}.description`),
      }))

      return {
        ...project,
        role: roleKey ? t(roleKey) : undefined,
        period: periodKey ? t(periodKey) : undefined,
        description: t(descriptionKey),
        sentences: sentenceKeys.map((key) => t(key)),
        ...(tasks.length > 0 ? { tasks } : {}),
      }
    }
  )
}
