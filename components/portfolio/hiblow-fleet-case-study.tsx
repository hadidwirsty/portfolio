"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ExternalLink } from "lucide-react"

import { LiveProjectLink } from "@/components/portfolio/live-project-link"
import {
  detailActionRollProps,
  detailActionStyles,
} from "@/components/ui/detail-action"
import { LetterRoll } from "@/components/ui/letter-roll"
import { bi, type Bi } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"
import type { PublicProjectCard } from "@/lib/public-portfolio-data"

const backLink = bi("Kembali ke portofolio", "Back to portfolio")
const demoNote = bi(
  "Keluarga saya memakai aplikasi ini secara privat. Repositori ini berisi demo yang dapat dijalankan secara lokal dengan 100% data sintetis.",
  "My family uses the app privately. The repository contains a demo you can run locally with 100% synthetic data."
)
const heading = bi(
  "Dari ritase ke laporan armada",
  "From trip logs to fleet reports"
)
const introduction = bi(
  "Saya membangun HiBlow Fleet untuk menggantikan pencatatan manual ritase dan transaksi keuangan di usaha angkutan semen curah keluarga saya. Saya merancang antarmuka dan basis datanya. Perhitungan laba per ritase saya pisahkan ke fungsi TypeScript agar aturannya bisa diuji dengan Vitest tanpa merender formulir.",
  "I built HiBlow Fleet to replace manual trip and financial records for my family’s bulk cement trucking business. I designed the interface and database. I kept the trip profit calculations in separate TypeScript functions so I could test the rules with Vitest without rendering the form."
)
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
  role,
  demoRepository,
  liveApp,
  highlights,
}: {
  period: Bi
  role?: Bi
  demoRepository?: NonNullable<PublicProjectCard["repositoryLinks"]>[number]
  liveApp: PublicProjectCard["liveApp"]
  highlights: PublicProjectCard["highlights"]
}) {
  const { lang } = useLanguage()

  return (
    <article className="mx-auto w-full max-w-6xl space-y-10 px-2 pt-6 pb-24 sm:px-6 sm:pt-10 lg:space-y-14">
      <Link
        href="/portfolio#project-hiblow-fleet"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        <LetterRoll
          text={backLink[lang]}
          {...detailActionRollProps}
          staticUnderline
        />
      </Link>

      <header className="grid items-center gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div className="space-y-4">
          <h1 className="font-pixel text-4xl font-bold tracking-tight sm:text-6xl">
            HiBlow Fleet
          </h1>
          <p className="font-heading text-2xl leading-tight font-semibold sm:text-3xl">
            {heading[lang]}
          </p>
          <p className="max-w-prose leading-relaxed text-muted-foreground">
            {introduction[lang]}
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
            {role && <span>{role[lang]}</span>}
            <span>{period[lang]}</span>
          </p>
          {liveApp && <LiveProjectLink app={liveApp} lang={lang} />}
          {demoRepository && (
            <div className="space-y-2">
              <a
                href={demoRepository.href}
                target="_blank"
                rel="noopener noreferrer"
                className={detailActionStyles.outline}
              >
                <LetterRoll
                  text={demoRepository.label[lang]}
                  {...detailActionRollProps}
                />
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
              <p className="max-w-prose text-sm text-muted-foreground">
                {demoNote[lang]}
              </p>
            </div>
          )}
        </div>

        <figure className="space-y-2">
          <Image
            src="/images/portfolio/13-hiblow-fleet.png"
            alt=""
            width={1672}
            height={941}
            sizes="(max-width: 1023px) 92vw, 580px"
            className="h-auto w-full rounded-2xl border border-border"
            preload
          />
          {highlights && highlights.length > 0 && (
            <figcaption className="space-y-1 text-sm text-muted-foreground">
              {highlights.map(({ value, label }) => (
                <p key={label.en}>
                  <strong className="text-foreground">{value}</strong>{" "}
                  {label[lang]}
                </p>
              ))}
            </figcaption>
          )}
        </figure>
      </header>

      <section
        aria-labelledby="workflow-heading"
        className="space-y-5 border-t border-border pt-6"
      >
        <h2
          id="workflow-heading"
          className="font-heading text-2xl font-bold sm:text-3xl"
        >
          {workflowHeading[lang]}
        </h2>
        <ol className="grid list-inside list-decimal gap-5 marker:font-mono marker:font-semibold md:grid-cols-3 md:gap-8">
          {workflow.map(({ title, description }) => (
            <li key={title.en} className="border-t border-border py-3">
              <h3 className="inline font-semibold">{title[lang]}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {description[lang]}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="decisions-heading"
        className="space-y-5 border-t border-border pt-6"
      >
        <h2
          id="decisions-heading"
          className="font-heading text-2xl font-bold sm:text-3xl"
        >
          {decisionsHeading[lang]}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {decisions.map(({ title, description }) => (
            <section
              key={title.en}
              className="space-y-2 rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <h3 className="font-semibold">{title[lang]}</h3>
              <p className="leading-relaxed text-muted-foreground">
                {description[lang]}
              </p>
            </section>
          ))}
        </div>
      </section>
    </article>
  )
}
