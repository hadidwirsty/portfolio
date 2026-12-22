import { PlayfulFooter } from "@/components/playful-footer"
import { NetmonkCaseStudy } from "@/components/portfolio/netmonk-case-study"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { publicSelectedWorks } from "@/lib/public-portfolio-data"
import { createPageMetadata } from "@/lib/site-metadata"

const project = publicSelectedWorks.projectsByRef.netmonk
export const metadata = createPageMetadata(
  "/portfolio/netmonk",
  `${project.name} — Hadidwirsty`,
  project.shortDescription
)

export default function NetmonkPage() {
  return (
    <VexooSubpageShell currentSectionKey="portfolio" footer={<PlayfulFooter />}>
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
