"use client"

import { CaseStudyLayout } from "@/components/portfolio/case-study-layout"
import {
  LiveProjectLink,
  ProjectActionLink,
} from "@/components/portfolio/live-project-link"
import { bi, type Bi } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"
import type { PublicProjectCard } from "@/lib/public-portfolio-data"

const demoNote = bi(
  "Demo berjalan secara lokal dengan 100% data sintetis.",
  "Run the demo locally with 100% synthetic data."
)
const heading = bi(
  "Dari ritase ke laporan armada",
  "From trip logs to fleet reports"
)
const introduction = bi(
  "Saya merancang dan membangun HiBlow Fleet untuk menggantikan pencatatan manual perjalanan dan transaksi keuangan di usaha angkutan semen curah keluarga saya.",
  "I designed and built HiBlow Fleet to replace manual trip and financial records for my family’s bulk cement trucking business."
)
const role = bi("Pengembang sisi klien dan server", "Full-Stack Developer")
const workflowHeading = bi(
  "Alur pencatatan ritase",
  "The trip logging workflow"
)
const decisionsHeading = bi("Keputusan teknis", "Engineering decisions")
const workflow = [
  {
    title: bi("Catat perjalanan", "Log the trip"),
    description: bi(
      "Pengelola mencatat data kendaraan dan muatan, lalu memilih tujuan dari katalog acuan tarif.",
      "The operator records the vehicle and load, then selects a destination from the rate catalog."
    ),
  },
  {
    title: bi("Periksa perhitungan", "Review the calculation"),
    description: bi(
      "Formulir menampilkan hasil kalkulasi berdasarkan tarif, tonase, dan biaya perjalanan. Pengelola bisa meninjau hasilnya sebelum menyimpan ritase.",
      "The form shows calculations based on the rate, tonnage, and trip expenses. The operator can review the results before saving the trip."
    ),
  },
  {
    title: bi("Tinjau laporan", "Review the reports"),
    description: bi(
      "Pengelola meninjau transaksi di dasbor. Investor membuka laporan bagi hasil miliknya setelah periode difinalisasi.",
      "The operator reviews transactions in the dashboard. Investors can view their own profit-sharing reports once the period is finalized."
    ),
  },
]

const decisions = [
  {
    title: bi(
      "Pisahkan kalkulasi dari formulir",
      "Keep calculations separate from the form"
    ),
    description: bi(
      "Fungsi TypeScript menghitung laba perjalanan dari pendapatan dan biaya langsung. Formulir menggunakan hasilnya untuk pratinjau, sementara tes Vitest memeriksa aturan perhitungan tanpa perlu merender antarmuka.",
      "TypeScript functions calculate trip profit from revenue and direct expenses. The form uses the result for its preview, and Vitest tests cover the calculation rules without rendering the interface."
    ),
  },
  {
    title: bi("Batasi akses di server", "Enforce access on the server"),
    description: bi(
      "Server Action memvalidasi input dengan Zod dan memeriksa peran pengelola sebelum menyimpan ritase. Saat menyiapkan laporan, server memilih porsi bagi hasil akun yang sedang masuk dari periode yang sudah difinalisasi.",
      "The Server Action validates input with Zod and checks the operator’s role before saving the trip. When preparing the report, the server selects the signed-in account’s profit shares from finalized periods."
    ),
  },
]

export function HiBlowFleetCaseStudy({
  period,
  demoRepository,
  liveApp,
  highlights,
}: {
  period: Bi
  demoRepository?: NonNullable<PublicProjectCard["repositoryLinks"]>[number]
  liveApp: PublicProjectCard["liveApp"]
  highlights: PublicProjectCard["highlights"]
}) {
  const { lang } = useLanguage()

  return (
    <CaseStudyLayout
      lang={lang}
      name="HiBlow Fleet"
      projectRef="hiblow-fleet"
      subtitle={heading}
      overview={
        <>
          <p className="max-w-prose leading-relaxed text-muted-foreground">
            {introduction[lang]}
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-2.5 font-mono text-xs text-muted-foreground">
            <span>{role[lang]}</span>
            <span>{period[lang]}</span>
          </p>
        </>
      }
      coverImage="/images/portfolio/13-hiblow-fleet.png"
      highlights={highlights}
      actions={
        <>
          {liveApp && <LiveProjectLink app={liveApp} lang={lang} />}
          {demoRepository && (
            <ProjectActionLink
              href={demoRepository.href}
              label={demoRepository.label[lang]}
              note={demoNote[lang]}
            />
          )}
        </>
      }
      workflow={{ heading: workflowHeading, items: workflow }}
      decisions={{ heading: decisionsHeading, items: decisions }}
    />
  )
}
