import test from "node:test"
import assert from "node:assert"
import fs from "node:fs"
import path from "node:path"
import { projects } from "../../lib/cv-professional-data.ts"
import { getProjectCategory } from "../../lib/projects-filter.ts"
import { publicSelectedWorks } from "../../lib/public-portfolio-data.ts"

const COMPONENT_PATH = path.resolve(
  process.cwd(),
  "components/project-detail-dialog.tsx"
)

const CARD_FOLDER_PATH = path.resolve(
  process.cwd(),
  "components/portfolio/portfolio-card-folder.tsx"
)

test("first project has all required data for detail dialog", () => {
  const project = projects[0]
  assert.ok(project.name)
  assert.ok(project.role.id)
  assert.ok(project.role.en)
  assert.ok(project.description.id)
  assert.ok(project.description.en)
  assert.ok(Array.isArray(project.tech))
  assert.ok(project.tech.length > 0)
})

test("all 13 projects have complete company, period, and category data", () => {
  assert.strictEqual(projects.length, 13, "must have exactly 13 projects")
  for (const project of projects) {
    assert.ok(project.id, "project must have id")
    assert.ok(project.name, `project ${project.id} must have name`)
    assert.ok(project.company.id, `project ${project.id} must have company.id`)
    assert.ok(project.company.en, `project ${project.id} must have company.en`)
    assert.ok(project.period.id, `project ${project.id} must have period.id`)
    assert.ok(project.period.en, `project ${project.id} must have period.en`)
    const category = getProjectCategory(project.id)
    assert.ok(
      category === "enterprise" ||
        category === "fullstack" ||
        category === "all",
      `project ${project.id} category must be enterprise or fullstack`
    )
    assert.ok(project.technicalDetails?.length)
    const headings = new Set<string>()
    for (const { title, description } of project.technicalDetails) {
      assert.ok(title.id.trim() && title.en.trim())
      assert.ok(description.id.trim() && description.en.trim())
      assert.ok(!headings.has(title.en))
      headings.add(title.en)
    }
    for (const { value, label } of project.highlights ?? []) {
      assert.ok(value.trim() && label.id.trim() && label.en.trim())
    }
  }
})

test("project-detail-dialog file exists and exports ProjectDetailDialog component", () => {
  assert.ok(
    fs.existsSync(COMPONENT_PATH),
    "components/project-detail-dialog.tsx must exist"
  )
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")
  assert.match(
    source,
    /export (function ProjectDetailDialog|const ProjectDetailDialog)/,
    "must export ProjectDetailDialog"
  )
})

test("project detail uses the shared floating dialog with a readable content width", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")
  assert.match(
    source,
    /<DialogContent\s+aria-modal="true"\s+hideCloseButton\s+initialFocus=\{titleRef\}\s+finalFocus=\{triggerRef\}\s+variant="floating"/
  )
  assert.match(source, /max-w-\[68ch\]/)
})

test("only published case studies link from the dialog and bypass an active page transition", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")
  assert.match(
    source,
    /const hasCaseStudy\s*=\s*project\.ref === "hiblow-fleet" \|\| project\.ref === "netmonk"/
  )
  const link = source.match(
    /\{hasCaseStudy && \(\s*<Link\s+href=\{\x60\/portfolio\/\$\{project\.ref\}\x60\}[^>]*>/
  )?.[0]
  assert.ok(link)
  assert.match(link, /\bdata-skip-page-transition=""/)
})

test("project detail leads with the title, followed by role, affiliation, and period", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")
  const header = source.match(/<DialogHeader[\s\S]+?<\/DialogHeader>/)?.[0]
  assert.ok(header)
  assert.match(
    header,
    /<DialogTitle[^>]*wrap-anywhere[^>]*>\s*\{project\.name\}/
  )
  assert.match(
    header,
    /<\/DialogTitle>[\s\S]*?project\.roleLabel\[lang\][\s\S]*?project\.company\[lang\][\s\S]*?project\.period\[lang\]/
  )
  assert.doesNotMatch(header, /DOSSIER|dossierCode/)
  assert.match(
    header,
    /<DialogClose[\s\S]*?aria-label=\{lang === "id" \? "Tutup dialog" : "Close dialog"\}/
  )
})

