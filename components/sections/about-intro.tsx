"use client"

import Link from "next/link"
import { ArrowRight, Download } from "lucide-react"

import { AvatarGreeting } from "@/components/ui/avatar-greeting"
import {
  AboutActionLabel,
  aboutActionStyles,
} from "@/components/sections/about-action"
import { profile, subpages, ui } from "@/lib/cv-data"
import { useT } from "@/lib/language-context"

export function AboutIntro() {
  const role = useT(profile.role)
  const description = useT(subpages.about.description)
  const availability = useT(profile.availability)
  const portfolioLabel = useT(ui.viewPortfolio)
  const downloadLabel = useT(ui.downloadCv)
  const cv = useT(profile.cvFile)

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 sm:gap-x-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-x-8">
      <div className="min-w-0 lg:col-span-2">
        <h1 className="font-pixel text-3xl leading-tight font-bold tracking-wide text-balance text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-2 font-heading text-lg font-medium text-foreground sm:text-xl">
          {role}
        </p>
      </div>
      <div className="col-span-2 min-w-0 lg:col-span-1">
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-pretty text-muted-foreground sm:mt-4 sm:text-base lg:text-lg">
          {description}
        </p>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base lg:text-lg">
          {availability}
        </p>
        <div className="mt-5 grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
          <Link href="/portfolio" className={aboutActionStyles.primary}>
            <AboutActionLabel text={portfolioLabel} />
            <ArrowRight aria-hidden="true" />
          </Link>
          <a href={cv} download className={aboutActionStyles.outline}>
            <Download aria-hidden="true" />
            <AboutActionLabel text={downloadLabel} />
          </a>
        </div>
      </div>
      <AvatarGreeting
        src="/images/pixel-art-avatar-head.png"
        eager
        popupClassName="sm:px-3 sm:py-1 sm:text-sm/5 lg:px-4 lg:text-base/6"
        className="col-start-2 row-start-1 size-16 place-self-center rounded-full min-[400px]:size-20 sm:size-28 md:size-32 lg:row-start-2 lg:size-44 xl:size-48 2xl:size-52"
      />
    </div>
  )
}
