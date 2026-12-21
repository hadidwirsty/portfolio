import { test } from "node:test"
import assert from "node:assert"
import fs from "node:fs"
import path from "node:path"
import { profile, education, subpages } from "../../lib/cv-data.ts"
import { experience, projects } from "../../lib/cv-professional-data.ts"
import { timelineMilestones } from "../../lib/portfolio-timeline-data.ts"
import {
  projectTimelineItems,
  getProjectTimelineItemById,
} from "../../lib/portfolio-project-timeline-data.ts"
import { PROJECT_WORK_AFFILIATION } from "../../lib/portfolio-experience-filter.ts"
import { getStickerMetadata } from "../../lib/sticker-metadata.ts"
import { TECH_CATEGORIES } from "../../lib/tech-stack-data.ts"

// ---------------------------------------------------------------------------
// 1. CV Language-to-File Mapping and Public PDF Integrity
// ---------------------------------------------------------------------------

test("CV language mapping routes to exact bilingual public PDF paths", () => {
  assert.strictEqual(
    profile.cvFile.id,
    "/cv/Muhammad-Hadid-Wiransetyo-CV-2026-ID.pdf"
  )
  assert.strictEqual(
    profile.cvFile.en,
    "/cv/Muhammad-Hadid-Wiransetyo-CV-2026.pdf"
  )
  assert.deepEqual(getStickerMetadata("cv")?.href, profile.cvFile)

  const idPdfPath = path.join(process.cwd(), "public", profile.cvFile.id)
  const enPdfPath = path.join(process.cwd(), "public", profile.cvFile.en)

  assert.ok(fs.existsSync(idPdfPath), "Indonesian public CV PDF must exist")
  assert.ok(fs.existsSync(enPdfPath), "English public CV PDF must exist")

  assert.ok(
    fs.statSync(idPdfPath).size > 50000,
    "Indonesian PDF size must be valid (>50KB)"
  )
  assert.ok(
    fs.statSync(enPdfPath).size > 50000,
    "English PDF size must be valid (>50KB)"
  )
})

test("Portfolio PDF language mapping routes to exact bilingual public PDF paths", () => {
  assert.strictEqual(
    profile.portfolioFile.id,
    "/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026-ID.pdf"
  )
  assert.strictEqual(
    profile.portfolioFile.en,
    "/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026.pdf"
  )

  const idPdfPath = path.join(process.cwd(), "public", profile.portfolioFile.id)
  const enPdfPath = path.join(process.cwd(), "public", profile.portfolioFile.en)

  assert.ok(
    fs.existsSync(idPdfPath),
    "Indonesian public Portfolio PDF must exist"
  )
  assert.ok(fs.existsSync(enPdfPath), "English public Portfolio PDF must exist")
  assert.ok(
    fs.statSync(idPdfPath).size > 50000,
    "Indonesian Portfolio PDF size must be valid (>50KB)"
  )
  assert.ok(
    fs.statSync(enPdfPath).size > 50000,
    "English Portfolio PDF size must be valid (>50KB)"
  )
})

test("Public PDFs contain zero phone number patterns", () => {
  // Read personal config if present to extract raw phone
  const configPath = path.join(process.cwd(), ".cv_personal_config.json")
  let personalPhoneDigits = ""
  if (fs.existsSync(configPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(configPath, "utf-8"))
      personalPhoneDigits = (cfg.phone || "").replace(/\D/g, "")
    } catch {
      // ignore
    }
  }

  const pdfPaths = [
    path.join(process.cwd(), "public", profile.cvFile.id),
    path.join(process.cwd(), "public", profile.cvFile.en),
  ]

  for (const pdfPath of pdfPaths) {
    const buffer = fs.readFileSync(pdfPath)
    const content = buffer.toString("latin1")

    // Personal phone digits must not appear
    if (personalPhoneDigits && personalPhoneDigits.length >= 10) {
      assert.ok(
        !content.includes(personalPhoneDigits),
        `Public PDF '${path.basename(pdfPath)}' must not contain personal phone digits`
      )
    }

    // Common phone formatting prefixes must not be present in public PDFs
    assert.ok(
      !content.includes("+62 8"),
      `Public PDF '${path.basename(pdfPath)}' must not contain '+62 8'`
    )
  }
})

