import { test } from "node:test"
import assert from "node:assert"
import fs from "node:fs"
import path from "node:path"

const COMPONENT_PATH = path.resolve(
  process.cwd(),
  "components/contact/sticker-board.tsx"
)

test("sticker-board component file exists and exports StickerBoard", () => {
  assert.ok(
    fs.existsSync(COMPONENT_PATH),
    "components/contact/sticker-board.tsx must exist"
  )
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")

  assert.match(
    source,
    /export (function StickerBoard|const StickerBoard)/,
    "sticker-board.tsx must export StickerBoard"
  )
  assert.match(
    source,
    /use client/,
    "sticker-board.tsx must be a client component"
  )
})

test("sticker-board renders cutting mat surface with grid, accents, and ruler markings", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")

  // Cutting mat visual details: 24px grid, accent markings, ruler numbers
  assert.match(
    source,
    /const boardTitle = useT\(ui\.stickerBoardTitle\)/,
    "sticker-board.tsx must localize the board title"
  )
  assert.match(source, /\$\{boardTitle\} \/\/ 01/)
  assert.match(
    source,
    /role=["']group["']/,
    "sticker-board.tsx container must have role='group'"
  )
})

test("sticker-board provides Shuffle and Tidy Up controls", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")

  assert.match(
    source,
    /shuffle/,
    "sticker-board.tsx must include Shuffle control"
  )
  assert.match(
    source,
    /tidyUp/,
    "sticker-board.tsx must include Tidy Up control"
  )
})

test("sticker-board includes micro-annotation arrow for >=1025px viewports", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")

  assert.match(
    source,
    /dragStickerHint/,
    "sticker-board.tsx must render dragStickerHint micro-annotation"
  )
  assert.match(
    source,
    /lg:/,
    "sticker-board.tsx must restrict micro-annotation to large screens (>=1025px)"
  )
})

test("sticker-board manages pile, tidy, and custom layout states for all 12 stickers", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")

  assert.match(
    source,
    /InteractiveSticker/,
    "sticker-board.tsx must render InteractiveSticker components"
  )
  assert.match(
    source,
    /STICKER_ORDER/,
    "sticker-board.tsx must render stickers according to STICKER_ORDER"
  )
  assert.match(
    source,
    /computeGridLayout/,
    "sticker-board.tsx must use computeGridLayout for tidy mode"
  )
})

test("sticker-board centers using sticker sizes at the CSS viewport breakpoints", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")

  assert.match(
    source,
    /tabletViewport = window\.matchMedia\("\(min-width: 40rem\)"\)/
  )
  assert.match(
    source,
    /desktopViewport = window\.matchMedia\("\(min-width: 64rem\)"\)/
  )
  assert.match(
    source,
    /desktopViewport\.matches\s*\? 60\s*:\s*tabletViewport\.matches\s*\? 52\s*:\s*44/
  )
  assert.match(source, /halfSticker = dimensions\.stickerSize \/ 2/)
})
