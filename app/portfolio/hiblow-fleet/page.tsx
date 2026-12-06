import type { Metadata } from "next"

import { HiBlowFleetCaseStudy } from "@/components/portfolio/hiblow-fleet-case-study"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { publicSelectedWorks } from "@/lib/public-portfolio-data"

const project = publicSelectedWorks.projectsByRef["hiblow-fleet"]

export const metadata: Metadata = {
  title: "HiBlow Fleet — Hadidwirsty",
  description: project.shortDescription.id,
  openGraph: {
    title: "HiBlow Fleet — Hadidwirsty",
    description: project.shortDescription.en,
    type: "article",
  },
}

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
