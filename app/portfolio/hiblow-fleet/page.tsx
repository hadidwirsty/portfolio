import { LocalizedPageTitle } from "@/components/localized-page-title"
import { PlayfulFooter } from "@/components/playful-footer"
import { HiBlowFleetCaseStudy } from "@/components/portfolio/hiblow-fleet-case-study"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { bi } from "@/lib/cv-data"
import { publicSelectedWorks } from "@/lib/public-portfolio-data"
import { createPageMetadata } from "@/lib/site-metadata"

const project = publicSelectedWorks.projectsByRef["hiblow-fleet"]

export const metadata = createPageMetadata(
  "/portfolio/hiblow-fleet",
  bi(
    "Studi Kasus HiBlow Fleet: Manajemen Armada — Hadidwirsty",
    "HiBlow Fleet: Fleet & Finance Case Study — Hadidwirsty"
  ),
  project.shortDescription
)

export default function HiBlowFleetPage() {
  return (
    <VexooSubpageShell
      currentSectionKey="portfolio"
      footer={<PlayfulFooter />}
      compactTickerOnPortraitTablet
    >
      <LocalizedPageTitle
        title={bi(metadata.title, metadata.openGraph.title)}
      />
      <HiBlowFleetCaseStudy
        period={project.period}
        demoRepository={project.repositoryLinks?.[0]}
        liveApp={project.liveApp}
        highlights={project.highlights}
      />
    </VexooSubpageShell>
  )
}
