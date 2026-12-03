"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface GradientMotionBackgroundProps {
  className?: string
  seed?: number
  speed?: number
  blurAmount?: number
}

function mulberry32(seed: number) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 1831565813) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface BlobSpec {
  id: number
  xPct: number
  yPct: number
  sizePct: number
  rotation: number
  phase: number
  dirX: number
  dirY: number
}

export function GradientMotionBackground({
  className,
  seed = 42,
  speed = 28,
  blurAmount = 45,
}: GradientMotionBackgroundProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = React.useState(true)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setIsVisible(entry.isIntersecting)
      },
      { rootMargin: "100px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const durationSec = React.useMemo(() => {
    return speed > 0 ? (600 / speed).toFixed(2) : "21.4"
  }, [speed])

  const blobs: BlobSpec[] = React.useMemo(() => {
    const rand = mulberry32(Math.floor(seed * 1000) + 7)
    const count = 3
    const list: BlobSpec[] = []
    for (let i = 0; i < count; i++) {
      const baseX = ((i + 0.5) / count) * 100
      const baseY = 25 + rand() * 50
      const sizePct = 65 + rand() * 45
      const angle = rand() * Math.PI * 2
      list.push({
        id: i,
        xPct: baseX + (rand() - 0.5) * 20,
        yPct: baseY + (rand() - 0.5) * 20,
        sizePct,
        rotation: rand() * 360,
        phase: rand(),
        dirX: Math.cos(angle),
        dirY: Math.sin(angle),
      })
    }
    return list
  }, [seed])

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-[rgba(244,245,247,0.85)] transition-opacity duration-300 dark:bg-[rgba(18,20,24,0.82)]",
        className
      )}
      aria-hidden="true"
    >
      <div
        className="relative h-full w-full"
        style={{ filter: `blur(${blurAmount}px)` }}
      >
        {blobs.map((b) => {
          const range = 24
          const tx = (b.dirX * range).toFixed(2)
          const ty = (b.dirY * range).toFixed(2)
          const color = `var(--ambient-${b.id})`
          const delaySec = (-(b.phase * Number(durationSec))).toFixed(2)

          return (
            <div
              key={b.id}
              className="gradient-motion-blob"
              style={
                {
                  left: `${b.xPct}%`,
                  top: `${b.yPct}%`,
                  width: `${b.sizePct}%`,
                  height: `${b.sizePct}%`,
                  background: `radial-gradient(circle, ${color} 0%, transparent 72%)`,
                  "--blob-tx": `${tx}px`,
                  "--blob-ty": `${ty}px`,
                  "--blob-rot": `${b.rotation.toFixed(1)}deg`,
                  "--blob-dur": `${durationSec}s`,
                  animationDelay: `${delaySec}s`,
                  animationPlayState: isVisible ? "running" : "paused",
                } as React.CSSProperties
              }
            />
          )
        })}
      </div>
    </div>
  )
}
