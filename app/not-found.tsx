import type { Metadata } from "next"

import { LocalizedPageTitle } from "@/components/localized-page-title"
import { NotFoundView } from "@/components/not-found-view"
import { bi } from "@/lib/cv-data"

const title = bi(
  "Halaman tidak ditemukan — Hadidwirsty",
  "Page not found — Hadidwirsty"
)

export const metadata: Metadata = {
  title: title.id,
  description:
    "Halaman tidak ditemukan. Kembali ke beranda untuk melihat portofolio.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <>
      <LocalizedPageTitle title={title} />
      <NotFoundView />
    </>
  )
}
