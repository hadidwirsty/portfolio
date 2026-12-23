"use client"

import Link from "next/link"
import { ArrowRight, Download } from "lucide-react"

import { bi, profile, subpages, ui } from "@/lib/cv-data"
import { useLanguage, useT } from "@/lib/language-context"
import { cn } from "@/lib/utils"
import { KineticHeading } from "@/components/kinetic-heading"
import {
  AboutActionLabel,
  aboutActionStyles,
} from "@/components/sections/about-action"
import { detailActionRollProps } from "@/components/ui/detail-action"
import { LetterRoll } from "@/components/ui/letter-roll"

const downloadLabel = bi("Unduh", "Download")
const caseStudyLabel = bi("studi kasus", "case study")
const caseStudiesHeading = bi("Studi kasus:", "Case studies:")

export function PortfolioHero({
  caseStudies,
}: {
  caseStudies: readonly { href: string; name: string }[]
}) {
  const { lang } = useLanguage()
  const download = useT(downloadLabel)
  const headingText = useT(subpages.portfolio.title)
  const descriptionText = useT(subpages.portfolio.description)
  const caseStudyText = useT(caseStudyLabel)
  const caseStudiesPrefix = useT(caseStudiesHeading)
  const highlightsFile = useT(profile.portfolioHighlightsFile)
  const downloadHighlightsText = useT(ui.downloadHighlights)
  const portfolioFile = useT(profile.portfolioFile)
  const downloadPortfolioText = useT(ui.downloadPortfolio)

  return (
    <section className="relative flex w-full flex-col items-center justify-center gap-3 sm:gap-4">
      <KineticHeading text={headingText} motionKey="portfolio" peek="0" />
      <p className="max-w-xl text-center font-mono text-xs leading-relaxed text-pretty text-muted-foreground sm:text-sm lg:max-w-2xl">
        {descriptionText}
      </p>
      <div className="flex flex-col items-center gap-2.5 pt-0.5 md:flex-row md:flex-wrap md:justify-center md:gap-x-3 md:gap-y-2">
        <a
          href={highlightsFile}
          download
          aria-label={`${download} ${downloadHighlightsText}`}
          title={`${download} ${downloadHighlightsText}`}
          className={cn(aboutActionStyles.primary, "group max-w-full px-5")}
        >
          <Download
            aria-hidden="true"
            className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5"
          />
          <AboutActionLabel
            key={`highlights-pdf-${lang}`}
            text={downloadHighlightsText}
          />
        </a>
        <a
          href={portfolioFile}
          download
          aria-label={`${download} ${downloadPortfolioText}`}
          title={`${download} ${downloadPortfolioText}`}
          className={cn(aboutActionStyles.outline, "group max-w-full px-5")}
        >
          <Download
            aria-hidden="true"
            className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5"
          />
          <AboutActionLabel
            key={`portfolio-pdf-${lang}`}
            text={downloadPortfolioText}
          />
        </a>
        <div className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="font-mono text-xs text-muted-foreground">
            {caseStudiesPrefix}
          </span>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {caseStudies.map(({ href, name }) => (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  aria-label={`${name}, ${caseStudyText}`}
                  className="group inline-flex min-h-8 items-center gap-1.5 rounded-sm px-1 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring any-pointer-coarse:min-h-11"
                >
                  <LetterRoll
                    {...detailActionRollProps}
                    text={name}
                    staticUnderline
                    className="after:bg-muted-foreground/60 group-hover:after:bg-current group-focus-visible:after:bg-current"
                  />
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
