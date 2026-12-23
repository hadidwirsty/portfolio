import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { detailActionRollProps } from "@/components/ui/detail-action"
import { LetterRoll } from "@/components/ui/letter-roll"
import { bi, type Bi } from "@/lib/cv-data"
import type { Lang } from "@/lib/language-context"
import type { PublicProjectCard } from "@/lib/public-portfolio-data"
import { cn } from "@/lib/utils"

const backLabel = bi("Kembali ke portofolio", "Back to portfolio")

type CaseStudySection = {
  heading: Bi
  items: { title: Bi; description: Bi }[]
}

export function CaseStudyLayout({
  lang,
  name,
  projectRef,
  subtitle,
  overview,
  coverImage,
  highlights,
  actions,
  workflow,
  decisions,
}: {
  lang: Lang
  name: string
  projectRef: PublicProjectCard["ref"]
  subtitle: Bi
  overview: ReactNode
  coverImage?: string
  highlights: PublicProjectCard["highlights"]
  actions: ReactNode
  workflow: CaseStudySection
  decisions: CaseStudySection
}) {
  return (
    <article className="mx-auto w-full max-w-5xl px-1 pt-2 pb-10 sm:px-4 md:pt-4 md:pb-12">
      <Link
        href={`/portfolio#project-${projectRef}`}
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        <LetterRoll
          text={backLabel[lang]}
          {...detailActionRollProps}
          staticUnderline
        />
      </Link>

      <header
        className={cn(
          "mt-3 grid items-start gap-5 md:mt-5 md:gap-7",
          coverImage && "md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]"
        )}
      >
        <div className="space-y-3">
          <h1 className="font-pixel text-4xl leading-none font-bold tracking-tight lg:text-5xl">
            {name}
          </h1>
          <p className="font-heading text-xl leading-snug font-semibold lg:text-2xl">
            {subtitle[lang]}
          </p>
          {overview}
        </div>
        {coverImage && (
          <figure className="overflow-hidden rounded-xl border border-border bg-card">
            <Image
              src={coverImage}
              alt=""
              width={1672}
              height={941}
              sizes="(min-width: 1080px) 480px, (min-width: 768px) 45vw, 95vw"
              className="h-auto w-full"
              preload
            />
            {highlights && highlights.length > 0 && (
              <figcaption className="grid grid-cols-2 gap-x-3 border-t border-border px-3 py-2.5 text-sm leading-snug text-muted-foreground sm:px-4">
                {highlights.map(({ value, label }) => (
                  <p key={label.en}>
                    <strong className="block font-mono text-base text-foreground">
                      {value}
                    </strong>
                    {label[lang]}
                  </p>
                ))}
              </figcaption>
            )}
          </figure>
        )}
      </header>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 md:mt-5">
        {actions}
      </div>

      <div className="mt-5 grid gap-5 border-t border-border pt-5 md:mt-6 md:grid-cols-2 md:gap-7">
        <section aria-labelledby="case-study-workflow">
          <h2
            id="case-study-workflow"
            className="mb-2 font-heading text-xl leading-snug font-bold lg:text-2xl"
          >
            {workflow.heading[lang]}
          </h2>
          <ol className="list-outside list-decimal space-y-2.5 pl-5 marker:font-mono marker:text-sm marker:font-semibold">
            {workflow.items.map(({ title, description }) => (
              <li key={title.en} className="pl-0.5">
                <h3 className="font-semibold">{title[lang]}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description[lang]}
                </p>
              </li>
            ))}
          </ol>
        </section>
        <section
          aria-labelledby="case-study-decisions"
          className="border-t border-border pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-7"
        >
          <h2
            id="case-study-decisions"
            className="mb-2 font-heading text-xl leading-snug font-bold lg:text-2xl"
          >
            {decisions.heading[lang]}
          </h2>
          <ul className="space-y-2.5">
            {decisions.items.map(({ title, description }) => (
              <li key={title.en}>
                <h3 className="font-semibold">{title[lang]}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description[lang]}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  )
}
