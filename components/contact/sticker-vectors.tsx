import Image from "next/image"

import {
  ALL_STICKERS,
  getStickerMetadata,
  DIE_CUT_FILTER_STYLE,
  NATURAL_STICKER_FILTER_STYLE,
  type StickerMetadata,
  type StickerType,
} from "@/lib/sticker-metadata"

export {
  ALL_STICKERS,
  getStickerMetadata,
  DIE_CUT_FILTER_STYLE,
  NATURAL_STICKER_FILTER_STYLE,
  type StickerMetadata,
  type StickerType,
}

interface StickerVectorProps {
  id: string
  className?: string
}

const DEFAULT_STICKER_CLASS =
  "size-11 sm:size-13 lg:size-15 object-contain pointer-events-none select-none [image-rendering:pixelated]"

const STICKER_SIZES = "(max-width: 640px) 44px, (max-width: 1024px) 52px, 60px"

const STICKER_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  email: {
    src: "/images/pixel-art-sticker/email-icon-sticker.png",
    alt: "Email sticker",
  },
  github: {
    src: "/images/pixel-art-sticker/github-icon-sticker.png",
    alt: "GitHub sticker",
  },
  linkedin: {
    src: "/images/pixel-art-sticker/linkedin-icon-sticker.png",
    alt: "LinkedIn sticker",
  },
  instagram: {
    src: "/images/pixel-art-sticker/instagram-icon-sticker.png",
    alt: "Instagram sticker",
  },
  threads: {
    src: "/images/pixel-art-sticker/threads-icon-sticker.png",
    alt: "Threads sticker",
  },
  website: {
    src: "/images/pixel-art-sticker/www-icon-sticker.png",
    alt: "Website sticker",
  },
  cv: {
    src: "/images/pixel-art-sticker/cv-resume-icon-sticker.png",
    alt: "Resume CV sticker",
  },
  avatar: {
    src: "/images/pixel-art-sticker/avatar-icon-sticker.png",
    alt: "Hadidwirsty Pixel Head Avatar sticker",
  },
  "open-to-work": {
    src: "/images/pixel-art-sticker/open-to-work-icon-sticker.png",
    alt: "Open to Work sticker",
  },
  strava: {
    src: "/images/pixel-art-sticker/strava-icon-sticker.png",
    alt: "Strava sticker",
  },
  youtube: {
    src: "/images/pixel-art-sticker/youtube-icon-sticker.png",
    alt: "Youtube sticker",
  },
  react: {
    src: "/images/pixel-art-sticker/react-icon-sticker.png",
    alt: "React sticker",
  },
  nextjs: {
    src: "/images/pixel-art-sticker/nextjs-icon-sticker.png",
    alt: "Next.js sticker",
  },
  typescript: {
    src: "/images/pixel-art-sticker/typescript-icon-sticker.png",
    alt: "Typescript sticker",
  },
  "tailwind-css": {
    src: "/images/pixel-art-sticker/tailwind-css-icon-sticker.png",
    alt: "Tailwind CSS sticker",
  },
}

export function StickerVector({ id, className }: StickerVectorProps) {
  const asset = STICKER_IMAGE_MAP[id]
  if (!asset) return null

  const imageClass = className
    ? `pointer-events-none select-none [image-rendering:pixelated] ${className}`
    : DEFAULT_STICKER_CLASS

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={80}
      height={80}
      sizes={STICKER_SIZES}
      draggable={false}
      className={imageClass}
    />
  )
}
