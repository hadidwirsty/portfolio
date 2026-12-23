import { ExternalLink } from "lucide-react"

import {
  detailActionRollProps,
  detailActionStyles,
} from "@/components/ui/detail-action"
import { LetterRoll } from "@/components/ui/letter-roll"
import type { Lang } from "@/lib/language-context"
import type { PublicProjectCard } from "@/lib/public-portfolio-data"
import { cn } from "@/lib/utils"

export function LiveProjectLink({
  app,
  lang,
  inDialog = false,
}: {
  app: NonNullable<PublicProjectCard["liveApp"]>
  lang: Lang
  inDialog?: boolean
}) {
  return (
    <div className={cn("space-y-2", inDialog && "max-w-full text-center")}>
      <a
        href={app.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          inDialog ? detailActionStyles.primary : detailActionStyles.outline,
          "h-auto min-h-11 max-w-full py-2 whitespace-normal"
        )}
      >
        <LetterRoll
          text={app.label[lang]}
          {...detailActionRollProps}
          breakLongWords
          style={{ width: "100%" }}
        />
        <ExternalLink aria-hidden="true" className="size-4" />
      </a>
      {app.note && (
        <p
          className={cn(
            "text-sm",
            inDialog ? "text-zinc-300" : "text-muted-foreground"
          )}
        >
          {app.note[lang]}
        </p>
      )}
    </div>
  )
}
