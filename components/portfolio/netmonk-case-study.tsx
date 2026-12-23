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
import { bi } from "@/lib/cv-data"
import { useT, useLanguage } from "@/lib/language-context"
import type { PublicProjectCard } from "@/lib/public-portfolio-data"

const thesisUrl = "https://etd.repository.ugm.ac.id/penelitian/detail/239217"
const back = bi("Kembali ke portofolio", "Back to portfolio")
const thesis = bi("Baca abstrak skripsi UGM", "Read the UGM thesis abstract")
const subtitle = bi(
  "Memantau pesanan layanan lintas wilayah",
  "Tracking service orders across regions"
)
const contribution = bi("Kontribusi saya", "My contribution")
const workflowTitle = bi(
  "Alur pemantauan pesanan versi skripsi",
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
      "Tanda tangani akses dasbor di server",
      "Sign dashboard access on the server"
    ),
    description: bi(
      "Pada versi skripsi, token sesi diperbarui otomatis. Backend menerbitkan JWT bertanda tangan untuk dasbor Metabase yang berlaku 10 menit.",
      "The thesis version renews session tokens automatically. Its backend issues a signed JWT for Metabase that expires after 10 minutes."
    ),
  },
]

export function NetmonkCaseStudy({
  name,
  description,
  role,
  coverImage,
  highlights,
  liveApp,
}: Pick<
  PublicProjectCard,
  "name" | "description" | "role" | "coverImage" | "highlights" | "liveApp"
>) {
  const { lang } = useLanguage()
  const introText = useT(description)
  const roleText = useT(role)
  const backLabel = useT(back)
  const thesisLabel = useT(thesis)
  const subtitleText = useT(subtitle)
  const contributionLabel = useT(contribution)
  const workflowLabel = useT(workflowTitle)
  const decisionsLabel = useT(decisionsTitle)

  return (
    <article className="mx-auto w-full max-w-6xl space-y-10 px-2 pt-6 pb-24 sm:px-6 sm:pt-10 lg:space-y-14">
      <Link
        href="/portfolio#project-netmonk"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        <LetterRoll
          text={backLabel}
          {...detailActionRollProps}
          staticUnderline
        />
      </Link>

      <header className="grid items-center gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div className="space-y-4">
          <h1 className="font-pixel text-4xl leading-none font-bold tracking-tight sm:text-6xl">
            {name}
          </h1>
          <p className="font-heading text-2xl leading-tight font-semibold sm:text-3xl">
            {subtitleText}
          </p>
          <p className="max-w-prose leading-relaxed text-muted-foreground">
            {introText}
          </p>
          {liveApp && <LiveProjectLink app={liveApp} lang={lang} />}
          <a
            href={thesisUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={detailActionStyles.outline}
          >
            <LetterRoll text={thesisLabel} {...detailActionRollProps} />
            <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
          </a>
        </div>

        {coverImage && (
          <figure className="space-y-3">
            <Image
              src={coverImage}
              alt=""
              width={1672}
              height={941}
              sizes="(max-width: 1023px) 92vw, 580px"
              className="h-auto w-full rounded-2xl border border-border"
              preload
            />
            {highlights && highlights.length > 0 && (
              <figcaption className="grid grid-cols-2 gap-x-4 text-sm text-muted-foreground">
                {highlights.map(({ value, label }) => (
                  <p key={label.en}>
                    <strong className="block font-mono text-lg text-foreground">
                      {value}
                    </strong>
                    {label[lang]}
                  </p>
                ))}
              </figcaption>
            )}
          </figure>
        )}
      </header>

      <section
        aria-labelledby="netmonk-contribution"
        className="space-y-3 border-t border-border pt-6"
      >
        <h2
          id="netmonk-contribution"
          className="font-heading text-2xl font-bold sm:text-3xl"
        >
          {contributionLabel}
        </h2>
        <p className="max-w-prose leading-relaxed text-muted-foreground">
          {roleText}
        </p>
      </section>

      <section
        aria-labelledby="netmonk-workflow"
        className="space-y-5 border-t border-border pt-6"
      >
        <h2
          id="netmonk-workflow"
          className="font-heading text-2xl font-bold sm:text-3xl"
        >
          {workflowLabel}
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
        aria-labelledby="netmonk-decisions"
        className="space-y-5 border-t border-border pt-6"
      >
        <h2
          id="netmonk-decisions"
          className="font-heading text-2xl font-bold sm:text-3xl"
        >
          {decisionsLabel}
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
