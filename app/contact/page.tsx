import { LocalizedPageTitle } from "@/components/localized-page-title"
import { bi, subpages } from "@/lib/cv-data"
import { createPageMetadata } from "@/lib/site-metadata"
import { VexooSubpageShell } from "@/components/vexoo-subpage-shell"
import { ContactHero } from "@/components/contact/contact-hero"
import { PlayfulFooter } from "@/components/playful-footer"

export const metadata = createPageMetadata(
  "/contact",
  bi(
    `${subpages.contact.title.id} — Hadidwirsty`,
    `${subpages.contact.title.en} — Hadidwirsty`
  ),
  subpages.contact.description
)

export default function ContactPage() {
  return (
    <VexooSubpageShell currentSectionKey="contact" footer={<PlayfulFooter />}>
      <LocalizedPageTitle
        title={bi(metadata.title, metadata.openGraph.title)}
      />
      <ContactHero />
    </VexooSubpageShell>
  )
}
