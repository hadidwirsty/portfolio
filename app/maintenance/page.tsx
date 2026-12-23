import type { Metadata } from "next"

import { LocalizedPageTitle } from "@/components/localized-page-title"
import { MaintenanceView } from "@/components/maintenance-view"
import { bi } from "@/lib/cv-data"

const title = bi(
  "Halaman sedang diperbarui — Hadidwirsty",
  "Page under maintenance — Hadidwirsty"
)

export const metadata: Metadata = {
  title: title.id,
  description:
    "Halaman sedang diperbarui. Kembali ke beranda atau unduh CV dari halaman ini.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function MaintenancePage() {
  return (
    <>
      <LocalizedPageTitle title={title} />
      <MaintenanceView />
    </>
  )
}
