import {
  CERTIFICATES_DATA,
  CERTIFICATION_ISSUERS,
  OTHER_CREDENTIALS,
  type CertificationItem,
  type OtherCredentialItem,
} from "./certifications-data.ts"
import { bi, type Bi } from "./cv-data.ts"

export type CertificationEntry = {
  certificate: CertificationItem | OtherCredentialItem
  id: string
  name: string
  issuer: string
  issuedAt: string
  expiresAt?: string
  credentialUrl: string
  detail?: Bi
}

const reactExpert = CERTIFICATES_DATA.find(
  (certificate) => certificate.id === "dicoding-react-expert"
)
const efSet = OTHER_CREDENTIALS.find(
  (certificate) => certificate.id === "other-ef-set"
)

if (
  !reactExpert?.issuedAt ||
  !reactExpert.expiresAt ||
  !reactExpert.credentialUrl
) {
  throw new Error(
    "Missing dates or credential URL for React Web Developer Expert"
  )
}
if (!efSet?.issuedAt || !efSet.credentialUrl || !efSet.assessment) {
  throw new Error("Missing issue date, credential URL or assessment for EF SET")
}

export const aboutCertifications: CertificationEntry[] = [
  {
    certificate: reactExpert,
    id: reactExpert.id,
    name: reactExpert.title,
    issuer: CERTIFICATION_ISSUERS[reactExpert.issuerId].name,
    issuedAt: reactExpert.issuedAt,
    expiresAt: reactExpert.expiresAt,
    credentialUrl: reactExpert.credentialUrl,
  },
  {
    certificate: efSet,
    id: efSet.id,
    name: efSet.title,
    issuer: efSet.issuer,
    issuedAt: efSet.issuedAt,
    credentialUrl: efSet.credentialUrl,
    detail: bi(
      `${efSet.assessment.score} · ${efSet.assessment.level.id}`,
      `${efSet.assessment.score} · ${efSet.assessment.level.en}`
    ),
  },
]
