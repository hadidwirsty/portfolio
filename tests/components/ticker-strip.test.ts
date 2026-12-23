import { test } from "node:test"
import assert from "node:assert"
import fs from "node:fs"
import path from "node:path"

const GLOBAL_TICKER_PATH = path.resolve(
  process.cwd(),
  "components/ticker-strip.tsx"
)
const CONTACT_TICKER_PATH = path.resolve(
  process.cwd(),
  "components/contact/ticker-strip.tsx"
)

test("components/ticker-strip.tsx exists as a reusable global component and exports TickerStrip", () => {
  assert.ok(
    fs.existsSync(GLOBAL_TICKER_PATH),
    "components/ticker-strip.tsx must exist"
  )
  assert.ok(
    fs.existsSync(CONTACT_TICKER_PATH),
    "components/contact/ticker-strip.tsx must exist for backward compatibility"
  )

  const globalSource = fs.readFileSync(GLOBAL_TICKER_PATH, "utf-8")
  const contactSource = fs.readFileSync(CONTACT_TICKER_PATH, "utf-8")

  assert.match(
    globalSource,
    /export (function TickerStrip|const TickerStrip)/,
    "global ticker-strip must export TickerStrip"
  )
  assert.match(
    contactSource,
    /export (function TickerStrip|const TickerStrip)/,
    "contact ticker-strip must export TickerStrip"
  )
})

test("ticker-strip supports accessibility roles and reduced motion", () => {
  const source = fs.readFileSync(GLOBAL_TICKER_PATH, "utf-8")

  assert.match(
    source,
    /role=["']presentation["']/,
    "must have role='presentation' on marquee container"
  )
  assert.match(
    source,
    /aria-hidden=["']true["']/,
    "must hide duplicate marquee loop from screen readers"
  )
  assert.match(
    source,
    /motion-reduce:not-sr-only/,
    "must show a readable static line with reduced motion"
  )
})

test("the shared shell renders a single ticker after content and before the footer across the six routes", () => {
  const shell = fs.readFileSync("components/vexoo-subpage-shell.tsx", "utf-8")
  assert.match(shell, /\{children\}[\s\S]*?<TickerStrip \/>[\s\S]*?\{footer\}/)
  assert.equal(shell.match(/<TickerStrip\b/g)?.length, 1)
  for (const route of [
    "about",
    "portfolio",
    "contact",
    "stack",
    "portfolio/hiblow-fleet",
    "portfolio/netmonk",
  ]) {
    const page = fs.readFileSync(`app/${route}/page.tsx`, "utf-8")
    assert.match(page, /<VexooSubpageShell\b/)
    assert.doesNotMatch(page, /<TickerStrip\b/)
  }
})
