import type { Metadata } from "next"

import { NetmonkCaseStudy } from "@/components/portfolio/netmonk-case-study"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { publicSelectedWorks } from "@/lib/public-portfolio-data"

const project = publicSelectedWorks.projectsByRef.netmonk
const title = `${project.name} — Hadidwirsty`

export const metadata: Metadata = {
  title,
  description: project.shortDescription.id,
  openGraph: {
    title,
    description: project.shortDescription.en,
    type: "article",
  },
}

export default function NetmonkPage() {
  return (
    <VexooSubpageShell currentSectionKey="portfolio">
      <NetmonkCaseStudy
        name={project.name}
        description={project.description}
        role={project.role}
        coverImage={project.coverImage}
        highlights={project.highlights}
      />
    </VexooSubpageShell>
  )
}
