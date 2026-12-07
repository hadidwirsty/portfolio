import { buttonVariants } from "@/components/ui/button"
import { LetterRoll } from "@/components/ui/letter-roll"
import { cn } from "@/lib/utils"

const pillClass = "h-11 min-w-0 cursor-pointer gap-2 rounded-full px-4"

export const aboutActionStyles = {
  primary: cn(
    buttonVariants(),
    pillClass,
    "bg-foreground font-semibold text-background shadow-xs hover:bg-foreground/90"
  ),
  outline: cn(
    buttonVariants({ variant: "outline" }),
    pillClass,
    "border-border/50 bg-foreground/5 text-foreground hover:border-border hover:bg-foreground/10"
  ),
}

export function AboutActionLabel({ text }: { text: string }) {
  return (
    <LetterRoll
      text={text}
      direction="up"
      stagger={0.65}
      duration={0.4}
      hoverTarget="parent"
      className="font-mono text-xs sm:text-sm"
    />
  )
}
