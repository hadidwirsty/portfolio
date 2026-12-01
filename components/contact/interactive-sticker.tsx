"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  type PanInfo,
} from "framer-motion"

import {
  StickerVector,
  getStickerMetadata,
  DIE_CUT_FILTER_STYLE,
  NATURAL_STICKER_FILTER_STYLE,
} from "@/components/contact/sticker-vectors"
import { ui } from "@/lib/cv-data"
import { useT } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export interface InteractiveStickerProps {
  id: string
  x: number
  y: number
  rotate: number
  zIndex: number
  tooltipLayer: HTMLDivElement | null
  dragConstraints: { top: number; right: number; bottom: number; left: number }
  shouldReduceMotion?: boolean
  animationDelay?: number
  onDragStart?: (id: string) => void
  onDragEnd?: (
    id: string,
    newPos: { x: number; y: number; rotate: number }
  ) => void
}

const stickerSizeClass = "size-11 sm:size-13 lg:size-15"

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

export function InteractiveSticker({
  id,
  x,
  y,
  rotate,
  zIndex,
  tooltipLayer,
  dragConstraints,
  shouldReduceMotion = false,
  animationDelay = 0,
  onDragStart,
  onDragEnd,
}: InteractiveStickerProps) {
  const meta = getStickerMetadata(id)
  const localizedHref = useT(
    typeof meta?.href === "object" ? meta.href : undefined
  )
  const href = typeof meta?.href === "string" ? meta.href : localizedHref
  const popoverData = ui.stickerPopovers[id as keyof typeof ui.stickerPopovers]
  const translatedPopover = useT(popoverData)
  const popoverText = translatedPopover || meta?.name || id

  const [isHovered, setIsHovered] = React.useState(false)
  const [isFocused, setIsFocused] = React.useState(false)
  const [isDragging, setIsDragging] = React.useState(false)
  const motionX = useMotionValue(x)
  const motionY = useMotionValue(y)
  const dragTilt = useSpring(0, { stiffness: 400, damping: 30 })
  const pointerStart = React.useRef<{ x: number; y: number } | null>(null)
  const hasDraggedRef = React.useRef(false)

  React.useEffect(() => {
    if (!isHovered && !isFocused) return
    const handleGlobalPointerDown = () => {
      setIsHovered(false)
      setIsFocused(false)
    }
    window.addEventListener("pointerdown", handleGlobalPointerDown)
    return () => {
      window.removeEventListener("pointerdown", handleGlobalPointerDown)
    }
  }, [isHovered, isFocused])

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!e.isPrimary || e.button !== 0) return
    pointerStart.current = { x: e.clientX, y: e.clientY }
    hasDraggedRef.current = false
    setIsFocused(false)
  }

  const handleFocus = (e: React.FocusEvent) => {
    setIsFocused(e.currentTarget.matches(":focus-visible"))
  }

  const handleBlur = () => {
    setIsFocused(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsFocused(false)
      setIsHovered(false)
    }
  }

  const handleDragStart = () => {
    hasDraggedRef.current = true
    setIsDragging(true)
    setIsHovered(false)
    setIsFocused(false)
    onDragStart?.(id)
  }

  const handleDrag = (_: PointerEvent, { velocity }: PanInfo) => {
    dragTilt.set(clamp(velocity.x / 160, -8, 8))
  }

  const handleDragEnd = () => {
    setIsDragging(false)
    dragTilt.set(0)
    // Motion has already applied the drag limits to these values.
    onDragEnd?.(id, { x: motionX.get(), y: motionY.get(), rotate })
  }

  const handleClick = (e: React.MouseEvent) => {
    const start = pointerStart.current
    // A quick release can send the click before Motion's drag callback.
    const moved =
      start && Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 3
    if (e.detail > 0 && (hasDraggedRef.current || moved)) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    setIsFocused(false)
    setIsHovered(false)
    ;(e.currentTarget as HTMLElement)?.blur?.()
  }

  const showTooltip = (isHovered || isFocused) && !isDragging
  const tooltipId = `sticker-tooltip-${id}`

  const commonProps = {
    "data-sticker-id": id,
    drag: true,
    dragConstraints,
    dragElastic: 0,
    dragMomentum: false,
    onPointerDown: handlePointerDown,
    onDragStart: handleDragStart,
    onDrag: shouldReduceMotion ? undefined : handleDrag,
    onDragEnd: handleDragEnd,
    onHoverStart: () => setIsHovered(true),
    onHoverEnd: () => setIsHovered(false),
    onFocus: handleFocus,
    onBlur: handleBlur,
    onKeyDown: handleKeyDown,
    onClick: handleClick,
    initial: false as const,
    animate: { x, y },
    transition: shouldReduceMotion
      ? { duration: 0 }
      : {
          type: "spring" as const,
          stiffness: 310,
          damping: 34,
          mass: 0.85,
          delay: animationDelay,
        },
    className: cn(
      "group/sticker absolute top-0 left-0 cursor-grab touch-none rounded-xl outline-none select-none focus-visible:ring-2 focus-visible:ring-foreground/40 active:cursor-grabbing",
      stickerSizeClass
    ),
    style: {
      x: motionX,
      y: motionY,
      zIndex,
    },
    "aria-label": popoverText || meta?.name || id,
    "aria-describedby": showTooltip && tooltipLayer ? tooltipId : undefined,
  }

  const isNaturalSticker = id !== "hi" && id !== "heart" && id !== "bolt"

  const stickerContent = (
    <motion.div
      initial={false}
      animate={{
        rotate,
        y: !shouldReduceMotion && showTooltip ? -3 : 0,
        scale: shouldReduceMotion
          ? 1
          : isDragging
            ? 1.07
            : showTooltip
              ? 1.05
              : 1,
      }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 390, damping: 28, mass: 0.65 }
      }
      className="pointer-events-none size-full"
    >
      <motion.div
        className="flex size-full items-center justify-center motion-safe:transition-[scale] motion-safe:duration-150 motion-safe:group-active/sticker:scale-95"
        style={{
          rotate: shouldReduceMotion ? 0 : dragTilt,
          filter: isNaturalSticker
            ? NATURAL_STICKER_FILTER_STYLE
            : DIE_CUT_FILTER_STYLE,
        }}
      >
        <StickerVector id={id} className="size-full object-contain" />
      </motion.div>
    </motion.div>
  )

  const isNearTop = y < 70
  const tooltipVerticalClass = isNearTop ? "top-full mt-2" : "-top-8"
  const isNearLeft = x < 80
  const isNearRight = dragConstraints.right - x < 80
  const tooltipHorizontalClass = isNearLeft
    ? "left-0"
    : isNearRight
      ? "right-0"
      : "left-1/2 -translate-x-1/2"

  const tooltipElement =
    tooltipLayer &&
    createPortal(
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            className={cn("absolute top-0 left-0", stickerSizeClass)}
            style={{ x: motionX, y: motionY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
          >
            <div
              id={tooltipId}
              role="tooltip"
              className={cn(
                "pointer-events-none absolute sticker-tooltip whitespace-nowrap",
                tooltipVerticalClass,
                tooltipHorizontalClass
              )}
            >
              {popoverText}
            </div>
          </motion.div>
        )}
      </AnimatePresence>,
      tooltipLayer
    )

  const isExternal = href?.startsWith("http://") || href?.startsWith("https://")

  return (
    <>
      {meta?.type === "link" && href ? (
        <motion.a
          {...commonProps}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          download={meta.download ? true : undefined}
        >
          {stickerContent}
        </motion.a>
      ) : (
        <motion.div
          {...commonProps}
          role={meta?.type === "avatar" ? "figure" : "img"}
          tabIndex={0}
        >
          {stickerContent}
        </motion.div>
      )}
      {tooltipElement}
    </>
  )
}
