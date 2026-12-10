import { HiBlowFleetCaseStudy } from "@/components/portfolio/hiblow-fleet-case-study"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { publicSelectedWorks } from "@/lib/public-portfolio-data"
import { createPageMetadata } from "@/lib/site-metadata"

const project = publicSelectedWorks.projectsByRef["hiblow-fleet"]

export const metadata = createPageMetadata(
  "/portfolio/hiblow-fleet",
  `${project.name} — Hadidwirsty`,
  project.shortDescription
)

export default function HiBlowFleetPage() {
  return (
    <VexooSubpageShell currentSectionKey="portfolio">
      <HiBlowFleetCaseStudy
        period={project.period}
        role={project.roleLabel}
        demoUrl={project.link}
        highlights={project.highlights}
      />
    </VexooSubpageShell>
  )
}
