"use client"

import * as React from "react"
import { useReducedMotion } from "framer-motion"
import { ArrowDownRight, Shuffle, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LetterRoll } from "@/components/ui/letter-roll"
import { InteractiveSticker } from "@/components/contact/interactive-sticker"
import { ui } from "@/lib/cv-data"
import { useT } from "@/lib/language-context"
import {
  STICKER_ORDER,
  PILE_LAYOUTS,
  clampStickerPosition,
  computeGridLayout,
  computeShuffleLayout,
  type StickerBoardDimensions,
  type StickerPosition,
} from "@/lib/sticker-layout"

type BoardMode = "pile" | "tidy" | "custom"

type StickerState = Omit<StickerPosition, "id">

interface BoardLayout {
  mode: BoardMode
  dimensions: StickerBoardDimensions
  positions: Record<string, StickerState>
}

function getPilePositions({
  width,
  height,
  stickerSize,
}: StickerBoardDimensions): BoardLayout["positions"] {
  const isWide = width >= 640
  const pile = isWide ? PILE_LAYOUTS.wide : PILE_LAYOUTS.narrow
  const rulerOffset = isWide ? 28 : 24
  const usableW = Math.max(0, width - rulerOffset - stickerSize - 12)
  const usableH = Math.max(0, height - rulerOffset - stickerSize - 12)

  const result: Record<string, StickerState> = {}
  pile.forEach((item) => {
    result[item.id] = {
      x: Math.round(rulerOffset + item.x * usableW),
      y: Math.round(rulerOffset + item.y * usableH),
      rotate: item.rotate,
      zIndex: item.zIndex,
    }
  })
  return result
}

function positionFromCenter(
  { x, y, rotate, zIndex }: StickerPosition,
  dimensions: StickerBoardDimensions
): StickerState {
  const halfSticker = dimensions.stickerSize / 2
  return {
    ...clampStickerPosition(
      { x: x - halfSticker, y: y - halfSticker },
      dimensions
    ),
    rotate,
    zIndex,
  }
}

function getGridPositions(
  dimensions: StickerBoardDimensions
): BoardLayout["positions"] {
  const { width, height } = dimensions
  const isWide = width >= 640
  const grid = computeGridLayout(isWide ? 5 : 3, isWide ? 3 : 5, width, height)
  return Object.fromEntries(
    grid.map((item) => [item.id, positionFromCenter(item, dimensions)])
  )
}

