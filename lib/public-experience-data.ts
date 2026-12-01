import { experience, projects } from "./cv-professional-data.ts"
import { getPublicProjectRef } from "./public-portfolio-data.ts"

// The About timeline starts with the earliest completed experience.
export const publicExperience = experience.toReversed().map((entry) => ({
  id: entry.id,
  company: entry.company,
  role: entry.role,
  period: entry.period,
  location: entry.location,
  employmentType: entry.employmentType,
  overview: entry.overview,
  summary: entry.summary,
  points: entry.points,
  relatedProjects: projects
    .filter(({ id }) => entry.projectIds.includes(id))
    .map(({ id, name, shortDescription, role, highlights }) => ({
      ref: getPublicProjectRef(id),
      name,
      context: shortDescription,
      contribution: role,
      highlights,
    })),
}))

export type PublicExperienceEntry = (typeof publicExperience)[number]
