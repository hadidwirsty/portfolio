"use client"

import * as React from "react"

import { ui } from "@/lib/cv-data"
import { useT } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export interface TickerStripProps {
  className?: string
}

export function TickerStrip({ className }: TickerStripProps) {
  const tickerText = useT(ui.tickerStrip)
  const repeatedText = Array(6).fill(tickerText).join("   ")

  return (
    <div
      role="presentation"
      className={cn(
        "group/ticker relative w-full overflow-hidden border-y border-dashed border-border/50 py-2.5 font-mono text-xs tracking-widest text-muted-foreground uppercase select-none",
        className
      )}
    >
      <span className="sr-only motion-reduce:not-sr-only">{tickerText}</span>
      <div
        aria-hidden="true"
        className="flex w-max animate-[stack-ticker-scroll_25s_linear_infinite] whitespace-nowrap group-hover/ticker:paused motion-reduce:hidden"
      >
        <span className="shrink-0 pr-8">{repeatedText}</span>
        <span className="shrink-0 pr-8">{repeatedText}</span>
      </div>
    </div>
  )
}
