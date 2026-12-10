import type { Metadata } from "next"

import { MaintenanceView } from "@/components/maintenance-view"

export const metadata: Metadata = {
  title: "Halaman sedang diperbarui — Hadidwirsty",
  description:
    "Halaman sedang diperbarui. Kembali ke beranda atau unduh CV dari halaman ini.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function MaintenancePage() {
  return <MaintenanceView />
}
