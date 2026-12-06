import test from "node:test"
import assert from "node:assert"
import { aboutCertifications } from "../../lib/about-certifications.ts"
import {
  CERTIFICATES_DATA,
  OTHER_CREDENTIALS,
} from "../../lib/certifications-data.ts"

test("About shows two selected credentials with their official verification links", () => {
  const reactExpert = CERTIFICATES_DATA.find(
    ({ id }) => id === "dicoding-react-expert"
  )
  const efSet = OTHER_CREDENTIALS.find(({ id }) => id === "other-ef-set")
  assert.ok(reactExpert && efSet)

  assert.equal(aboutCertifications[0].certificate, reactExpert)
  assert.equal(aboutCertifications[1].certificate, efSet)
  assert.deepEqual(
    aboutCertifications.map(({ id, name, credentialUrl }) => ({
      id,
      name,
      credentialUrl,
    })),
    [reactExpert, efSet].map(({ id, title, credentialUrl }) => ({
      id,
      name: title,
      credentialUrl,
    }))
  )
  assert.equal(aboutCertifications[0].issuedAt, reactExpert.issuedAt)
  assert.equal(aboutCertifications[0].expiresAt, reactExpert.expiresAt)
  assert.equal(aboutCertifications[1].issuedAt, efSet.issuedAt)
  assert.deepEqual(aboutCertifications[1].detail, {
    id: "60/100 · B2 Menengah Atas",
    en: "60/100 · B2 Upper Intermediate",
  })
})

test("Learning Archive retains the verified LinkedIn Learning issue dates", () => {
  assert.equal(
    CERTIFICATES_DATA.find(({ id }) => id === "linkedin-agile-foundations")
      ?.issuedAt,
    "2025-06-18"
  )
  assert.equal(
    CERTIFICATES_DATA.find(({ id }) => id === "linkedin-react-essential")
      ?.issuedAt,
    "2025-07-03"
  )
})