// ---------------------------------------------------------------------------
// 2. Professional Experience Accuracy & Official Wording
// ---------------------------------------------------------------------------

test("Telkomsigma experience reflects exactly 2 years and official 10-initiatives wording", () => {
  const sigma = experience.find((e) => e.id === "sigma")
  assert.ok(sigma, "Telkomsigma experience entry must exist")

  assert.strictEqual(sigma.role.id, "Junior Programmer")
  assert.strictEqual(sigma.role.en, "Junior Programmer")

  assert.strictEqual(sigma.period.id, "Nov 2024 – Okt 2026")
  assert.strictEqual(sigma.period.en, "Nov 2024 – Oct 2026")

  assert.strictEqual(sigma.employmentType.id, "Kontrak")
  assert.strictEqual(sigma.employmentType.en, "Contract")

  assert.ok(
    sigma.location.id.includes("On-site"),
    "Telkomsigma must be on-site"
  )

  // The overview carries the approved wording, followed by supporting detail.
  assert.match(
    sigma.overview.id,
    /^Saya berkontribusi pada 10 inisiatif pengembangan dan pemeliharaan aplikasi web enterprise\./
  )
  assert.match(
    sigma.overview.en,
    /^I contributed to 10 enterprise web application initiatives\./
  )
  assert.ok(sigma.summary, "Telkomsigma must have a summary")
  assert.match(
    sigma.summary.id,
    /Next\.js, React, Angular 18, Vue, dan Blazor untuk proyek klien B2B dan unit internal Telkom Group/
  )
  assert.match(
    sigma.summary.en,
    /Next\.js, React, Angular 18, Vue, and Blazor on projects for B2B clients and internal Telkom Group teams/
  )

  // Must never say 'nearly 2 years' or 'hampir 2 tahun'
  const allText = JSON.stringify(experience)
  assert.ok(
    !allText.toLowerCase().includes("hampir 2 tahun"),
    "Must never contain 'hampir 2 tahun'"
  )
  assert.ok(
    !allText.toLowerCase().includes("nearly 2 years"),
    "Must never contain 'nearly 2 years'"
  )
})

test("Telkom Indonesia and Tumbuhin Digital experiences have accurate parameters", () => {
  const telkom = experience.find((e) => e.id === "telkom")
  assert.ok(telkom, "Telkom Indonesia entry must exist")
  assert.strictEqual(telkom.period.id, "Jan 2023 – Des 2023")
  assert.strictEqual(telkom.period.en, "Jan 2023 – Dec 2023")
  assert.strictEqual(telkom.employmentType.id, "Magang")
  assert.strictEqual(telkom.employmentType.en, "Internship")

  const tumbuhin = experience.find((e) => e.id === "tumbuhin")
  assert.ok(tumbuhin, "Tumbuhin Digital entry must exist")
  assert.strictEqual(tumbuhin.period.id, "Mei 2026 – Jun 2026")
  assert.strictEqual(tumbuhin.period.en, "May 2026 – Jun 2026")
  assert.strictEqual(tumbuhin.employmentType.id, "Freelance")
  assert.strictEqual(tumbuhin.employmentType.en, "Freelance")
})

// ---------------------------------------------------------------------------
// 3. 10 Initiatives vs 11 Codebases vs 13 Projects
// ---------------------------------------------------------------------------

test("Initiatives, codebases, and projects follow exact authoritative mapping", () => {
  const sigma = experience.find((e) => e.id === "sigma")
  assert.ok(sigma)

  // Telkomsigma maps exactly 10 projects / initiatives
  assert.strictEqual(
    sigma.projectIds.length,
    10,
    "Telkomsigma must cover exactly 10 project IDs"
  )

  // All 10 projects are affiliated with Telkomsigma
  for (const pid of sigma.projectIds) {
    assert.strictEqual(
      PROJECT_WORK_AFFILIATION[pid],
      "telkomsigma",
      `Project '${pid}' must be affiliated with telkomsigma`
    )
  }

  // Total projects in cv-data is exactly 14
  assert.strictEqual(projects.length, 14, "Total projects must be exactly 14")
  assert.strictEqual(
    projectTimelineItems.length,
    14,
    "Project timeline items must be exactly 14"
  )
})

// ---------------------------------------------------------------------------
// 4. Bilingual Thesis Titles (Exact Official Title)
// ---------------------------------------------------------------------------

