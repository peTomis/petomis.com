// External Libraries
import Image, { type StaticImageData } from "next/image"

// Config
import { projectWebsites } from "@/config/site"

// Data
import { ProjectColor } from "@/data/projectColors"

// Company / tech icons
import MetchLogo from "@/ui/icons/companies/metch"
import BinderlyLogo from "@/ui/icons/companies/binderly"
import Aws from "@/ui/icons/programming/Aws"
import Flutter from "@/ui/icons/programming/Flutter"
import Docker from "@/ui/icons/programming/Docker"
import GitHub from "@/ui/icons/programming/GitHub"
import Go from "@/ui/icons/programming/Go"
import Javascript from "@/ui/icons/programming/Javascript"
import Jest from "@/ui/icons/programming/Jest"
import Jira from "@/ui/icons/programming/Jira"
import Kubernetes from "@/ui/icons/programming/Kubernetes"
import Mongodb from "@/ui/icons/programming/Mongodb"
import Nestjs from "@/ui/icons/programming/NestJs"
import Nextjs from "@/ui/icons/programming/Nextjs"
import NodeJs from "@/ui/icons/programming/Nodejs"
import PostgreSQL from "@/ui/icons/programming/Postgres"
import Swift from "@/ui/icons/programming/Swift"
import Typescript from "@/ui/icons/programming/Typescript"
import VsCode from "@/ui/icons/programming/VsCode"
import Xcode from "@/ui/icons/programming/Xcode"

// Images
import metchImage from "@public/images/metch-bg.png"
import binderlyImage from "@public/images/binderly-bg.jpg"
import anubidigitalBg from "@public/images/anubidigital-bg.png"
import anubidigitalLogo from "@public/images/anubidigital-logo.svg"
import anubidigitalLogoBlack from "@public/images/anubidigital-logo-black.svg"
import pienissimoBg from "@public/images/pienissimo-bg.webp"
import pienissimoLogo from "@public/images/pienissimo-logo.webp"

export interface ProjectTask {
  title: string
  description: string
}

interface ProjectTool {
  name: string
  icon: React.ReactNode
  url: string
}

interface ProjectCollaborator {
  name: string
  url: string
}

/**
 * Fully resolved project, with every user-facing string already translated.
 * This is what {@link useProjects} returns and what the project grid renders.
 */
export interface Project {
  /** Stable identity, independent of display name, translation and order. */
  id: string
  /** Card background image, shown over the brand `color`. */
  background: StaticImageData
  name: string
  /** Project logo (details modal, and the card unless `logo` is set). */
  title: React.JSX.Element
  /** Card-only logo, when the card background needs a different variant. */
  logo?: React.JSX.Element
  description: string
  role?: string
  period?: string
  color: ProjectColor
  tasks?: ProjectTask[]
  website: string
  github?: string
  /** A job (vs a personal project): the card opens the details modal. */
  employee?: boolean
  tools?: ProjectTool[]
  collaborators: ProjectCollaborator[]
  sentences: string[]
}

/**
 * Static, translation-independent description of a project. `useProjects`
 * overlays the translated `description`, `sentences` and `tasks` on top of this.
 */
export interface ProjectStatic {
  id: Project["id"]
  name: string
  background: StaticImageData
  title: React.JSX.Element
  logo?: React.JSX.Element
  color: ProjectColor
  website: string
  github?: string
  collaborators: ProjectCollaborator[]
  /** i18n key (namespace: "jobs") for the short card description. */
  roleKey?: string
  periodKey?: string
  descriptionKey: string
  /** i18n keys for the sentences shown in the expanded detail view. */
  sentenceKeys: string[]
  /**
   * i18n key prefixes for the tasks in the expanded detail view; each resolves
   * to `${key}.title` and `${key}.description`.
   */
  taskKeys: string[]
  tools?: ProjectTool[]
  employee?: boolean
}

/** Shared registry of tech tools, so repeated entries are declared once. */
const tools = {
  flutter: { name: "Flutter", icon: <Flutter />, url: "https://flutter.dev/" },
  react: { name: "React", icon: null, url: "https://react.dev/" },
  aws: { name: "AWS", icon: <Aws />, url: "https://aws.amazon.com/" },
  docker: { name: "Docker", icon: <Docker />, url: "https://www.docker.com/" },
  github: { name: "GitHub", icon: <GitHub />, url: "https://github.com" },
  go: { name: "Go", icon: <Go />, url: "https://go.dev/" },
  javascript: {
    name: "Javascript",
    icon: <Javascript />,
    url: "https://www.javascript.com/",
  },
  jest: { name: "Jest", icon: <Jest />, url: "https://jestjs.io/" },
  jira: {
    name: "Jira",
    icon: <Jira />,
    url: "https://www.atlassian.com/software/jira",
  },
  kubernetes: {
    name: "Kubernetes",
    icon: <Kubernetes />,
    url: "https://kubernetes.io/",
  },
  mongodb: {
    name: "MongoDB",
    icon: <Mongodb />,
    url: "https://www.mongodb.com/",
  },
  nestjs: { name: "NestJS", icon: <Nestjs />, url: "https://nestjs.com/" },
  nextjs: { name: "Next.js", icon: <Nextjs />, url: "https://nextjs.org/" },
  nodejs: { name: "Node.js", icon: <NodeJs />, url: "https://nodejs.org/en/" },
  postgres: {
    name: "PostgreSQL",
    icon: <PostgreSQL />,
    url: "https://www.postgresql.org/",
  },
  swift: {
    name: "Swift",
    icon: <Swift />,
    url: "https://developer.apple.com/swift/",
  },
  typescript: {
    name: "TypeScript",
    icon: <Typescript />,
    url: "https://www.typescriptlang.org/",
  },
  vscode: {
    name: "VS Code",
    icon: <VsCode />,
    url: "https://code.visualstudio.com/",
  },
  xcode: {
    name: "Xcode",
    icon: <Xcode />,
    url: "https://developer.apple.com/xcode/",
  },
} satisfies Record<string, ProjectTool>

