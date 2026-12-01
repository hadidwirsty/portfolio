import test from "node:test"
import assert from "node:assert"
import { experience, projects } from "../../lib/cv-professional-data.ts"
import { publicExperience } from "../../lib/public-experience-data.ts"

test("experience entries map to existing projects correctly", () => {
  const allProjectIds = new Set(projects.map((p) => p.id))
  for (const entry of experience) {
    assert.ok(entry.role.id)
    assert.ok(entry.company)
    assert.ok(entry.period.id)
    assert.ok(entry.employmentType.id)
    assert.ok(Array.isArray(entry.points) && entry.points.length > 0)
    assert.ok(Array.isArray(entry.projectIds))
    for (const pid of entry.projectIds) {
      assert.ok(allProjectIds.has(pid), `Project ID ${pid} must exist`)
    }
  }
})

test("the About timeline opens with Telkom Indonesia and ends with Telkomsigma", () => {
  assert.deepEqual(
    publicExperience.map(({ id }) => id),
    ["telkom", "tumbuhin", "sigma"]
  )
  assert.deepEqual(
    experience.map(({ id }) => id),
    ["sigma", "tumbuhin", "telkom"]
  )
})

test("the About projection preserves experience and uses only public related-project fields", () => {
  assert.equal(publicExperience.length, experience.length)
  for (const entry of publicExperience) {
    const source = experience.find(({ id }) => id === entry.id)
    assert.ok(source)
    const { projectIds, ...displayFields } = source
    const { relatedProjects, ...publicFields } = entry
    assert.deepEqual(publicFields, {
      ...displayFields,
      summary: displayFields.summary,
    })
    assert.deepEqual(
      relatedProjects,
      projects
        .filter(({ id }) => projectIds.includes(id))
        .map(({ id, publicRef, name, shortDescription, role, highlights }) => ({
          ref: publicRef ?? id,
          name,
          context: shortDescription,
          contribution: role,
          highlights,
        }))
    )
  }
})

test("Telkomsigma displays all ten distinct initiatives and the IS-WARE outcome", () => {
  const sigma = publicExperience.find(({ id }) => id === "sigma")
  assert.ok(sigma)
  assert.equal(sigma.relatedProjects.length, 10)
  assert.equal(new Set(sigma.relatedProjects.map(({ ref }) => ref)).size, 10)
  const proposalResult = sigma.relatedProjects
    .find(({ ref }) => ref === "is-ware")
    ?.highlights?.find(({ value }) => value === "#1")
  assert.match(proposalResult?.label.id ?? "", /proposal tim.*rapat/)
  assert.match(proposalResult?.label.en ?? "", /team.*reported in a meeting/)
  for (const project of sigma.relatedProjects) {
    assert.ok(project.context.id && project.context.en)
    assert.ok(project.contribution.id && project.contribution.en)
  }
})
