import { test } from "node:test"
import assert from "node:assert"
import fs from "node:fs"
import path from "node:path"

const HERO_PATH = path.resolve(
  process.cwd(),
  "components/portfolio/portfolio-hero.tsx"
)

test("portfolio-hero component file exists and exports PortfolioHero", () => {
  assert.ok(
    fs.existsSync(HERO_PATH),
    "components/portfolio/portfolio-hero.tsx must exist"
  )
  const source = fs.readFileSync(HERO_PATH, "utf-8")

  assert.match(
    source,
    /export (function PortfolioHero|const PortfolioHero)/,
    "portfolio-hero.tsx must export PortfolioHero"
  )
  assert.match(
    source,
    /["']use client["']/,
    "portfolio-hero.tsx must be a client component"
  )
})

test("portfolio-hero integrates KineticHeading and subpages.portfolio metadata", () => {
  assert.ok(fs.existsSync(HERO_PATH))
  const source = fs.readFileSync(HERO_PATH, "utf-8")

  assert.match(
    source,
    /KineticHeading/,
    "portfolio-hero must import and render KineticHeading"
  )
  assert.match(
    source,
    /subpages\.portfolio\.title/,
    "portfolio-hero must reference subpages.portfolio.title"
  )
  assert.match(
    source,
    /subpages\.portfolio\.description/,
    "portfolio-hero must reference subpages.portfolio.description"
  )
  assert.match(
    source,
    /motionKey=["']portfolio["']/,
    "portfolio-hero must set motionKey to portfolio"
  )
})

test("portfolio-hero uses responsive container styling without horizontal overflow", () => {
  assert.ok(fs.existsSync(HERO_PATH))
  const source = fs.readFileSync(HERO_PATH, "utf-8")

  assert.match(
    source,
    /<section[\s\S]*?max-w-/,
    "portfolio-hero must constrain description width"
  )
})

test("portfolio-hero renders a bilingual Portfolio PDF download link with native download attribute", () => {
  assert.ok(fs.existsSync(HERO_PATH))
  const source = fs.readFileSync(HERO_PATH, "utf-8")

  assert.match(
    source,
    /useT\(profile\.portfolioFile\)/,
    "portfolio-hero must resolve bilingual portfolio PDF path from profile.portfolioFile"
  )
  assert.match(
    source,
    /useT\(ui\.downloadPortfolio\)/,
    "portfolio-hero must resolve bilingual download label from ui.downloadPortfolio"
  )
  assert.match(
    source,
    /<a[\s\S]*?href=\{portfolioFile\}[\s\S]*?download/,
    "portfolio-hero must render an anchor element with href={portfolioFile} and native download attribute"
  )
  assert.match(source, /Download/, "portfolio-hero must render a Download icon")
})

test("portfolio-hero sets peek='0' on KineticHeading and high-contrast primary CTA without glassmorphism", () => {
  assert.ok(fs.existsSync(HERO_PATH))
  const source = fs.readFileSync(HERO_PATH, "utf-8")

  assert.match(
    source,
    /<KineticHeading[\s\S]*?peek=["']0["']/,
    "portfolio-hero must pass peek='0' to KineticHeading for balanced heading spacing"
  )
  assert.match(
    source,
    /aboutActionStyles\.primary/,
    "portfolio-hero must reuse aboutActionStyles.primary for WCAG 3:1+ contrast"
  )
  assert.doesNotMatch(
    source,
    /backdrop-blur/,
    "portfolio-hero button must not apply unnecessary backdrop-blur"
  )
  assert.match(
    source,
    /Studi kasus|Case studies/,
    "portfolio-hero must display visible bilingual case study context label"
  )
  assert.match(
    source,
    /md:flex-row/,
    "portfolio-hero must align primary CTA and case study links horizontally on desktop to preserve above-the-fold timeline visibility"
  )
})

test("Portfolio Highlights has its own localized download", () => {
  const source = fs.readFileSync(HERO_PATH, "utf-8")
  assert.match(source, /useT\(profile\.portfolioHighlightsFile\)/)
  assert.match(source, /useT\(ui\.downloadHighlights\)/)
  assert.match(source, /href=\{highlightsFile\}\s+download/)
})
