import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const base =
  "h-11 w-full cursor-pointer gap-2 rounded-full px-4 font-mono text-xs font-semibold motion-reduce:transition-none sm:w-auto sm:text-sm [&_svg]:size-4"

export const detailActionStyles = {
  primary: cn(
    buttonVariants(),
    base,
    "bg-white text-zinc-950 hover:bg-zinc-200 focus-visible:ring-white/50"
  ),
  outline: cn(buttonVariants({ variant: "outline" }), base),
  onOverlay: cn(
    buttonVariants({ variant: "outline" }),
    base,
    "border-white/20 bg-white/10 text-white hover:border-white/40 hover:bg-white/20 hover:text-white focus-visible:border-white focus-visible:ring-white/50 dark:border-white/20 dark:bg-white/10 dark:hover:border-white/40 dark:hover:bg-white/20"
  ),
}

export const detailActionRollProps = {
  hoverTarget: "parent",
  stagger: 0.65,
} as const
