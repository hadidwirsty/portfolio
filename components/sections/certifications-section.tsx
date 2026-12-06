"use client"

import Link from "next/link"
import { ArrowUpRight, ZoomIn } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import { SectionHeading } from "@/components/section-heading"
import {
  AboutActionLabel,
  aboutActionStyles,
} from "@/components/sections/about-action"
import { CertificateCredentialLink } from "@/components/stack/certificate-credential-link"
import { CertificateDetail } from "@/components/stack/certificate-detail"
import { CertificateSticker } from "@/components/stack/certificate-sticker"
import { aboutCertifications } from "@/lib/about-certifications"
import { bi } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"

const title = bi("Kredensial Pilihan", "Selected Credentials")
const archiveLabel = bi("Lihat Arsip Pembelajaran", "View Learning Archive")
const monthYearFormatters = {
  id: new Intl.DateTimeFormat("id-ID", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
  en: new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
} as const

function CertificationsSection({
  showArchiveLink,
}: {
  showArchiveLink: boolean
}) {
  const { lang } = useLanguage()
  const formatMonthYear = monthYearFormatters[lang]

  return (
    <section id="certifications" className="scroll-mt-20">
      <SectionHeading
        title={title}
        className="mb-4 sm:mb-6 lg:mb-8"
        showDivider={false}
      />

      <ul className="max-w-4xl divide-y divide-border lg:grid lg:max-w-none lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {aboutCertifications.map((credential) => (
          <li
            key={credential.id}
            className="grid grid-cols-1 items-start gap-y-3 py-5 sm:grid-cols-[clamp(8.5rem,20vw,11rem)_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:gap-y-2 sm:py-4 lg:min-w-0 lg:grid-cols-[clamp(10rem,15vw,16rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-6 lg:gap-y-1 lg:py-3 lg:first:pr-4 lg:last:pl-4"
          >
            <Dialog>
              <div className="certificate-paper-layout relative w-full drop-shadow-sm lg:row-span-2">
                <CertificateSticker certificate={credential.certificate} />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1 bottom-1 grid size-5 place-items-center rounded-full border border-border bg-background text-foreground shadow-xs sm:size-6"
                >
                  <ZoomIn className="size-3 sm:size-3.5" />
                </span>
              </div>
              <div className="min-w-0 space-y-1 text-center sm:text-left">
                <h3 className="font-heading text-base font-medium text-foreground sm:text-lg">
                  {credential.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {credential.issuer}
                </p>
                {credential.detail && (
                  <p className="text-sm font-medium text-foreground">
                    {credential.detail[lang]}
                  </p>
                )}
                <dl className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-1 text-xs text-muted-foreground sm:justify-start">
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt>{lang === "id" ? "Terbit" : "Issued"}</dt>
                    <dd className="font-mono">
                      <time dateTime={credential.issuedAt}>
                        {formatMonthYear.format(new Date(credential.issuedAt))}
                      </time>
                    </dd>
                  </div>
                  {credential.expiresAt && (
                    <div className="flex flex-wrap gap-x-1.5">
                      <dt>
                        {lang === "id" ? "Berlaku hingga" : "Valid until"}
                      </dt>
                      <dd className="font-mono font-medium text-foreground">
                        <time dateTime={credential.expiresAt}>
                          {formatMonthYear.format(
                            new Date(credential.expiresAt)
                          )}
                        </time>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
              <CertificateCredentialLink
                certificate={credential.certificate}
                lang={lang}
                className="min-h-11 justify-self-center rounded-sm border-0 bg-transparent px-0 font-medium text-muted-foreground underline-offset-4 hover:bg-transparent hover:text-foreground hover:underline sm:col-start-3 sm:justify-self-start lg:col-start-2"
              />
              <CertificateDetail certificate={credential.certificate} />
            </Dialog>
          </li>
        ))}
      </ul>

      {showArchiveLink && (
        <Link
          href="/stack#certifications-section"
          className={buttonVariants({
            variant: "outline",
            className: `${aboutActionStyles.outline} mt-3 w-full sm:w-fit`,
          })}
        >
          <AboutActionLabel text={archiveLabel[lang]} />
          <ArrowUpRight aria-hidden="true" />
        </Link>
      )}
    </section>
  )
}

export { CertificationsSection }