export function StickerBoard() {
  const shouldReduceMotion = useReducedMotion() ?? false
  const areaLabel = useT(ui.stickerAreaLabel)
  const boardTitle = useT(ui.stickerBoardTitle)
  const hintText = useT(ui.dragStickerHint)
  const shuffleLabel = useT(ui.shuffle)
  const tidyUpLabel = useT(ui.tidyUp)

  const boardRef = React.useRef<HTMLDivElement>(null)
  const [tooltipLayer, setTooltipLayer] = React.useState<HTMLDivElement | null>(
    null
  )
  const topZRef = React.useRef(20)
  const [{ mode, dimensions, positions }, setLayout] =
    React.useState<BoardLayout>({
      mode: "pile",
      dimensions: { width: 0, height: 0, stickerSize: 44 },
      positions: {},
    })
  const modeLabel = useT(ui.stickerBoardModes[mode])
  const dragConstraints = React.useMemo(
    () => ({
      top: 0,
      right: Math.max(0, dimensions.width - dimensions.stickerSize),
      bottom: Math.max(0, dimensions.height - dimensions.stickerSize),
      left: 0,
    }),
    [dimensions.width, dimensions.height, dimensions.stickerSize]
  )

  React.useEffect(() => {
    const el = boardRef.current
    if (!el) return

    // The sticker sizes follow viewport breakpoints, and the grid follows the board width.
    const tabletViewport = window.matchMedia("(min-width: 40rem)")
    const desktopViewport = window.matchMedia("(min-width: 64rem)")
    const updateSize = () => {
      const width = el.clientWidth
      const height = el.clientHeight
      if (!width || !height) return

      const stickerSize = desktopViewport.matches
        ? 60
        : tabletViewport.matches
          ? 52
          : 44
      const nextDimensions = { width, height, stickerSize }
      setLayout((current) => {
        const previous = current.dimensions
        if (
          previous.width === width &&
          previous.height === height &&
          previous.stickerSize === stickerSize
        )
          return current

        const resized = { ...current, dimensions: nextDimensions }
        if (current.mode === "pile") {
          return { ...resized, positions: getPilePositions(nextDimensions) }
        }
        if (current.mode === "tidy") {
          return { ...resized, positions: getGridPositions(nextDimensions) }
        }
        return {
          ...resized,
          positions: Object.fromEntries(
            Object.entries(current.positions).map(([id, item]) => [
              id,
              { ...item, ...clampStickerPosition(item, nextDimensions) },
            ])
          ),
        }
      })
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(el)
    tabletViewport.addEventListener("change", updateSize)
    desktopViewport.addEventListener("change", updateSize)
    return () => {
      observer.disconnect()
      tabletViewport.removeEventListener("change", updateSize)
      desktopViewport.removeEventListener("change", updateSize)
    }
  }, [])

  const handleTidyUp = () => {
    if (!dimensions.width) return
    topZRef.current = 20
    setLayout((current) => ({
      ...current,
      mode: "tidy",
      positions: getGridPositions(current.dimensions),
    }))
  }

  const handleShuffle = () => {
    if (!dimensions.width) return
    const shuffled = computeShuffleLayout(dimensions.width, dimensions.height)
    topZRef.current = 20
    setLayout((current) => ({
      ...current,
      mode: "custom",
      positions: Object.fromEntries(
        shuffled.map((item) => [
          item.id,
          positionFromCenter(item, current.dimensions),
        ])
      ),
    }))
  }

  const handleDragStart = (id: string) => {
    topZRef.current += 1
    const nextZ = topZRef.current
    setLayout((current) => {
      const item = current.positions[id]
      if (!item) return current
      return {
        ...current,
        positions: {
          ...current.positions,
          [id]: { ...item, zIndex: nextZ },
        },
      }
    })
  }

  const handleDragEnd = (
    id: string,
    newPos: Pick<StickerPosition, "x" | "y" | "rotate">
  ) => {
    setLayout((current) => {
      const item = current.positions[id]
      if (!item) return current
      return {
        ...current,
        mode: "custom",
        positions: {
          ...current.positions,
          [id]: {
            ...item,
            ...newPos,
            ...clampStickerPosition(newPos, current.dimensions),
          },
        },
      }
    })
  }

  return (
    <div
      role="group"
      aria-label={areaLabel}
      className="group/board relative flex w-full flex-col overflow-visible rounded-2xl border border-border/50 bg-card/60 p-3 shadow-sm backdrop-blur-md select-none sm:p-4 lg:h-full lg:min-h-120"
    >
      <div className="relative mb-3 flex items-center justify-between gap-2 border-b border-border/50 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase sm:text-xs">
            {`${boardTitle} // 01`}
          </span>
          <span className="hidden size-1 rounded-full bg-border sm:inline-block" />
          <span className="hidden font-mono text-xs text-muted-foreground/70 uppercase sm:inline-block">
            {modeLabel}
          </span>
        </div>

        <div className="hidden items-center gap-1 font-mono text-xs text-muted-foreground/85 lg:flex">
          <span>{hintText}</span>
          <ArrowDownRight className="size-3 shrink-0" />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleShuffle}
            className="h-7 px-2 font-mono text-xs sm:h-8 sm:px-3"
            title={shuffleLabel}
            aria-label={shuffleLabel}
          >
            <Shuffle className="size-3.5 shrink-0" />
            <span className="hidden sm:inline-flex">
              <LetterRoll
                text={shuffleLabel}
                direction="up"
                stagger={0.65}
                duration={0.4}
                hoverTarget="parent"
                className="truncate font-mono text-xs select-none"
              />
            </span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleTidyUp}
            className="h-7 px-2 font-mono text-xs sm:h-8 sm:px-3"
            title={tidyUpLabel}
            aria-label={tidyUpLabel}
          >
            <Sparkles className="size-3.5 shrink-0" />
            <span className="hidden sm:inline-flex">
              <LetterRoll
                text={tidyUpLabel}
                direction="up"
                stagger={0.65}
                duration={0.4}
                hoverTarget="parent"
                className="truncate font-mono text-xs select-none"
              />
            </span>
          </Button>
        </div>
      </div>

      <div
        ref={boardRef}
        className="relative isolate aspect-3/4 w-full overflow-hidden rounded-xl border border-border/50 bg-zinc-950/2 sm:aspect-auto sm:min-h-96 sm:flex-1 dark:bg-zinc-950/40"
        style={{
          backgroundImage: `
            radial-gradient(circle, currentColor 0.85px, transparent 0.85px)
          `,
          backgroundSize: "20px 20px",
          color: "oklch(var(--border) / 0.4)",
        }}
      >
        {/* Keep every sticker's z-index below the tooltip layer. */}
        <div className="absolute inset-0 isolate">
          <div
            className="pointer-events-none absolute top-0 left-0 z-10 flex size-5 items-center justify-center border-r border-b border-border/50 font-mono text-[8px] text-muted-foreground/60 select-none sm:size-6"
            aria-hidden="true"
          >
            +
          </div>

          <div
            className="pointer-events-none absolute top-0 right-0 left-5 z-10 flex h-5 items-center justify-between border-b border-border/50 px-3 font-mono text-[8px] text-muted-foreground/50 select-none sm:left-6 sm:h-6 sm:text-[9px]"
            aria-hidden="true"
          >
            <span>00</span>
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40</span>
            <span>50</span>
            <span>60</span>
            <span>70</span>
            <span>80</span>
            <span>90</span>
          </div>

          <div
            className="pointer-events-none absolute top-5 bottom-0 left-0 z-10 flex w-5 flex-col items-center justify-between border-r border-border/50 py-3 font-mono text-[8px] text-muted-foreground/50 select-none sm:top-6 sm:w-6 sm:text-[9px]"
            aria-hidden="true"
          >
            <span>00</span>
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40</span>
            <span>50</span>
          </div>

          {STICKER_ORDER.map((id, index) => {
            const state = positions[id]
            if (!state) return null

            const staggerDelay =
              mode === "tidy" && !shouldReduceMotion ? index * 0.012 : 0

            return (
              <InteractiveSticker
                key={id}
                id={id}
                x={state.x}
                y={state.y}
                rotate={state.rotate}
                zIndex={state.zIndex}
                tooltipLayer={tooltipLayer}
                dragConstraints={dragConstraints}
                shouldReduceMotion={shouldReduceMotion}
                animationDelay={staggerDelay}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              />
            )
          })}
        </div>
        <div
          ref={setTooltipLayer}
          className="pointer-events-none absolute inset-0 z-10"
        />
      </div>
    </div>
  )
}
