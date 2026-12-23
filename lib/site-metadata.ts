import type { Metadata } from "next"

import type { Bi } from "./cv-data"

export const siteUrl = "https://hadidwirsty.vercel.app"

export const publicPagePaths = [
  "/",
  "/about",
  "/portfolio",
  "/portfolio/netmonk",
  "/portfolio/hiblow-fleet",
  "/stack",
  "/contact",
] as const

type PublicPagePath = (typeof publicPagePaths)[number]

const portfolioCard = {
  url: "/images/social/portfolio-v2.png",
  alt: "Muhammad Hadid Wiransetyo, Frontend Engineer",
}

const projectCards = {
  "/portfolio/netmonk": {
    url: "/images/social/netmonk-v2.png",
    alt: "Netmonk Analytics case study, illustrated with a telecom dashboard",
  },
  "/portfolio/hiblow-fleet": {
    url: "/images/social/hiblow-fleet-v2.png",
    alt: "HiBlow Fleet case study, illustrated with a truck and fleet dashboard",
  },
}

export function createPageMetadata(
  path: PublicPagePath,
  title: Bi | string,
  description: Bi
) {
  const isCaseStudy =
    path === "/portfolio/netmonk" || path === "/portfolio/hiblow-fleet"
  const image = isCaseStudy ? projectCards[path] : portfolioCard

  return {
    title: typeof title === "string" ? title : title.id,
    description: description.id,
    alternates: { canonical: path },
    openGraph: {
      siteName: "Hadidwirsty",
      title: typeof title === "string" ? title : title.en,
      description: description.en,
      type: isCaseStudy ? "article" : "website",
      url: path,
      images: [{ ...image, width: 1200, height: 630 }],
    },
  } satisfies Metadata
}
