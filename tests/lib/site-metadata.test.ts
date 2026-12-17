import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

import { bi } from "../../lib/cv-data.ts"
import { createPageMetadata } from "../../lib/site-metadata.ts"

const ROOT_DIR = path.resolve(import.meta.dirname, "../..")

function readPngDimensions(filePath: string): {
  width: number
  height: number
} {
  const buffer = fs.readFileSync(filePath)
  const pngSignature = "89504e470d0a1a0a"
  assert.equal(
    buffer.subarray(0, 8).toString("hex"),
    pngSignature,
    `${path.basename(filePath)} must be a valid PNG file`
  )
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  }
}

test("createPageMetadata includes openGraph.siteName for social embed headers", () => {
  const metadata = createPageMetadata(
    "/",
    bi("Judul ID", "Hadidwirsty"),
    bi("Deskripsi ID", "Short EN description")
  )

  assert.equal(metadata.openGraph?.siteName, "Hadidwirsty")
  assert.equal(metadata.openGraph?.url, "/")
  assert.equal(metadata.alternates?.canonical, "/")
  const images = Array.isArray(metadata.openGraph?.images)
    ? metadata.openGraph.images
    : []
  const firstImage = images[0]
  assert.ok(
    firstImage && typeof firstImage === "object" && "url" in firstImage,
    "home metadata must include an OpenGraph image object"
  )
  assert.equal(firstImage.url, "/images/social/portfolio-v2.png")
})

test("case study metadata sets article type, siteName, and SERP-optimal HiBlow Fleet title", () => {
  const netmonkMeta = createPageMetadata(
    "/portfolio/netmonk",
    "Netmonk Analytics — Hadidwirsty",
    bi("Deskripsi ID", "Short EN description")
  )
  assert.equal(netmonkMeta.openGraph?.siteName, "Hadidwirsty")
  const netmonkOg = netmonkMeta.openGraph
  assert.ok(netmonkOg && "type" in netmonkOg, "openGraph must include type")
  assert.equal(netmonkOg.type, "article")
  const netmonkImages = Array.isArray(netmonkOg.images) ? netmonkOg.images : []
  const netmonkFirstImage = netmonkImages[0]
  assert.ok(
    netmonkFirstImage &&
      typeof netmonkFirstImage === "object" &&
      "url" in netmonkFirstImage
  )
  assert.equal(netmonkFirstImage.url, "/images/social/netmonk-v2.png")

  const hiblowMeta = createPageMetadata(
    "/portfolio/hiblow-fleet",
    "HiBlow Fleet: Fleet & Finance Case Study — Hadidwirsty",
    bi("Deskripsi ID", "Short EN description")
  )
  const hiblowImages = Array.isArray(hiblowMeta.openGraph?.images)
    ? hiblowMeta.openGraph.images
    : []
  const hiblowFirstImage = hiblowImages[0]
  assert.ok(
    hiblowFirstImage &&
      typeof hiblowFirstImage === "object" &&
      "url" in hiblowFirstImage
  )
  assert.equal(hiblowFirstImage.url, "/images/social/hiblow-fleet-v2.png")

  const hiblowSource = fs.readFileSync(
    path.join(ROOT_DIR, "app/portfolio/hiblow-fleet/page.tsx"),
    "utf-8"
  )
  const titleMatch = hiblowSource.match(
    /createPageMetadata\(\s*"\/portfolio\/hiblow-fleet",\s*bi\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)/
  )

  assert.ok(
    titleMatch,
    "app/portfolio/hiblow-fleet/page.tsx must define bilingual title via bi() within 50-60 chars"
  )
  const [, idTitle, enTitle] = titleMatch
  assert.ok(
    idTitle.length >= 50 && idTitle.length <= 60,
    `HiBlow Fleet ID <title> must be 50-60 chars for SERP, got ${idTitle.length}: "${idTitle}"`
  )
  assert.ok(
    enTitle.length <= 60,
    `HiBlow Fleet EN og:title must be <= 60 chars, got ${enTitle.length}: "${enTitle}"`
  )
})

test("home page OpenGraph description stays within 125 characters to avoid mobile truncation", () => {
  const homePageSource = fs.readFileSync(
    path.join(ROOT_DIR, "app/page.tsx"),
    "utf-8"
  )
  const match = homePageSource.match(
    /createPageMetadata\([\s\S]*?bi\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)\s*\)/
  )

  assert.ok(match, "app/page.tsx must define bilingual description via bi()")
  const [, idDescription, enDescription] = match

  assert.ok(
    idDescription.length <= 160,
    `ID meta description should stay <= 160 chars, got ${idDescription.length}`
  )
  assert.ok(
    enDescription.length <= 125,
    `EN og:description must be <= 125 chars to avoid truncation, got ${enDescription.length}: "${enDescription}"`
  )
})

test("social card images exist at 1200x630 PNG for home and case studies", () => {
  const cardPaths = [
    "public/images/social/portfolio-v2.png",
    "public/images/social/netmonk-v2.png",
    "public/images/social/hiblow-fleet-v2.png",
  ]

  for (const relPath of cardPaths) {
    const imagePath = path.join(ROOT_DIR, relPath)
    assert.ok(fs.existsSync(imagePath), `${relPath} must exist`)

    const { width, height } = readPngDimensions(imagePath)
    assert.equal(width, 1200, `${relPath} width must be 1200px`)
    assert.equal(height, 630, `${relPath} height must be 630px`)
  }
})
