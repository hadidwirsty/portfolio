"use client"

import { CaseStudyLayout } from "@/components/portfolio/case-study-layout"
import {
  LiveProjectLink,
  ProjectActionLink,
} from "@/components/portfolio/live-project-link"
import { bi, type Bi } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"
import type { PublicProjectCard } from "@/lib/public-portfolio-data"

const thesisUrl = "https://etd.repository.ugm.ac.id/penelitian/detail/239217"
const thesis = bi("Baca abstrak skripsi UGM", "Read the UGM thesis abstract")
const subtitle = bi(
  "Prototype pemantauan pesanan NCX dan Scone",
  "A prototype for tracking NCX and Scone orders"
)
const internshipLabel = bi(
  "Magang di Telkom Indonesia",
  "Telkom Indonesia internship"
)
const thesisProjectLabel = bi("Skripsi UGM", "UGM thesis")
const workflowTitle = bi(
  "Alur pemantauan versi skripsi",
  "Order tracking in the thesis prototype"
)
const decisionsTitle = bi("Keputusan teknis", "Engineering decisions")

const workflow = [
  {
    title: bi("Pilih jenis pesanan", "Choose an order type"),
    description: bi(
      "Buka daftar NCX atau Scone sesuai jenis pesanan layanan yang ingin dipantau.",
      "Open the NCX or Scone list for the service orders you want to track."
    ),
  },
  {
    title: bi("Persempit cakupan wilayah", "Narrow the region"),
    description: bi(
      "Pada daftar NCX, pilih divisi regional (TREG) lalu wilayah Witel untuk mempersempit hasil.",
      "On the NCX list, select a regional division (TREG) and then a Witel area to narrow the results."
    ),
  },
  {
    title: bi("Tinjau status pesanan", "Review order status"),
    description: bi(
      "Di NCX, lihat kolom Status Fulfillment. Di Scone, lihat kolom Status Aktivasi, Status WFM, dan Status Resume.",
      "In NCX, check the Status Fulfillment column. In Scone, check Status Aktivasi, Status WFM, and Status Resume."
    ),
  },
]

const decisions = [
  {
    title: bi(
      "Hubungkan filter TREG dan Witel",
      "Link the TREG and Witel filters"
    ),
    description: bi(
      "Pilihan Witel mengikuti TREG yang aktif. Saat TREG berubah, antarmuka mengosongkan pilihan Witel sebelumnya agar filter wilayah bisa dipilih kembali sesuai cakupan baru.",
      "The selected TREG determines the available Witel options. Changing TREG clears the previous Witel selection so that users can choose an area in the new region."
    ),
  },
  {
    title: bi(
      "Batasi durasi akses dashboard",
      "Limit how long the dashboard can be accessed"
    ),
    description: bi(
      "Server menerbitkan signed JWT yang berlaku 10 menit untuk membatasi durasi akses dashboard Metabase yang disematkan.",
      "The server issues a signed JWT that expires after 10 minutes to limit access to embedded Metabase dashboards."
    ),
  },
]

export function NetmonkCaseStudy({
  name,
  coverImage,
  highlights,
  liveApp,
  internship,
  thesisProject,
}: Pick<PublicProjectCard, "name" | "coverImage" | "highlights" | "liveApp"> & {
  internship: Bi
  thesisProject: Bi
}) {
  const { lang } = useLanguage()

  return (
    <CaseStudyLayout
      lang={lang}
      name={name}
      projectRef="netmonk"
      subtitle={subtitle}
      overview={
        <dl className="space-y-2.5">
          <div>
            <dt className="text-sm font-semibold">{internshipLabel[lang]}</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">
              {internship[lang]}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold">
              {thesisProjectLabel[lang]}
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">
              {thesisProject[lang]}
            </dd>
          </div>
        </dl>
      }
      coverImage={coverImage}
      highlights={highlights}
      actions={
        <>
          {liveApp && <LiveProjectLink app={liveApp} lang={lang} />}
          <ProjectActionLink href={thesisUrl} label={thesis[lang]} />
        </>
      }
      workflow={{ heading: workflowTitle, items: workflow }}
      decisions={{ heading: decisionsTitle, items: decisions }}
    />
  )
}