test("Thesis titles match exact official wording across education and milestones", () => {
  const expectedId =
    "Keamanan Akses Embed Dashboard Metabase dengan JSON Web Token (JWT) pada Purwarupa Web Analytics Netmonk"
  const expectedEn =
    "Securing Access to Embed Metabase Dashboards With JSON Web Token (JWT) in Netmonk's Prototype Web Analytics"

  // Check in cv-data education
  const ugmEdu = education.find((e) => e.id === "ugm")
  assert.deepEqual(ugmEdu?.thesis?.title, { id: expectedId, en: expectedEn })

  // Check in portfolio-timeline-data milestone
  const ugmMilestone = timelineMilestones.find((m) => m.id === "ugm-cs")
  assert.ok(ugmMilestone, "UGM milestone must exist")
  const thesisHighlight = ugmMilestone.highlights.find(
    (h) => h.id.includes("Skripsi") || h.en.includes("Thesis")
  )
  assert.ok(thesisHighlight, "Thesis highlight in UGM milestone must exist")
  assert.ok(
    thesisHighlight.id.includes(expectedId),
    "UGM milestone highlight.id must contain exact official thesis title"
  )
  assert.ok(
    thesisHighlight.en.includes(expectedEn),
    "UGM milestone highlight.en must contain exact official thesis title"
  )
})

// ---------------------------------------------------------------------------
// 5. Updated Milestone Wording in Timeline V1
// ---------------------------------------------------------------------------

test("Career Timeline V1 milestone wording reflects 10 Initiatives and four categories", () => {
  const sigmaMilestone = timelineMilestones.find(
    (m) => m.id === "telkomsigma-enterprise"
  )
  assert.ok(sigmaMilestone, "Telkomsigma milestone must exist")

  assert.strictEqual(
    sigmaMilestone.title.id,
    "Junior Programmer — 10 Inisiatif Web Enterprise",
    "Milestone title.id must say '10 Inisiatif Web Enterprise'"
  )
  assert.strictEqual(
    sigmaMilestone.title.en,
    "Junior Programmer — 10 Enterprise Web Initiatives",
    "Milestone title.en must say '10 Enterprise Web Initiatives'"
  )

  // Summary distinguishes the 4 categories
  const summaryId = sigmaMilestone.summary.id
  const summaryEn = sigmaMilestone.summary.en

  assert.ok(
    summaryId.includes("pengembangan baru") &&
      summaryId.includes("modul") &&
      summaryId.includes("PoC") &&
      summaryId.includes("pemeliharaan"),
    "Milestone summary.id must distinguish new development, modules, PoC, and maintenance"
  )

  assert.ok(
    summaryEn.includes("new development") &&
      summaryEn.includes("modules") &&
      summaryEn.includes("PoC") &&
      summaryEn.includes("maintenance"),
    "Milestone summary.en must distinguish new development, modules, PoC, and maintenance"
  )
})

// ---------------------------------------------------------------------------
// 6. Chronology Guard: Netmonk Internship Does Not Claim 2026 Vite 6 Migration
// ---------------------------------------------------------------------------

test("Chronology guard: Netmonk 2023 internship does not claim post-internship Vite 6 modernization", () => {
  const telkomMilestone = timelineMilestones.find(
    (m) => m.id === "telkom-intern"
  )
  assert.ok(telkomMilestone, "Telkom intern milestone must exist")

  for (const highlight of telkomMilestone.highlights) {
    assert.ok(
      !highlight.id.includes("Vite 6"),
      "Telkom 2023 internship milestone must not claim Vite 6 migration"
    )
    assert.ok(
      !highlight.en.includes("Vite 6"),
      "Telkom 2023 internship milestone must not claim Vite 6 migration"
    )
  }

  // Netmonk timeline item tech stack must not claim Vite 6 as an internship tech
  const netmonkTimeline = getProjectTimelineItemById("netmonk")
  assert.ok(netmonkTimeline)
  assert.ok(
    !netmonkTimeline.techStack.includes("Vite 6"),
    "Netmonk timeline tech stack must not include Vite 6"
  )
})

// ---------------------------------------------------------------------------
// 7. Project Timeline Item Tech Stack Accuracy
// ---------------------------------------------------------------------------

