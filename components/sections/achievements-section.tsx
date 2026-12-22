"use client"

import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { FeaturePanelBackground } from "@/components/ui/feature-panel-background"
import {
  achievements,
  himakomLeadership,
  kknVolunteering,
  nav,
} from "@/lib/cv-data"
import { useLanguage } from "@/lib/language-context"

function AchievementsSection() {
  const { lang } = useLanguage()
  const entries = [
    ...achievements.map(({ title, issuer, period }) => ({
      title: title[lang],
      name: issuer,
      period: period[lang],
    })),
    {
      title: himakomLeadership.role[lang],
      name: himakomLeadership.org,
      period: himakomLeadership.period,
    },
    {
      title: kknVolunteering.role[lang],
      name: kknVolunteering.org,
      period: kknVolunteering.period[lang],
    },
  ]

  return (
    <section
      id="achievements"
      className="min-w-0 scroll-mt-20 md:row-span-2 md:grid md:grid-rows-subgrid"
    >
      <SectionHeading
        title={nav.achievements}
        className="mb-4 sm:mb-6 lg:mb-8"
        showDivider={false}
      />

      <Card className="feature-panel @container p-4 sm:p-6">
        <FeaturePanelBackground />
        <CardContent className="p-0">
          <ul className="divide-y divide-border/50">
            {entries.map(({ title, name, period }) => (
              <li
                key={`${name}-${period}`}
                className="grid grid-cols-1 items-baseline gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0 sm:py-4 @lg:grid-cols-[minmax(0,1fr)_auto]"
              >
                <div>
                  <p className="font-heading font-medium text-foreground">
                    {title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{name}</p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {period}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  )
}

export { AchievementsSection }
