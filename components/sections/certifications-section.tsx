"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FeaturePanelBackground } from "@/components/ui/feature-panel-background"
import { SectionHeading } from "@/components/section-heading"
import {
  AboutActionLabel,
  aboutActionStyles,
} from "@/components/sections/about-action"
import { CertificateCredentialLink } from "@/components/stack/certificate-credential-link"
import { aboutCertifications, bi } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"

const title = bi("Kredensial Pilihan", "Selected Credentials")
const archiveLabel = bi("Lihat Arsip Pembelajaran", "View Learning Archive")

function CertificationsSection({
  showArchiveLink,
}: {
  showArchiveLink: boolean
}) {
  const { lang } = useLanguage()

  return (
    <section id="certifications" className="scroll-mt-20">
      <SectionHeading title={title} className="mb-4 sm:mb-6 lg:mb-8" />

      <ul className="grid gap-4 sm:grid-cols-2">
        {aboutCertifications.map((credential) => (
          <li key={credential.id}>
            <Card className="feature-panel h-full p-4 sm:p-6">
              <FeaturePanelBackground />
              <CardContent className="flex-1 p-0">
                <div className="space-y-1">
                  <h3 className="font-heading font-medium text-foreground">
                    {credential.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {credential.issuer}
                  </p>
                  {credential.detail && (
                    <p className="text-sm text-muted-foreground">
                      {credential.detail[lang]}
                    </p>
                  )}
                  <p className="font-mono text-xs text-muted-foreground">
                    {credential.period[lang]}
                  </p>
                </div>
                <CertificateCredentialLink
                  certificate={{
                    title: credential.name,
                    credentialUrl: credential.credentialUrl,
                  }}
                  lang={lang}
                  className="mt-auto min-h-11"
                />
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      {showArchiveLink && (
        <Link
          href="/stack#certifications-section"
          className={buttonVariants({
            variant: "outline",
            className: `${aboutActionStyles.outline} mt-3`,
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
