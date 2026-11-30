"use client"

import * as React from "react"

import { CertificateSticker } from "@/components/stack/certificate-sticker"
import { FeaturePanelBackground } from "@/components/ui/feature-panel-background"
import { GradientMotionBackground } from "@/components/ui/gradient-motion-background"
import { LetterRoll } from "@/components/ui/letter-roll"
import { getFeaturedCertificatesByIssuer } from "@/lib/certifications-data"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

import type { CertificationIssuer } from "@/lib/certifications-data"

export interface CertificationFolderProps {
  issuer: CertificationIssuer
  isOpen: boolean
  onToggle: () => void
  className?: string
}

export function CertificationFolder({
  issuer,
  isOpen,
  onToggle,
  className,
}: CertificationFolderProps) {
  const { lang } = useLanguage()
  const contentId = React.useId()
  const toggleButtonRef = React.useRef<HTMLButtonElement>(null)
  const sleeveRef = React.useRef<HTMLDivElement>(null)
  const focusFirstCertificate = React.useRef(false)
  const featuredCerts = getFeaturedCertificatesByIssuer(issuer.id)

  const actionLabel =
    lang === "id"
      ? `${isOpen ? "Tutup folder" : "Buka folder"} ${issuer.name}`
      : `${isOpen ? "Close" : "Open"} ${issuer.name} folder`

  React.useEffect(() => {
    if (!isOpen || !focusFirstCertificate.current) return

    focusFirstCertificate.current = false
    sleeveRef.current
      ?.querySelector<HTMLButtonElement>("button:enabled")
      ?.focus()
  }, [isOpen])

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    focusFirstCertificate.current = !isOpen && event.detail === 0
    if (isOpen) event.currentTarget.focus()
    onToggle()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.defaultPrevented) return

    if (event.key === "Enter" && event.repeat) {
      event.preventDefault()
      return
    }

    if (event.key !== "Escape" || !isOpen) return

    event.preventDefault()
    event.stopPropagation()
    if (event.repeat) return

    onToggle()
    toggleButtonRef.current?.focus()
  }

  return (
    <article
      onKeyDown={handleKeyDown}
      data-open={isOpen}
      className={cn(
        "certificate-folder group @container relative isolate",
        className
      )}
    >
      <div className="certificate-pocket">
        <h3 className="certificate-cover relative z-10">
          <button
            ref={toggleButtonRef}
            type="button"
            aria-label={actionLabel}
            aria-describedby={contentId + "-description"}
            aria-expanded={isOpen}
            aria-controls={contentId}
            onClick={handleToggle}
            className="relative isolate flex min-h-32 w-full cursor-pointer flex-col justify-end gap-1 rounded-b-3xl p-5 pt-9 text-left text-foreground outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring sm:min-h-36 sm:p-6 sm:pt-10"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              className="certificate-folder-front pointer-events-none absolute inset-0 -z-10 size-full rounded-b-[inherit]"
              viewBox="0 0 360 180"
              preserveAspectRatio="none"
            >
              <defs>
                <clipPath
                  id={contentId + "-front-clip"}
                  clipPathUnits="objectBoundingBox"
                >
                  <path d="M 0 0.15556 L 0.36111 0.15556 C 0.41667 0.15556 0.44444 0.05556 0.5 0.05556 L 0.93333 0.05556 C 0.97222 0.05556 1 0.11111 1 0.18889 L 1 1 L 0 1 Z" />
                </clipPath>
              </defs>
              <path
                d="M 0 28 L 130 28 C 150 28 160 10 180 10 L 336 10 C 350 10 360 20 360 34 L 360 180 L 0 180 Z"
                className="folder-bento-fill transition-colors duration-300"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-b-[inherit]"
              style={{ clipPath: `url(#${contentId}-front-clip)` }}
              aria-hidden="true"
            >
              <GradientMotionBackground
                seed={77}
                className="bg-transparent duration-500 group-hover:opacity-25 motion-reduce:transition-none dark:bg-transparent"
              />
            </div>
            <LetterRoll
              text={issuer.name}
              hoverTarget="parent"
              className="font-heading text-2xl leading-tight font-bold tracking-tight sm:text-3xl"
              style={{ width: "100%" }}
            />
            <span
              id={contentId + "-description"}
              className="text-xs font-medium tracking-wide text-[#52525b] sm:text-sm dark:text-[#b0b0ba]"
            >
              {issuer.localizedDescription[lang]}
            </span>
          </button>
        </h3>
        <div
          ref={sleeveRef}
          id={contentId}
          className="certificate-sleeve"
          inert={!isOpen}
          aria-hidden={!isOpen}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            className="certificate-folder-back pointer-events-none absolute inset-x-0 bottom-0 w-full"
            viewBox="0 0 360 120"
            preserveAspectRatio="none"
          >
            <defs>
              <clipPath
                id={contentId + "-back-clip"}
                clipPathUnits="objectBoundingBox"
              >
                <path d="M 0 0.26667 C 0 0.11667 0.03889 0 0.08889 0 L 0.38889 0 C 0.43889 0 0.46667 0.15 0.51667 0.15 L 0.91111 0.15 C 0.96111 0.15 1 0.26667 1 0.41667 L 1 1 L 0 1 Z" />
              </clipPath>
            </defs>
            <path
              d="M 0 32 C 0 14 14 0 32 0 L 140 0 C 158 0 168 18 186 18 L 328 18 C 346 18 360 32 360 50 L 360 120 L 0 120 Z"
              className="folder-bento-fill transition-colors duration-300"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div
            className="certificate-folder-back-ambient pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden"
            style={{ clipPath: `url(#${contentId}-back-clip)` }}
            aria-hidden="true"
          >
            <FeaturePanelBackground className="z-0 group-hover:opacity-25 motion-reduce:transition-none" />
          </div>
          <ul className="certificate-sheets">
            {featuredCerts.map((cert) => (
              <li key={cert.id}>
                <CertificateSticker certificate={cert} disabled={!isOpen} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
