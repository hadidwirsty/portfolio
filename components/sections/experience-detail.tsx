"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, FileBadge, MapPin, X } from "lucide-react"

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
  DialogTrigger,
  floatingDialogCloseClassName,
} from "@/components/ui/dialog"
import { LetterRoll } from "@/components/ui/letter-roll"
import { CertificateDetail } from "@/components/stack/certificate-detail"
import { OTHER_CREDENTIALS } from "@/lib/certifications-data"
import { ui } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"
import { getProjectFragment } from "@/lib/skills-portfolio-navigation"
import { cn } from "@/lib/utils"

import type { PublicExperienceEntry } from "@/lib/public-experience-data"

const magentaCertificate = OTHER_CREDENTIALS.find(
  ({ id }) => id === "other-fhci-magenta"
)

export function ExperienceDetail({
  entry,
  branding,
}: {
  entry: PublicExperienceEntry
  branding?: ReactNode
}) {
  const { lang } = useLanguage()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const initiativeListRef = useRef<HTMLUListElement>(null)
  const labels = ui.experienceDialog
  const hasMultipleProjects = entry.relatedProjects.length > 1
  const initiativeListId = useId()
  const [allInitiativesOpen, setAllInitiativesOpen] = useState(false)

  function syncInitiativeState() {
    const list = initiativeListRef.current
    if (list) setAllInitiativesOpen(!list.querySelector("details:not([open])"))
  }

  function toggleAllInitiatives() {
    const list = initiativeListRef.current
    if (!list) return

    const open = Boolean(list.querySelector("details:not([open])"))
    list.querySelectorAll("details").forEach((initiative) => {
      initiative.open = open
    })
    setAllInitiativesOpen(open)
  }

  return (
    <DialogContent
      hideCloseButton
      initialFocus={titleRef}
      finalFocus
      variant="floating"
      className="flex w-[calc(100%-1.5rem)] flex-col p-0 sm:w-[calc(100%-3rem)]"
    >
      <DialogHeader className="relative shrink-0 px-2 pt-2 pr-13 pb-4 sm:px-14 sm:pb-6 sm:text-center">
        {branding}
        <DialogTitle
          ref={titleRef}
          tabIndex={-1}
          className="text-2xl font-bold wrap-anywhere text-white outline-none sm:text-3xl lg:text-4xl"
        >
          {entry.company}
        </DialogTitle>
        <DialogDescription className="flex flex-wrap gap-x-2 gap-y-0.5 text-zinc-300 sm:justify-center">
          <span>
            {entry.role[lang]} · {entry.employmentType[lang]}
          </span>
          <span className="font-mono">{entry.period[lang]}</span>
        </DialogDescription>
        <DialogClose
          className={floatingDialogCloseClassName}
          aria-label={labels.close[lang]}
        >
          <X aria-hidden="true" className="size-5" />
        </DialogClose>
      </DialogHeader>

      <div
        role="region"
        aria-label={lang === "id" ? "Detail pengalaman" : "Experience details"}
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-sm px-2 pb-2 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none focus-visible:ring-inset sm:px-8"
      >
        <p className="flex items-start gap-2 text-sm leading-relaxed text-zinc-300">
          <MapPin aria-hidden="true" className="mt-1 size-3.5 shrink-0" />
          {entry.location[lang]}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-100 sm:text-base">
          {entry.overview[lang]}
        </p>
        {entry.summary && (
          <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
            {entry.summary[lang]}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 sm:mt-6">
          <h3 className="font-heading text-xl font-semibold sm:text-2xl">
            {hasMultipleProjects
              ? labels.initiativesAndContributions[lang]
              : labels.contributions[lang]}
          </h3>
          {hasMultipleProjects && (
            <button
              type="button"
              aria-controls={initiativeListId}
              className={cn(
                detailActionStyles.onOverlay,
                "w-full px-3 sm:w-auto"
              )}
              onClick={toggleAllInitiatives}
            >
              <LetterRoll
                {...detailActionRollProps}
                text={
                  allInitiativesOpen
                    ? labels.collapseAll[lang]
                    : labels.expandAll[lang]
                }
              />
            </button>
          )}
        </div>
        {hasMultipleProjects ? (
          <ul
            ref={initiativeListRef}
            id={initiativeListId}
            className="mt-2 divide-y divide-white/15"
          >
            {entry.relatedProjects.map((project, index) => (
              <li key={project.ref}>
                <details
                  className="group"
                  open={index === 0}
                  onToggle={syncInitiativeState}
                >
                  <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full py-3.5 text-zinc-200 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
                    <h4 className="font-semibold wrap-anywhere">
                      {project.name}
                    </h4>
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 shrink-0 text-zinc-300 group-open:rotate-180 motion-safe:transition-transform"
                    />
                  </summary>
                  <div className="space-y-2 pb-4 text-sm leading-relaxed sm:text-base">
                    <p className="text-zinc-300">{project.context[lang]}</p>
                    <p>{project.contribution[lang]}</p>
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-300">
                        {project.highlights.map(({ value, label }) => (
                          <li key={label.en}>
                            <strong className="text-white">{value}</strong>{" "}
                            {label[lang]}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex justify-start">
                      <ProjectLink project={project} />
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-relaxed sm:text-base">
              {entry.points.map((point) => (
                <li key={point.en}>{point[lang]}</li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {entry.relatedProjects.map((project) => (
                <ProjectLink key={project.ref} project={project} />
              ))}
              {entry.id === "telkom" && magentaCertificate && (
                <Dialog>
                  <DialogTrigger className={detailActionStyles.onOverlay}>
                    <FileBadge aria-hidden="true" />
                    <LetterRoll
                      {...detailActionRollProps}
                      text={
                        lang === "id"
                          ? "Lihat Sertifikat MAGENTA"
                          : "View MAGENTA Certificate"
                      }
                    />
                  </DialogTrigger>
                  <CertificateDetail
                    certificate={magentaCertificate}
                    forceBackdrop
                  />
                </Dialog>
              )}
            </div>
          </>
        )}
      </div>
    </DialogContent>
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
      className={detailActionStyles.onOverlay}
    >
      <LetterRoll {...detailActionRollProps} text={label} />
      <ArrowRight aria-hidden="true" />
    </Link>
  )
}
