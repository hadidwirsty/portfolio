import { LocalizedPageTitle } from "@/components/localized-page-title"
import { PlayfulFooter } from "@/components/playful-footer"
import { NetmonkCaseStudy } from "@/components/portfolio/netmonk-case-study"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { bi } from "@/lib/cv-data"
import { netmonkInternship, netmonkThesis } from "@/lib/cv-professional-data"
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
    <VexooSubpageShell
      currentSectionKey="portfolio"
      footer={<PlayfulFooter />}
      compactTickerOnPortraitTablet
    >
      <LocalizedPageTitle
        title={bi(metadata.title, metadata.openGraph.title)}
      />
      <NetmonkCaseStudy
        name={project.name}
        internship={netmonkInternship}
        thesisProject={netmonkThesis}
        coverImage={project.coverImage}
        highlights={project.highlights}
        liveApp={project.liveApp}
      />
    </VexooSubpageShell>
  )
}