test("project detail presents a keyboard-scrollable overview, contribution, highlights, and titled technical list", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")
  assert.match(
    source,
    /tabIndex=\{0\}[\s\S]*?overflow-y-auto overscroll-contain/
  )
  assert.equal(source.match(/overflow-y-auto/g)?.length, 1)
  assert.match(
    source,
    /Project Overview[\s\S]*?My Contribution[\s\S]*?Project Highlights[\s\S]*?Technical Details[\s\S]*?Technology Stack/
  )
  assert.match(
    source,
    /project\.technicalDetails\.map[\s\S]*?<li[^>]*>[\s\S]*?<h4[^>]*>\s*\{title\[lang\]\}/
  )
  assert.match(source, /project\.tech\.map/)
})

test("HiBlow Fleet omits the route count and describes automated testing", () => {
  const project = publicSelectedWorks.projectsByRef["hiblow-fleet"]
  assert.doesNotMatch(JSON.stringify(project), /296|297/)
  assert.ok(
    project.technicalDetails?.some(({ description }) =>
      description.en.includes("automated testing with Vitest")
    )
  )
  assert.equal(publicSelectedWorks.projectsByRef.imaps.highlights, undefined)
})

test("project detail offers the public link as its primary action and respects the bottom safe area", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")
  assert.match(
    source,
    /\{project\.liveApp && \([\s\S]*?env\(safe-area-inset-bottom\)[\s\S]*?<LiveProjectLink app=\{project\.liveApp\} lang=\{lang\} inDialog/
  )
  assert.equal(source.match(/<DialogClose\s/g)?.length, 1)
  const {
    koridor,
    "hiblow-fleet": hiblow,
    netmonk,
  } = publicSelectedWorks.projectsByRef
  assert.equal(koridor.liveApp?.href, "https://koridor.vercel.app")
  assert.equal(hiblow.liveApp?.href, "https://hiblow-fleet.vercel.app/login")
  assert.equal(
    hiblow.repositoryLinks?.[0]?.href,
    "https://github.com/hadidwirsty/hiblow-fleet-demo"
  )
  assert.equal(netmonk.liveApp?.href, "https://web-analytics.netmonk.id/login")
})

test("project-detail-dialog satisfies WAI-ARIA compliance with hidden DialogDescription", () => {
  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")

  assert.match(source, /<DialogContent[\s\S]*?aria-modal="true"/)
  assert.match(
    source,
    /<DialogDescription className=["']sr-only["']>/,
    "must provide visually hidden DialogDescription for screen readers"
  )
})

test("Selected Works owns ProjectDetailDialog and passes selection & dialog open state", () => {
  const cardFolderSource = fs.readFileSync(CARD_FOLDER_PATH, "utf-8")

  // PortfolioCardFolder renders ProjectDetailDialog
  assert.match(
    cardFolderSource,
    /<ProjectDetailDialog[\s\S]*?project=\{selectedProject\}[\s\S]*?open=\{dialogOpen\}[\s\S]*?onOpenChange=\{setDialogOpen\}/,
    "PortfolioCardFolder must own and mount single ProjectDetailDialog"
  )

  // Pass isDialogOpen to cards for hover suppression
  assert.match(
    cardFolderSource,
    /isDialogOpen=\{dialogOpen && selectedProject\?\.ref === project\.ref\}/,
    "must pass isDialogOpen to FolderBentoCards for hover suppression preservation"
  )
})

test("Koridor exposes clickable case study and GitHub repository links in ProjectDetailDialog", () => {
  const koridor = publicSelectedWorks.projectsByRef.koridor
  assert.ok(koridor)
  assert.deepEqual(
    koridor.caseStudyLinks?.map((item) => item.href),
    [
      "https://koridor.vercel.app/studi-kasus/koridor-armada",
      "https://koridor.vercel.app/studi-kasus/koridor-halte",
    ]
  )
  assert.equal(koridor.repositoryLinks?.length, 5)
  assert.ok(
    koridor.repositoryLinks?.every((item) =>
      item.href.startsWith("https://github.com/hadidwirsty/")
    )
  )

  const source = fs.readFileSync(COMPONENT_PATH, "utf-8")
  assert.match(source, /project\.caseStudyLinks/)
  assert.match(source, /project\.repositoryLinks/)
  assert.match(source, /Case Studies & Repositories/)
})
