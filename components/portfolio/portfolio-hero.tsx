"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { bi, subpages } from "@/lib/cv-data"
import { useT } from "@/lib/language-context"
import { KineticHeading } from "@/components/kinetic-heading"
import { detailActionRollProps } from "@/components/ui/detail-action"
import { LetterRoll } from "@/components/ui/letter-roll"

const caseStudyLabel = bi("studi kasus", "case study")

export function PortfolioHero({
  caseStudies,
}: {
  caseStudies: readonly { href: string; name: string }[]
}) {
  const headingText = useT(subpages.portfolio.title)
  const descriptionText = useT(subpages.portfolio.description)
  const caseStudyText = useT(caseStudyLabel)

  return (
    <section className="relative flex w-full flex-col items-center justify-center gap-4 sm:gap-6">
      <KineticHeading text={headingText} motionKey="portfolio" />
      <p className="max-w-xl text-center font-mono text-xs leading-relaxed text-pretty text-muted-foreground sm:text-sm lg:max-w-2xl">
        {descriptionText}
      </p>
      <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
        {caseStudies.map(({ href, name }) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              aria-label={`${name}, ${caseStudyText}`}
              className="group inline-flex min-h-8 items-center gap-1.5 rounded-sm px-1 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [@media(any-pointer:coarse)]:min-h-11"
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
    </section>
  )
}
