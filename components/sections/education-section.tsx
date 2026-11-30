"use client"

import Link from "next/link"
import { ArrowUpRight, Calendar, GraduationCap } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FeaturePanelBackground } from "@/components/ui/feature-panel-background"
import { SectionHeading } from "@/components/section-heading"
import {
  AboutActionLabel,
  aboutActionStyles,
} from "@/components/sections/about-action"
import { bi, education, nav, ui, type EducationEntry } from "@/lib/cv-data"
import { useT } from "@/lib/language-context"
import { getProjectFragment } from "@/lib/skills-portfolio-navigation"

const thesisLinkLabel = bi("Lihat Skripsi", "View Thesis")
const netmonkLabel = bi("Lihat Netmonk Analytics", "View Netmonk Analytics")

function EducationSection() {
  return (
    <section
      id="education"
      className="min-w-0 scroll-mt-20 md:row-span-2 md:grid md:grid-rows-subgrid"
    >
      <SectionHeading title={nav.education} className="mb-4 sm:mb-6 lg:mb-8" />

      {education
        .filter(({ id }) => id === "ugm")
        .map((entry) => (
          <EducationCard key={entry.id} entry={entry} />
        ))}
    </section>
  )
}

function EducationCard({ entry }: { entry: EducationEntry }) {
  const degree = useT(entry.degree)
  const gpaLabel = useT(ui.gpa)
  const score = useT(entry.score)
  const thesisTitle = useT(entry.thesis?.title)
  const thesisLabel = useT(ui.thesis)
  const repositoryLabel = useT(thesisLinkLabel)
  const projectLabel = useT(netmonkLabel)

  return (
    <Card className="feature-panel @container p-4 sm:p-6">
      <FeaturePanelBackground />
      <CardHeader className="grid grid-cols-1 items-start gap-3 p-0 @lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GraduationCap aria-hidden="true" className="size-5" />
          </div>
          <div>
            <CardTitle className="font-heading text-base leading-snug font-medium wrap-anywhere text-foreground sm:text-lg">
              {entry.institution}
            </CardTitle>
            <p className="mt-0.5 text-sm text-muted-foreground">{degree}</p>
          </div>
        </div>

        <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
          <Calendar aria-hidden="true" className="size-3" />
          {entry.period}
        </span>
      </CardHeader>

      <CardContent className="p-0">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">{gpaLabel}</span>
          <Badge variant="outline" className="font-mono text-xs font-semibold">
            {score}
          </Badge>
        </div>
        {entry.thesis && (
          <div className="space-y-1">
            <h4 className="font-medium text-foreground">{thesisLabel}</h4>
            <p className="max-w-prose leading-relaxed text-muted-foreground">
              {thesisTitle}
            </p>
          </div>
        )}
        {entry.thesis && (
          <div className="mt-1 flex flex-wrap gap-2">
            <a
              href={entry.thesis.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "outline",
                className: aboutActionStyles.outline,
              })}
            >
              <AboutActionLabel text={repositoryLabel} />
              <ArrowUpRight aria-hidden="true" />
            </a>
            <Link
              href={`/portfolio${getProjectFragment("netmonk")}`}
              scroll={false}
              className={buttonVariants({
                variant: "outline",
                className: aboutActionStyles.outline,
              })}
            >
              <AboutActionLabel text={projectLabel} />
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { EducationSection }
