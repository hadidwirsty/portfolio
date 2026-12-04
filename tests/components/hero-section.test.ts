import test from "node:test"
import assert from "node:assert"
import { readFileSync } from "node:fs"
import { profile, ui } from "../../lib/cv-data.ts"

test("dashboard Stack link prefetches on navigation intent instead of viewport entry", () => {
  const source = readFileSync("components/vexoo-dashboard.tsx", "utf8")
  const stackLink = source.match(
    /<Link\s+href="\/stack"[\s\S]*?className=/
  )?.[0]

  assert.ok(stackLink)
  assert.match(source, /router\.prefetch\("\/stack"\)/)
  assert.match(stackLink, /prefetch=\{false\}/)
  assert.match(stackLink, /onMouseEnter=\{prefetchStack\}/)
  assert.match(stackLink, /onFocus=\{prefetchStack\}/)
  assert.match(stackLink, /onPointerDown=[\s\S]*?prefetchStack\(\)/)
})

test("hero profile has required presentation fields", () => {
  assert.ok(profile.name)
  assert.ok(profile.photo)
  assert.ok(profile.role.id)
  assert.ok(profile.tagline.id)
  assert.ok(profile.summary.id)
  assert.ok(profile.metrics && profile.metrics.length === 4)
  assert.ok(ui.copyEmail)
  assert.ok(ui.copied)
  assert.strictEqual(ui.openToWork.id, "Terbuka untuk Peluang Kerja")
  assert.strictEqual(ui.openToWork.en, "Open to Work")
})
