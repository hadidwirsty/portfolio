"use client"

import Image from "next/image"

import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { SectionHeading } from "@/components/section-heading"
import { ExperienceDetail } from "@/components/sections/experience-detail"
import { nav, ui } from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

import type { PublicExperienceEntry } from "@/lib/public-experience-data"

const experienceLabels: Record<string, string> = {
  telkom: "Telkom Indonesia × Netmonk",
  sigma: "Telkomsigma",
}

const experienceStickers: Record<
  string,
  readonly {
    name: string
    width: number
    height: number
    className: string
  }[]
> = {
  telkom: [
    {
      name: "telkom-indonesia",
      width: 288,
      height: 288,
      className: "h-full w-[42%] max-w-20",
    },
    {
      name: "netmonk",
      width: 432,
      height: 144,
      className: "h-auto w-1/2 max-w-28",
    },
  ],
  tumbuhin: [
    {
      name: "tumbuhin-digital",
      width: 288,
      height: 288,
      className: "h-full w-auto",
    },
  ],
  sigma: [
    {
      name: "telkomsigma",
      width: 576,
      height: 192,
      className: "h-auto w-full max-w-44",
    },
  ],
}

function ExperienceSection({
  entries,
}: {
  entries: readonly PublicExperienceEntry[]
}) {
  return (
    <section id="experience" className="scroll-mt-20">
      <SectionHeading
        title={nav.experience}
        className="mb-4 sm:mb-6 lg:mb-8"
        showDivider={false}
      />

      <ol className="grid gap-2 sm:grid-cols-3 sm:gap-4">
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
  const name = experienceLabels[entry.id] ?? entry.company

  return (
    <li className="min-w-0">
      <Dialog>
        <DialogTrigger className="group grid h-full min-h-24 w-full cursor-pointer grid-cols-[clamp(5.5rem,24vw,8rem)_minmax(0,1fr)] items-center gap-x-3 rounded-xl px-2 py-3 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:flex sm:flex-col sm:justify-start sm:px-3 sm:pb-4 sm:text-center">
          <span className="sr-only">{detailsLabel} </span>
          <ExperienceStickers
            id={entry.id}
            className="h-14 w-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 sm:h-20 sm:max-w-56"
          />
          <span className="flex min-w-0 flex-col gap-1 sm:mt-3 sm:items-center">
            <span className="font-heading text-base leading-tight font-semibold text-foreground sm:text-lg">
              {name}
            </span>
            <span className="text-sm text-foreground">
              {entry.role[lang]} · {entry.employmentType[lang]}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {entry.period[lang]}
            </span>
          </span>
        </DialogTrigger>
        <ExperienceDetail
          entry={entry}
          branding={
            <ExperienceStickers
              id={entry.id}
              className="mb-1 h-9 w-28 sm:mx-auto sm:h-11 sm:w-36"
            />
          }
        />
      </Dialog>
    </li>
  )
}

function ExperienceStickers({
  id,
  className,
}: {
  id: string
  className: string
}) {
  const stickers = experienceStickers[id]
  if (!stickers) return null

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex min-w-0 items-center justify-center gap-1 sm:gap-2",
        className
      )}
    >
      {stickers.map(
        ({ name, width, height, className: stickerClassName }, index) => (
          <span key={name} className="contents">
            {index > 0 && (
              <span className="shrink-0 text-xs text-muted-foreground sm:text-sm">
                ×
              </span>
            )}
            <Image
              src={`/images/experience/${name}-sticker.webp`}
              alt=""
              width={width}
              height={height}
              unoptimized
              className={cn(
                "max-h-full min-w-0 object-contain select-none [image-rendering:pixelated]",
                stickerClassName
              )}
            />
          </span>
        )
      )}
    </span>
  )
}

export { ExperienceSection }
