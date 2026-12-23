import { LocalizedPageTitle } from "@/components/localized-page-title"
import { bi, subpages } from "@/lib/cv-data"
import { createPageMetadata } from "@/lib/site-metadata"
import {
  publicProjectTimelineItems,
  publicSelectedWorks,
} from "@/lib/public-portfolio-data"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { PortfolioHero } from "@/components/portfolio/portfolio-hero"
import { ProjectTimelineAccordion } from "@/components/portfolio/project-timeline-accordion"
import { PortfolioCardFolder } from "@/components/portfolio/portfolio-card-folder"
import { TickerStrip } from "@/components/ticker-strip"
import { PlayfulFooter } from "@/components/playful-footer"

export const metadata = createPageMetadata(
  "/portfolio",
  bi(
    `${subpages.portfolio.title.id} — Hadidwirsty`,
    `${subpages.portfolio.title.en} — Hadidwirsty`
  ),
  subpages.portfolio.description
)

const caseStudies = [
  {
    href: "/portfolio/netmonk",
    name: publicSelectedWorks.projectsByRef.netmonk.name,
  },
  {
    href: "/portfolio/hiblow-fleet",
    name: publicSelectedWorks.projectsByRef["hiblow-fleet"].name,
  },
]

export default function PortfolioPage() {
  return (
    <VexooSubpageShell currentSectionKey="portfolio" footer={<PlayfulFooter />}>
      <LocalizedPageTitle
        title={bi(metadata.title, metadata.openGraph.title)}
      />
      <div className="relative flex w-full flex-1 flex-col justify-between">
        <div className="relative flex w-full flex-col gap-4 sm:gap-6">
          <PortfolioHero caseStudies={caseStudies} />
          <ProjectTimelineAccordion
            projectTimelineItems={publicProjectTimelineItems}
          />
          <PortfolioCardFolder selectedWorks={publicSelectedWorks} />
        </div>
        <div className="mt-auto py-6">
          <TickerStrip />
        </div>
      </div>
    </VexooSubpageShell>
  )
}