test("IMAPS attributes Angular 18, NG-ZORRO, and RxJS without claiming Ant Design React", () => {
  const imaps = projects.find((project) => project.id === "imaps")
  assert.ok(imaps)
  assert.deepStrictEqual(imaps.tech, [
    "Angular 18",
    "NG-ZORRO",
    "TypeScript",
    "Tailwind CSS",
    "REST API",
    "RxJS",
  ])
  for (const role of Object.values(imaps.role)) {
    assert.match(role, /Angular 18.*NG-ZORRO/)
    assert.doesNotMatch(role, /Ant Design/i)
  }

  const userManagement = imaps.technicalDetails?.find(
    ({ title }) => title.en === "User management"
  )
  assert.ok(userManagement)
  assert.doesNotMatch(JSON.stringify(userManagement), /\bRBAC\b/i)
  assert.doesNotMatch(
    imaps.description.id,
    /seluruh kantor cabang BPJS Kesehatan/
  )
  assert.doesNotMatch(
    imaps.description.en,
    /all BPJS Kesehatan branch offices/
  )
  assert.match(
    imaps.description.id,
    /bagi kantor cabang BPJS Kesehatan di berbagai wilayah/
  )
  assert.match(
    imaps.description.en,
    /for BPJS Kesehatan branch offices across regions/
  )

  const sigma = experience.find((entry) => entry.id === "sigma")
  assert.ok(sigma?.summary)
  assert.match(
    sigma.summary.id,
    /bagi kantor cabang BPJS Kesehatan di berbagai wilayah/
  )
  assert.match(
    sigma.summary.en,
    /for BPJS Kesehatan branch offices across regions/
  )
  assert.doesNotMatch(
    JSON.stringify(sigma),
    /seluruh kantor cabang BPJS Kesehatan|all BPJS Kesehatan branch offices/
  )

  const timeline = getProjectTimelineItemById("imaps")
  assert.ok(timeline)
  assert.deepStrictEqual(timeline.techStack, imaps.tech.slice(0, -1))
})

test("MONARA reflects confirmed ~40 standby service providers, 30-second refresh, and two work phases", () => {
  const monara = projects.find(({ id }) => id === "monara")
  assert.ok(monara)
  assert.match(monara.period.en, /Feb–Mar 2025 and Dec 2025/)
  assert.match(monara.description.id, /sekitar 40 penyedia layanan/)
  assert.match(monara.description.en, /around 40 service providers/)
  assert.ok(
    monara.highlights?.some(
      ({ value, label }) =>
        value === "~40" &&
        /penyedia layanan/.test(label.id) &&
        /service providers/.test(label.en)
    )
  )

  const dashboard = monara.technicalDetails?.find(
    ({ title }) => title.en === "Ticket dashboards"
  )
  assert.ok(dashboard)
  assert.match(
    dashboard.description.en,
    /The dashboard refreshes data every 30 seconds/
  )
  assert.match(
    dashboard.description.id,
    /Dasbor memperbarui data setiap 30 detik/
  )
})

test("Info Tender distinguishes LPSE development from the SiRUP phase", () => {
  const timeline = getProjectTimelineItemById("info-tender")
  assert.ok(timeline)
  assert.equal(timeline.startMonth, "2025-01")
  assert.equal(timeline.period.en, "Jan–Jul 2025 and Jul–Aug 2026")

  const project = projects.find(({ id }) => id === "info-tender")
  assert.ok(project)
  assert.match(project.role.en, /In 2025.*LPSE.*In July–August 2026.*SiRUP/)
})

test("Caterine documents the confirmed CAB workflows and current upload limits", () => {
  const project = projects.find(({ id }) => id === "caterine-cm")
  assert.ok(project)
  const approvals = project.technicalDetails?.find(
    ({ title }) => title.en === "Change approvals"
  )
  const documents = project.technicalDetails?.find(
    ({ title }) => title.en === "Risk document validation"
  )
  assert.ok(approvals && documents)
  assert.match(
    approvals.description.en,
    /adding, reassigning, and removing reviewers and taking over reviews/
  )
  assert.match(documents.description.en, /35 document types/)
  assert.match(documents.description.en, /10 MB limit per file and 10 MB total/)
})

