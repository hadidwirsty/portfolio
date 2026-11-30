"use client"

import { useRef } from "react"
import Link from "next/link"
import { ArrowUpRight, Briefcase, Calendar, MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { SectionHeading } from "@/components/section-heading"
import { nav, ui } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"
import { getProjectFragment } from "@/lib/skills-portfolio-navigation"

import type { PublicExperienceEntry } from "@/lib/public-experience-data"

function ExperienceSection({
  entries,
}: {
  entries: readonly PublicExperienceEntry[]
}) {
  return (
    <section
      id="experience"
      className="mx-auto max-w-5xl scroll-mt-20 px-2 sm:px-6"
    >
      <SectionHeading index="01" title={nav.experience} />

      <ol className="relative space-y-5 pl-7 before:absolute before:top-5 before:bottom-5 before:left-2.5 before:w-px before:bg-border sm:pl-10 sm:before:left-4">
        {entries.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </ol>
    </section>
  )
}

function ExperienceItem({ entry }: { entry: PublicExperienceEntry }) {
  const { lang } = useLanguage()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const detailsLabel = ui.experienceDialog.viewDetails[lang]
  const period = entry.period[lang]
  const role = entry.role[lang]
  const employmentType = entry.employmentType[lang]
  const hasMultipleProjects = entry.relatedProjects.length > 1

  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute top-5 -left-7 grid size-5.25 place-items-center rounded-full border border-border bg-background text-primary sm:-left-9.5 sm:size-6"
      >
        <Briefcase className="size-3" />
      </span>
      <article className="rounded-2xl border border-border/50 bg-card/60 p-5 shadow-2xs sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {entry.company}
          </h3>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Calendar aria-hidden="true" className="size-3.5" />
            {period}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-sm font-medium text-foreground">{role}</p>
          <Badge variant="secondary">{employmentType}</Badge>
        </div>

        <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          {entry.overview[lang]}
        </p>

        <Dialog>
          <DialogTrigger
            render={<Button variant="outline" className="mt-4 min-h-11 px-3" />}
            aria-label={`${detailsLabel} · ${entry.company}`}
          >
            {detailsLabel}
            <ArrowUpRight aria-hidden="true" />
          </DialogTrigger>
          <DialogContent
            className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl"
            initialFocus={titleRef}
            hideCloseButton
          >
            <DialogHeader className="relative shrink-0 border-b border-border/50 px-5 py-5 pr-20 sm:px-7 sm:pr-24">
              <DialogTitle ref={titleRef} tabIndex={-1}>
                {entry.company}
              </DialogTitle>
              <DialogDescription>
                {role} · {employmentType} · {period}
              </DialogDescription>
              <DialogClose
                render={
                  <Button
                    variant="outline"
                    className="absolute top-4 right-4 min-h-11"
                  />
                }
              >
                {ui.experienceDialog.close[lang]}
              </DialogClose>
            </DialogHeader>

            <div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                {entry.location[lang]}
              </p>
              {entry.summary && (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {entry.summary[lang]}
                </p>
              )}

              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                {hasMultipleProjects
                  ? ui.experienceDialog.initiativesAndContributions[lang]
                  : ui.experienceDialog.contributions[lang]}
              </h3>
              {hasMultipleProjects ? (
                <ol className="mt-3 divide-y divide-border/50">
                  {entry.relatedProjects.map((project) => (
                    <li key={project.ref} className="py-4 first:pt-0 last:pb-0">
                      <h4 className="font-semibold text-foreground">
                        {project.name}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {project.context[lang]}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground">
                        {project.contribution[lang]}
                      </p>
                      {project.highlights && project.highlights.length > 0 && (
                        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          {project.highlights.map(({ value, label }) => (
                            <li key={label.en}>
                              <strong className="text-foreground">
                                {value}
                              </strong>{" "}
                              {label[lang]}
                            </li>
                          ))}
                        </ul>
                      )}
                      <ProjectLink project={project} />
                    </li>
                  ))}
                </ol>
              ) : (
                <>
                  <ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-relaxed text-foreground">
                    {entry.points.map((point) => (
                      <li key={point.en}>{point[lang]}</li>
                    ))}
                  </ul>
                  {entry.relatedProjects.map((project) => (
                    <ProjectLink key={project.ref} project={project} />
                  ))}
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </article>
    </li>
  )
}

function ProjectLink({
  project,
}: {
  project: PublicExperienceEntry["relatedProjects"][number]
}) {
  const { lang } = useLanguage()
  const label = ui.experienceDialog.viewInPortfolio[lang]

  return (
    <Link
      href={`/portfolio${getProjectFragment(project.ref)}`}
      scroll={false}
      aria-label={`${label} · ${project.name}`}
      className="mt-3 inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {label}
      <ArrowUpRight aria-hidden="true" className="size-3.5" />
    </Link>
  )
}

export { ExperienceSection }
