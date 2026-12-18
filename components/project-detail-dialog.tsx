"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Building2, Calendar, ExternalLink, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  detailActionRollProps,
  detailActionStyles,
} from "@/components/ui/detail-action"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  floatingDialogCloseClassName,
} from "@/components/ui/dialog"
import { LetterRoll } from "@/components/ui/letter-roll"
import { replaceContextualFragment } from "@/hooks/use-contextual-fragment"
import { useLanguage } from "@/lib/language-context"
import type { PublicProjectCard } from "@/lib/public-portfolio-data"
import {
  getProjectFragment,
  getSkillFragment,
} from "@/lib/skills-portfolio-navigation"

export interface ProjectDetailDialogProps {
  project: PublicProjectCard | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onOpenChangeComplete?: (open: boolean) => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
  onOpenChangeComplete,
  triggerRef,
}: ProjectDetailDialogProps) {
  const { lang } = useLanguage()
  const titleRef = React.useRef<HTMLHeadingElement>(null)

  if (!project) return null
  const hasCaseStudy =
    project.ref === "hiblow-fleet" || project.ref === "netmonk"

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
    >
      <DialogContent
        aria-modal="true"
        hideCloseButton
        initialFocus={titleRef}
        finalFocus={triggerRef}
        variant="floating"
        className="flex w-[calc(100%-1.5rem)] flex-col p-0 sm:w-[calc(100%-3rem)]"
      >
        <DialogDescription className="sr-only">
          {project.shortDescription[lang]}
        </DialogDescription>

        <DialogHeader className="relative shrink-0 px-2 pt-2 pr-13 pb-4 sm:px-14 sm:pb-6 sm:text-center">
          <DialogTitle
            ref={titleRef}
            tabIndex={-1}
            className="text-2xl font-bold wrap-anywhere text-white outline-none sm:text-3xl lg:text-4xl"
          >
            {project.name}
          </DialogTitle>
          <DialogClose
            className={floatingDialogCloseClassName}
            aria-label={lang === "id" ? "Tutup dialog" : "Close dialog"}
          >
            <X aria-hidden="true" className="size-5" />
          </DialogClose>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm leading-snug text-zinc-300 sm:justify-center">
            {project.roleLabel && (
              <span className="font-medium text-white">
                {project.roleLabel[lang]}
              </span>
            )}
            <span className="flex min-w-0 items-baseline gap-1.5">
              <Building2
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 self-start"
              />
              <span className="wrap-break-word">{project.company[lang]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="size-3.5 shrink-0" />
              {project.period[lang]}
            </span>
          </div>
        </DialogHeader>

        <div
          key={project.ref}
          role="region"
          aria-label={lang === "id" ? "Detail proyek" : "Project details"}
          tabIndex={0}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-sm px-2 pb-3 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none focus-visible:ring-inset sm:px-8"
        >
          <div className="mx-auto max-w-[68ch] space-y-6 sm:space-y-7">
            <section className="space-y-1.5">
              <h3 className="text-base font-semibold">
                {lang === "id" ? "Ringkasan proyek" : "Project Overview"}
              </h3>
              <p className="text-base leading-relaxed text-zinc-200">
                {project.description[lang]}
              </p>
              {hasCaseStudy && (
                <Link
                  href={`/portfolio/${project.ref}`}
                  data-skip-page-transition=""
                  className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="min-w-0">
                    <LetterRoll
                      text={
                        lang === "id"
                          ? `Baca studi kasus ${project.name}`
                          : `Read the ${project.name} case study`
                      }
                      {...detailActionRollProps}
                      staticUnderline
                      style={{ width: "100%" }}
                    />
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              )}
            </section>

            <section className="space-y-1.5">
              <h3 className="text-base font-semibold">
                {lang === "id" ? "Kontribusi saya" : "My Contribution"}
              </h3>
              <p className="text-base leading-relaxed text-zinc-200">
                {project.role[lang]}
              </p>
            </section>

            {project.highlights && project.highlights.length > 0 && (
              <section className="space-y-2">
                <h3 className="text-base font-semibold">
                  {lang === "id" ? "Sorotan proyek" : "Project Highlights"}
                </h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-3">
                  {project.highlights.map(({ value, label }) => (
                    <li key={label.en} className="min-w-0 flex-1 basis-28">
                      <span className="block font-mono text-2xl leading-tight font-semibold tracking-tight tabular-nums">
                        {value}
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-zinc-300">
                        {label[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.technicalDetails &&
              project.technicalDetails.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-base font-semibold">
                    {lang === "id" ? "Detail teknis" : "Technical Details"}
                  </h3>
                  <ul className="divide-y divide-white/15 border-y border-white/15">
                    {project.technicalDetails.map(({ title, description }) => (
                      <li key={title.en} className="space-y-1 py-3">
                        <h4 className="text-base leading-snug font-medium">
                          {title[lang]}
                        </h4>
                        <p className="text-base leading-relaxed text-zinc-300">
                          {description[lang]}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            <section className="space-y-2.5">
              <h3 className="text-base font-semibold">
                {lang === "id" ? "Teknologi" : "Technology Stack"}
              </h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.tech.map((technology) => (
                  <Badge
                    key={technology}
                    variant="outline"
                    className="max-w-full rounded-full border-white/20 bg-white/5 px-2.5 py-1 font-mono text-xs font-normal whitespace-normal text-zinc-200"
                  >
                    {project.technologyLinks[technology] ? (
                      <span className="min-w-0">
                        {project.technologyLinks[technology].map(
                          ({ text, techId }) =>
                            techId ? (
                              <Link
                                key={text}
                                href={`/stack${getSkillFragment(techId)}`}
                                scroll={false}
                                data-skip-page-transition=""
                                onNavigate={() =>
                                  replaceContextualFragment(
                                    getProjectFragment(project.ref)
                                  )
                                }
                                aria-label={`${text} — ${lang === "id" ? "Lihat proyek terkait" : "View related projects"}`}
                                className="inline-flex min-h-6 max-w-full min-w-6 cursor-pointer items-center rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [@media(any-pointer:coarse)]:min-h-11 [@media(any-pointer:coarse)]:min-w-11"
                              >
                                <LetterRoll
                                  text={text}
                                  {...detailActionRollProps}
                                  staticUnderline
                                  className="min-w-0"
                                  style={{ width: "100%" }}
                                />
                              </Link>
                            ) : (
                              <React.Fragment key={text}>{text}</React.Fragment>
                            )
                        )}
                      </span>
                    ) : (
                      <LetterRoll
                        text={technology}
                        {...detailActionRollProps}
                        className="min-w-0"
                        style={{ width: "100%" }}
                      />
                    )}
                  </Badge>
                ))}
              </div>
            </section>

            {((project.caseStudyLinks && project.caseStudyLinks.length > 0) ||
              (project.repositoryLinks &&
                project.repositoryLinks.length > 0)) && (
              <section className="space-y-4">
                <h3 className="text-base font-semibold">
                  {lang === "id"
                    ? "Studi Kasus & Repositori"
                    : "Case Studies & Repositories"}
                </h3>

                {project.caseStudyLinks &&
                  project.caseStudyLinks.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-mono text-xs tracking-wide text-zinc-300 uppercase">
                        {lang === "id"
                          ? "Halaman Studi Kasus"
                          : "Case Study Pages"}
                      </h4>
                      <ul className="space-y-2">
                        {project.caseStudyLinks.map(({ label, href }) => (
                          <li key={href}>
                            <a
                              href={href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                              <span className="min-w-0 wrap-break-word">
                                {label[lang]}
                              </span>
                              <ExternalLink
                                aria-hidden="true"
                                className="size-4 shrink-0 text-zinc-300"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {project.repositoryLinks &&
                  project.repositoryLinks.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-mono text-xs tracking-wide text-zinc-300 uppercase">
                        {lang === "id"
                          ? "Repositori GitHub"
                          : "GitHub Repositories"}
                      </h4>
                      <ul className="space-y-2">
                        {project.repositoryLinks.map(
                          ({ label, href, note }) => (
                            <li key={href}>
                              <a
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                              >
                                <span className="min-w-0 wrap-break-word">
                                  <span className="font-medium text-white">
                                    {label[lang]}
                                  </span>
                                  {note && (
                                    <span className="ml-2 inline-block font-mono text-xs text-zinc-300">
                                      ({note[lang]})
                                    </span>
                                  )}
                                </span>
                                <ExternalLink
                                  aria-hidden="true"
                                  className="size-4 shrink-0 text-zinc-300"
                                />
                              </a>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}
              </section>
            )}
          </div>
        </div>

        {project.link && (
          <div className="flex shrink-0 justify-center px-2 pt-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-8">
            <Button
              className={detailActionStyles.primary}
              render={
                <a href={project.link} target="_blank" rel="noreferrer" />
              }
            >
              <LetterRoll
                text={lang === "id" ? "Kunjungi Proyek" : "Visit Project"}
                {...detailActionRollProps}
              />
              <ExternalLink aria-hidden="true" className="size-4" />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
