import { LocalizedPageTitle } from "@/components/localized-page-title"
import { VexooDashboard } from "@/components/vexoo-dashboard"
import { bi, profile } from "@/lib/cv-data"
import { createPageMetadata } from "@/lib/site-metadata"

export const metadata = createPageMetadata(
  "/",
  bi(
    `${profile.name} — ${profile.role.id}`,
    `${profile.name} — ${profile.role.en}`
  ),
  bi(
    "Muhammad Hadid Wiransetyo, Frontend Engineer di Semarang. Dashboard operasional dan alur persetujuan dengan React, Next.js, dan TypeScript.",
    "Muhammad Hadid Wiransetyo, Frontend Engineer in Semarang. Operational dashboards and approval flows with React and Next.js."
  )
)

export default function Page() {
  return (
    <>
      <LocalizedPageTitle
        title={bi(metadata.title, metadata.openGraph.title)}
      />
      <VexooDashboard />
    </>
  )
}