const binderly: ProjectStatic = {
  id: "binderly",
  name: "Binderly",
  background: binderlyImage,
  title: <BinderlyLogo size={48} tone="dark" />,
  color: ProjectColor.BINDERLY,
  website: projectWebsites.binderly,
  github: "https://github.com/peTomis/collection-manager",
  collaborators: [],
  descriptionKey: "projects.binderly.description",
  sentenceKeys: [],
  taskKeys: [],
  tools: [tools.nextjs, tools.nestjs, tools.mongodb],
}

const pienissimo: ProjectStatic = {
  id: "pienissimo",
  name: "Pienissimo",
  background: pienissimoBg,
  title: (
    <div className="w-[160px]">
      <span className="sr-only">Pienissimo</span>
      <Image
        src={pienissimoLogo}
        // Fixed CSS size matching the attributes: the image ratio gives
        // 24.6px at 160px wide, and Next warns when the rendered height
        // drifts from the height attribute.
        className="object-cover -z-10 w-[160px] h-6"
        alt="Pienissimo Logo"
        width={160}
        height={24}
      />
    </div>
  ),
  color: ProjectColor.PIENISSIMO,
  website: projectWebsites.pienissimo,
  collaborators: [],
  employee: true,
  roleKey: "pienissimo.role",
  periodKey: "pienissimo.period",
  descriptionKey: "projects.pienissimo.description",
  sentenceKeys: ["pienissimo.sentences.first", "pienissimo.sentences.second"],
  taskKeys: [
    "pienissimo.tasks.booking",
    "pienissimo.tasks.promotions",
    "pienissimo.tasks.api",
    "pienissimo.tasks.cache",
    "pienissimo.tasks.validation",
    "pienissimo.tasks.infrastructure",
  ],
  tools: [
    tools.typescript,
    tools.nestjs,
    tools.nodejs,
    tools.postgres,
    tools.aws,
    tools.kubernetes,
    tools.flutter,
  ],
}

const metch: ProjectStatic = {
  id: "metch",
  name: "Metch",
  background: metchImage,
  title: (
    <div className="w-[160px]">
      <span className="sr-only">Metch</span>
      <MetchLogo />
    </div>
  ),
  color: ProjectColor.RED,
  website: projectWebsites.metch,
  collaborators: [
    {
      name: "Tommaso Oglino",
      url: "https://it.linkedin.com/in/tommaso-oglino",
    },
    { name: "D4NNN", url: "https://github.com/D4NNN" },
  ],
  descriptionKey: "projects.metch.description",
  sentenceKeys: [],
  taskKeys: [],
  tools: [tools.nextjs, tools.react, tools.go],
}

const anubidigital: ProjectStatic = {
  id: "anubidigital",
  name: "Anubi Digital",
  background: anubidigitalBg,
  title: (
    <div className="w-[160px]">
      <span className="sr-only">Anubi Digital</span>
      <Image
        src={anubidigitalLogo}
        className="object-cover -z-10"
        alt="Anubi Digital Logo"
        width={160}
      />
    </div>
  ),
  // "digital" in black on the card's lighter background; the modal's darker
  // red keeps the original red wordmark (`title`).
  logo: (
    <div className="w-[160px]">
      <span className="sr-only">Anubi Digital</span>
      <Image
        src={anubidigitalLogoBlack}
        className="object-cover"
        alt="Anubi Digital Logo"
        width={160}
      />
    </div>
  ),
  color: ProjectColor.ANUBIDIGITAL,
  website: projectWebsites.anubidigital,
  collaborators: [],
  employee: true,
  roleKey: "anubidigital.role",
  periodKey: "anubidigital.period",
  descriptionKey: "projects.anubidigital.description",
  sentenceKeys: [
    "anubidigital.sentences.first",
    "anubidigital.sentences.second",
    "anubidigital.sentences.third",
  ],
  taskKeys: [
    "anubidigital.tasks.platform",
    "anubidigital.tasks.onboarding",
    "anubidigital.tasks.datawarehouse",
    "anubidigital.tasks.rnd",
    "anubidigital.tasks.cloud",
  ],
  tools: [
    tools.nextjs,
    tools.react,
    tools.nestjs,
    tools.typescript,
    tools.postgres,
    tools.mongodb,
    tools.aws,
  ],
}

/** Projects in display order. */
export const projectsData: ProjectStatic[] = [
  pienissimo,
  anubidigital,
  binderly,
  metch,
]
