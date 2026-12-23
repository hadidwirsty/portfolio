import { LocalizedPageTitle } from "@/components/localized-page-title"
import { PlayfulFooter } from "@/components/playful-footer"
import { AboutIntro } from "@/components/sections/about-intro"
import { AchievementsSection } from "@/components/sections/achievements-section"
import { CertificationsSection } from "@/components/sections/certifications-section"
import { EducationSection } from "@/components/sections/education-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { TickerStrip } from "@/components/ticker-strip"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { bi, subpages } from "@/lib/cv-data"
import { createPageMetadata } from "@/lib/site-metadata"
import { publicExperience } from "@/lib/public-experience-data"
import { shouldShowStackCertifications } from "@/lib/stack-visibility"

export const metadata = createPageMetadata(
  "/about",
  bi(
    `${subpages.about.title.id} — Hadidwirsty`,
    `${subpages.about.title.en} — Hadidwirsty`
  ),
  subpages.about.description
)

export default function AboutPage() {
  return (
    <VexooSubpageShell currentSectionKey="about" footer={<PlayfulFooter />}>
      <LocalizedPageTitle
        title={bi(metadata.title, metadata.openGraph.title)}
      />
      <div id="top" className="flex w-full flex-1 flex-col justify-between">
        <div className="flex min-w-0 flex-col gap-9 pt-5 sm:gap-12 sm:pt-7 lg:gap-16 lg:pt-10">
          <AboutIntro />
          <ExperienceSection entries={publicExperience} />
          <div className="grid grid-cols-1 gap-9 sm:gap-12 md:grid-cols-2 md:gap-x-6 md:gap-y-0 lg:gap-x-8">
            <EducationSection />
            <AchievementsSection />
          </div>
          <CertificationsSection
            showArchiveLink={shouldShowStackCertifications()}
          />
        </div>
        <div className="mt-auto pt-8 pb-6 sm:pt-10">
          <TickerStrip showPauseControl className="[&>button]:rounded-full" />
        </div>
      </div>
    </VexooSubpageShell>
  )
}
