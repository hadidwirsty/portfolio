import type { Metadata } from "next"

import { NotFoundView } from "@/components/not-found-view"

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan — Hadidwirsty",
  description:
    "Halaman tidak ditemukan. Kembali ke beranda untuk melihat portofolio.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return <NotFoundView />
}