test("WBS describes the verified intake sources and ClamAV integration", () => {
  const project = projects.find(({ id }) => id === "wbs")
  assert.ok(project)
  assert.doesNotMatch(JSON.stringify(project), /ISO 37002/)
  const registration = project.technicalDetails?.find(
    ({ title }) => title.en === "Report registration"
  )
  assert.ok(registration)
  assert.match(
    registration.description.id,
    /Email, Telepon, Surat, Web, dan Lainnya/
  )
  assert.match(
    project.role.en,
    /integrated evidence uploads with the ClamAV scanning service/
  )
})

test("CART describes maintenance of scan template dialogs", () => {
  const project = projects.find(({ id }) => id === "cart")
  assert.ok(project)
  const templates = project.technicalDetails?.find(
    ({ title }) => title.en === "Scan template dialogs"
  )
  assert.ok(templates)
  assert.match(
    templates.description.en,
    /Fixed dialogs for creating, viewing, editing, and deleting scan templates/
  )
})

test("Tech Stack evidence keeps Ant Design and NG-ZORRO separate and Vitest attributed to HiBlow Fleet", () => {
  const technologies = TECH_CATEGORIES.flatMap(({ techs }) => techs)
  const antDesign = technologies.find(({ id }) => id === "ant-design")
  const ngZorro = technologies.find(({ id }) => id === "ng-zorro")
  const rxjs = technologies.find(({ id }) => id === "rxjs")
  const vitest = technologies.find(({ id }) => id === "vitest")

  assert.ok(antDesign && ngZorro && rxjs && vitest)
  assert.ok(antDesign.verifiedIn.some((entry) => entry.startsWith("Alisa 2.0")))
  assert.ok(antDesign.verifiedIn.every((entry) => !/\bIMAPS\b/i.test(entry)))
  assert.ok(ngZorro.verifiedIn.some((entry) => /\bIMAPS\b/i.test(entry)))
  assert.ok(rxjs.verifiedIn.some((entry) => /\bIMAPS\b/i.test(entry)))
  assert.ok(vitest.verifiedIn.some((entry) => entry.startsWith("HiBlow Fleet")))
  assert.ok(
    vitest.verifiedIn.every((entry) => !/Portfolio CV|node:test/i.test(entry))
  )
})

test("The public-safe enterprise maintenance project wording is preserved and separates procurement vs partner portal", () => {
  const titleEn = "Enterprise Web Applications Maintenance & Operations Portal"
  const titleId = "Pemeliharaan Aplikasi Web Enterprise & Portal Operasional"
  const project = projects.find(({ name }) => name === titleEn)
  assert.ok(project)
  assert.strictEqual(getProjectTimelineItemById(project.id)?.name, titleEn)
  assert.match(project.role.id, /aplikasi pengadaan[\s\S]*portal kemitraan/)
  assert.match(project.role.en, /procurement application[\s\S]*partner portal/)
  assert.ok(
    experience.some(({ points }) =>
      points.some(
        (point) =>
          point.id.startsWith(`${titleId}: `) &&
          point.en.startsWith(`${titleEn}: `)
      )
    )
  )
})

