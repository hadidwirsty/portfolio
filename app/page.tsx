import { VexooDashboard } from "@/components/vexoo-dashboard"
import { bi, profile } from "@/lib/cv-data"
import { createPageMetadata } from "@/lib/site-metadata"

export const metadata = createPageMetadata(
  "/",
  bi(`${profile.name} — ${profile.role.id}`, "Hadidwirsty"),
  bi(
    "Portofolio dan CV Muhammad Hadid Wiransetyo, Frontend Engineer di Semarang yang mengembangkan aplikasi web enterprise dengan TypeScript, React, dan Next.js.",
    "Portfolio and résumé of Muhammad Hadid Wiransetyo, a Frontend Engineer in Semarang working with TypeScript, React, and Next.js."
  )
)

export default function Page() {
  return <VexooDashboard />
}
