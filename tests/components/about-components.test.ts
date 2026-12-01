import assert from "node:assert"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"

const readComponent = (relPath: string) =>
  fs.readFileSync(path.resolve(process.cwd(), relPath), "utf-8")

test("AboutIntro renders profile heading, portfolio link, CV download, and AvatarGreeting", () => {
  const source = readComponent("components/sections/about-intro.tsx")

  assert.match(source, /^"use client"/)
  assert.match(source, /<h1[\s\S]*?\{profile\.name\}/)
  assert.match(source, /href="\/portfolio"/)
  assert.match(source, /<a[\s\S]*?href=\{cv\}[\s\S]*?download/)
  assert.match(
    source,
    /<AvatarGreeting[\s\S]*?src="\/images\/pixel-art-avatar-head\.png"[\s\S]*?eager/
  )
})

test("AboutAction exports shared pill styles and LetterRoll action label", () => {
  const source = readComponent("components/sections/about-action.tsx")

  assert.match(source, /export const aboutActionStyles\s*=/)
  assert.match(source, /export function AboutActionLabel/)
  assert.match(source, /<LetterRoll[\s\S]*?hoverTarget="parent"/)
})

test("ExperienceDetail is a client component with accessible floating dialog and keyboard-scrollable region", () => {
  const source = readComponent("components/sections/experience-detail.tsx")

  assert.match(
    source,
    /^"use client"/,
    "ExperienceDetail uses hooks and must declare 'use client'"
  )
  assert.match(source, /variant="floating"/)
  assert.match(source, /initialFocus=\{titleRef\}/)
  assert.match(source, /finalFocus/)
  assert.match(
    source,
    /role="region"[\s\S]*?aria-label=\{lang === "id" \? "Detail pengalaman" : "Experience details"\}[\s\S]*?tabIndex=\{0\}/,
    "scrollable experience body must be keyboard-accessible"
  )
  assert.match(source, /\{entry\.overview\[lang\]\}[\s\S]*?<h3\b/)
  assert.match(
    source,
    /hasMultipleProjects \?[\s\S]*?<details[\s\S]*?:\s*\([\s\S]*?<ul/,
    "must handle both multi-project accordion and single-project bullet list"
  )
})

test("Telkom Indonesia opens the MAGENTA certificate from its experience dialog", () => {
  const source = readComponent("components/sections/experience-detail.tsx")

  assert.match(
    source,
    /OTHER_CREDENTIALS\.find\([\s\S]*?id === "other-fhci-magenta"/
  )
  assert.match(
    source,
    /entry\.id === "telkom" && magentaCertificate && \(\s*<Dialog>\s*<DialogTrigger[\s\S]*?<CertificateDetail\s+certificate=\{magentaCertificate\}\s+forceBackdrop/
  )
})

test("AvatarGreeting uses Base UI Popover with bilingual accessible trigger and reduced-motion classes", () => {
  const source = readComponent("components/ui/avatar-greeting.tsx")

  assert.match(source, /^"use client"/)
  assert.match(source, /import \{ Popover \} from "@base-ui\/react\/popover"/)
  assert.match(source, /<Popover\.Trigger[\s\S]*?openOnHover/)
  assert.match(
    source,
    /aria-label=\{lang === "id" \? "Sapa Hadid" : "Say hi to Hadid"\}/
  )
  assert.match(source, /motion-reduce:transition-none/)
})

test("EducationSection scopes thesis and Netmonk project links to entries with thesis data", () => {
  const source = readComponent("components/sections/education-section.tsx")

  assert.match(
    source,
    /\{entry\.thesis && \([\s\S]*?href=\{entry\.thesis\.url\}[\s\S]*?getProjectFragment\("netmonk"\)/,
    "Netmonk project link must be scoped inside entry.thesis block"
  )
})