test("PIS MARS attributes Blazor component standardization to 384 C# files rather than Razor files", () => {
  const pisMars = projects.find(({ id }) => id === "pis-mars")
  assert.ok(pisMars)
  assert.doesNotMatch(JSON.stringify(pisMars), /\bRazor\b/i)
  assert.ok(
    pisMars.highlights?.some(
      ({ value, label }) =>
        value === "384" &&
        label.id.includes("berkas C#") &&
        label.en.includes("C# files")
    )
  )
  const standardization = pisMars.technicalDetails?.find(
    ({ title }) => title.en === "Blazor component standardization"
  )
  assert.ok(standardization)
  assert.match(standardization.description.id, /384 berkas C#/)
  assert.match(standardization.description.en, /384 C# files/)
})

test("Project timeline items reflect verified tech stacks (IMAPS Angular 18, CART Nuxt/Vue, etc.)", () => {
  const imaps = getProjectTimelineItemById("imaps")
  assert.ok(imaps)
  assert.ok(
    imaps.techStack.includes("Angular 18"),
    "IMAPS tech stack must include Angular 18"
  )
  assert.ok(
    !imaps.techStack.includes("React"),
    "IMAPS tech stack must NOT include React"
  )

  const cart = getProjectTimelineItemById("cart")
  assert.ok(cart)
  assert.ok(
    cart.techStack.includes("Nuxt 3") || cart.techStack.includes("Vue.js"),
    "CART tech stack must include Nuxt 3 or Vue.js"
  )
  assert.ok(
    !cart.techStack.includes("React"),
    "CART tech stack must NOT include React"
  )

  const alisa = getProjectTimelineItemById("alisa")
  assert.ok(alisa)
  assert.ok(
    alisa.techStack.includes("React 19") || alisa.techStack.includes("React"),
    "Alisa tech stack must include React"
  )
  assert.ok(
    !alisa.techStack.includes("Vue 3"),
    "Alisa tech stack must NOT include Vue 3"
  )

  const isWare = getProjectTimelineItemById("is-ware")
  assert.ok(isWare)
  assert.ok(
    isWare.techStack.includes("Next.js") ||
      isWare.techStack.includes("React 19"),
    "IS-WARE tech stack must include Next.js/React 19"
  )
  assert.ok(
    !isWare.techStack.includes("Vue 3"),
    "IS-WARE tech stack must NOT include Vue 3"
  )

  const pisMars = getProjectTimelineItemById("pis-mars")
  assert.ok(pisMars)
  assert.ok(
    pisMars.techStack.includes(".NET 8") ||
      pisMars.techStack.includes("Blazor Server") ||
      pisMars.techStack.includes("C#"),
    "PIS MARS tech stack must include .NET 8 / Blazor Server / C#"
  )
  assert.ok(
    !pisMars.techStack.includes("Vue 3"),
    "PIS MARS tech stack must NOT include Vue 3"
  )
})

// ---------------------------------------------------------------------------
// 9. Portfolio Copywriting Polish & Precision Wording
// ---------------------------------------------------------------------------

test("Portfolio Hero avoids unverified enterprise-applications claim and uses verified 14-project scope", () => {
  const descId = subpages.portfolio.description.id
  const descEn = subpages.portfolio.description.en

  assert.ok(
    !descId.includes("14 aplikasi web enterprise"),
    "subpages.portfolio.description.id must NOT claim all 14 are enterprise web applications"
  )
  assert.ok(
    !descEn.includes("14 enterprise web applications"),
    "subpages.portfolio.description.en must NOT claim all 14 are enterprise web applications"
  )

  assert.strictEqual(
    descId,
    "Jelajahi 14 proyek web dari pengalaman magang, pekerjaan profesional, dan inisiatif pribadi saya."
  )
  assert.strictEqual(
    descEn,
    "Explore 14 web projects I worked on during my internship, in professional roles, and independently."
  )
})

test("The Portfolio timeline and gallery use clear bilingual titles and descriptions", () => {
  const accordionPath = path.join(
    process.cwd(),
    "components",
    "portfolio",
    "project-timeline-accordion.tsx"
  )
  const cardFolderPath = path.join(
    process.cwd(),
    "components",
    "portfolio",
    "portfolio-card-folder.tsx"
  )

  const accordionSrc = fs.readFileSync(accordionPath, "utf-8")
  const cardFolderSrc = fs.readFileSync(cardFolderPath, "utf-8")

  // Section 01 heading
  assert.ok(
    !accordionSrc.includes("Evolusi Rekayasa Seluruh Proyek Riil"),
    "project-timeline-accordion must not use awkward 'Seluruh Proyek Riil' heading"
  )
  assert.ok(
    accordionSrc.includes("Lini Masa Proyek"),
    "project-timeline-accordion must use polished ID heading 'Lini Masa Proyek'"
  )
  assert.ok(
    accordionSrc.includes("Project Timeline"),
    "project-timeline-accordion must use polished EN heading 'Project Timeline'"
  )

  assert.match(cardFolderSrc, /lang === "id" \? "Proyek" : "Projects"/)

  // Gallery description
  assert.ok(
    !cardFolderSrc.includes("Arsip map bento"),
    "portfolio-card-folder must not use 'Arsip map bento' buzzword"
  )
  assert.ok(
    cardFolderSrc.includes(
      "Pilih filter untuk menjelajahi proyek berdasarkan afiliasi."
    ),
    "portfolio-card-folder must use polished ID description"
  )
  assert.ok(
    cardFolderSrc.includes(
      "Choose a filter to browse projects by affiliation."
    ),
    "portfolio-card-folder must use polished EN description"
  )
})

test("profile GPA metric uses bilingual decimal formatting", () => {
  const gpaMetric = profile.metrics[2]
  assert.ok(gpaMetric, "GPA metric entry must exist")
  assert.deepStrictEqual(gpaMetric.value, { id: "3,74", en: "3.74" })
  assert.deepStrictEqual(gpaMetric.subvalue, { id: "/ 4,00", en: "/ 4.00" })
})

test("profile projects metric uses accurate non-inflated bilingual label", () => {
  const projectsMetric = profile.metrics[1]
  assert.ok(projectsMetric, "Projects metric entry must exist")
  assert.deepStrictEqual(projectsMetric.label, {
    id: "Proyek yang saya kerjakan",
    en: "Projects I worked on",
  })
})

test("Koridor data avoids full-stack/assessment terms and frames Armada & Halte as design", () => {
  const koridor = projects.find((item) => item.id === "koridor")
  assert.ok(koridor, "Koridor project must exist")
  assert.strictEqual(
    koridor.shortDescription.id,
    "Portal studi kasus transportasi publik (frontend aktif, backend dalam pengembangan awal)."
  )
  assert.strictEqual(
    koridor.shortDescription.en,
    "Public transit case study portal (frontend live, backend in early development)."
  )
  assert.deepStrictEqual(koridor.roleLabel, {
    id: "Frontend & Perancang Sistem",
    en: "Frontend & Systems Designer",
  })
  assert.match(koridor.role.id, /menyiapkan rancangan dan repositori/)
  assert.match(koridor.role.en, /prepared the design and repositories/)
  assert.doesNotMatch(
    `${koridor.shortDescription.id} ${koridor.shortDescription.en} ${koridor.role.id} ${koridor.role.en}`,
    /full-?stack/i
  )

  assert.ok(koridor.highlights && koridor.highlights.length === 3)
  const repoHighlight = koridor.highlights[2]
  assert.match(repoHighlight.label.id, /repositori studi kasus/i)
  assert.match(repoHighlight.label.en, /case study repositories/i)
  assert.match(
    `${repoHighlight.value} ${repoHighlight.label.id}`,
    /1 aktif · 4 dalam pengembangan/
  )
  assert.doesNotMatch(
    JSON.stringify(koridor.highlights),
    /50\s*m|geofence/i
  )

  assert.ok(koridor.technicalDetails, "Koridor technicalDetails must exist")
  const [portalDetail, armadaDetail, halteDetail] = koridor.technicalDetails
  assert.deepStrictEqual(portalDetail.title, {
    id: "Portal interaktif",
    en: "Interactive portal",
  })
  assert.match(portalDetail.description.id, /tema terang\/gelap.*prefers-reduced-motion/)
  assert.match(portalDetail.description.en, /light\/dark themes.*prefers-reduced-motion/)
  assert.doesNotMatch(
    JSON.stringify(portalDetail),
    /aksesibilitas|accessibility|pa11y|WCAG/i
  )

  assert.strictEqual(
    armadaDetail.description.id,
    "Rancangan (berawal dari latihan backend): backend Go dan PostgreSQL untuk pelacakan posisi dan riwayat perjalanan bus. Implementasi tahap awal: endpoint kesehatan layanan dan validasi data lokasi."
  )
  assert.strictEqual(
    armadaDetail.description.en,
    "Design (started from a backend exercise): Go and PostgreSQL backend for bus position tracking and trip history. Early implementation: service health endpoint and location data validation."
  )

  assert.strictEqual(
    halteDetail.description.id,
    "Rancangan: panduan aksesibilitas jalur tanpa tangga dan lift per pintu masuk; observasi terbit diurutkan menurut waktu pengamatan. Implementasi belum dimulai; target WCAG 2.2, pengujian direncanakan."
  )
  assert.strictEqual(
    halteDetail.description.en,
    "Design: step-free path and elevator accessibility guide per entrance; published observations ordered by observation time. Implementation has not started; WCAG 2.2 target, testing planned."
  )

  assert.doesNotMatch(
    JSON.stringify(koridor.technicalDetails),
    /50\s*m|50\s*meter|QoS|timestamp|fleet\.events|geofence_alerts|B1234XYZ|pa11y/i
  )
})
