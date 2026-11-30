"use client"

import { ArrowUpRight, Briefcase, Calendar } from "lucide-react"

import {
  AboutActionLabel,
  aboutActionStyles,
} from "@/components/sections/about-action"
import { ExperienceDetail } from "@/components/sections/experience-detail"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { FeaturePanelBackground } from "@/components/ui/feature-panel-background"
import { SectionHeading } from "@/components/section-heading"
import { nav, ui } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

import type { PublicExperienceEntry } from "@/lib/public-experience-data"

function ExperienceSection({
  entries,
}: {
  entries: readonly PublicExperienceEntry[]
}) {
  return (
    <section id="experience" className="scroll-mt-20">
      <SectionHeading title={nav.experience} className="mb-4 sm:mb-6 lg:mb-8" />

      <ol className="relative space-y-3 pl-6 before:absolute before:top-5 before:bottom-5 before:left-2.25 before:w-px before:bg-border sm:space-y-5 sm:pl-10 sm:before:left-4">
        {entries.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </ol>
    </section>
  )
}

function ExperienceItem({ entry }: { entry: PublicExperienceEntry }) {
  const { lang } = useLanguage()
  const detailsLabel = ui.experienceDialog.viewDetails[lang]
  const period = entry.period[lang]
  const role = entry.role[lang]
  const employmentType = entry.employmentType[lang]

  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute top-5 -left-6 grid size-5 place-items-center rounded-full border border-border bg-background text-primary sm:-left-9.5 sm:size-6"
      >
        <Briefcase className="size-3" />
      </span>
      <article className="feature-panel min-w-0 p-4 sm:p-6 lg:p-7">
        <FeaturePanelBackground />
        <div className="grid gap-x-4 gap-y-1.5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
          <h3 className="min-w-0 font-heading text-lg font-semibold tracking-tight wrap-anywhere text-foreground sm:text-2xl">
            {entry.company}
          </h3>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground md:pt-1">
            <Calendar aria-hidden="true" className="size-3.5" />
            {period}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-sm font-medium text-foreground">{role}</p>
          <Badge variant="outline" className="font-mono">
            {employmentType}
          </Badge>
        </div>

        <div className="mt-3 flex min-w-0 flex-col gap-3 sm:mt-4 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
            {entry.overview[lang]}
          </p>

          <Dialog>
            <DialogTrigger
              render={
                <Button
                  variant="outline"
                  className={cn(aboutActionStyles.outline, "w-full sm:w-fit")}
                />
              }
              aria-label={`${detailsLabel} · ${entry.company}`}
            >
              <AboutActionLabel text={detailsLabel} />
              <ArrowUpRight aria-hidden="true" />
            </DialogTrigger>
            <ExperienceDetail entry={entry} />
          </Dialog>
        </div>
      </article>
    </li>
  )
}

export { ExperienceSection }
