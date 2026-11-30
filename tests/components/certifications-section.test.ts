import test from "node:test"
import assert from "node:assert"
import { aboutCertifications } from "../../lib/cv-data.ts"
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
  assert.deepEqual(aboutCertifications[0].period, {
    id: "Okt 2024 – Okt 2027",
    en: "Oct 2024 – Oct 2027",
  })
  assert.deepEqual(aboutCertifications[1].detail, efSet.assessment?.level)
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
