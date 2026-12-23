import test from "node:test"
import assert from "node:assert"
import {
  achievements,
  education,
  organizations,
  volunteering,
} from "../../lib/cv-data.ts"

test("education has UGM CS entry with thesis details", () => {
  assert.strictEqual(education.length, 2)
  const ugm = education[0]
  assert.ok(ugm.institution.includes("Universitas Gadjah Mada"))
  assert.strictEqual(
    ugm.thesis?.url,
    "https://etd.repository.ugm.ac.id/penelitian/detail/239217"
  )
  assert.strictEqual(ugm.period, "Sep 2020 – Jul 2024")
  assert.equal(
    ugm.degree.en,
    "Bachelor of Science in Computer Science (S.Kom.)"
  )
  assert.match(ugm.score.id, /Pujian \(Cum Laude\)/)
  assert.match(ugm.score.en, /Cum Laude/)
})

test("volunteering KKN-PPM uses bilingual period labels", () => {
  const kkn = volunteering[0]
  assert.deepStrictEqual(kkn.period, {
    id: "Jun 2023 – Agu 2023",
    en: "Jun 2023 – Aug 2023",
  })
})

test("achievements and organizations have valid structures", () => {
  assert.strictEqual(achievements.length, 2)
  assert.strictEqual(organizations.length, 4)
  assert.strictEqual(volunteering.length, 2)
})
