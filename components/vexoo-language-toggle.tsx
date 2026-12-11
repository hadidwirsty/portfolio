"use client"

import * as React from "react"
import { Globe } from "lucide-react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

import { LetterRoll } from "@/components/ui/letter-roll"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function VexooLanguageToggle() {
  const { lang, setLang } = useLanguage()
  const languageLabel = lang === "id" ? "Pilih Bahasa" : "Choose Language"
  const [isLangOpen, setIsLangOpen] = React.useState(false)
  const optionsId = React.useId()
  const langContainerRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)
  const shouldReduceMotion = useReducedMotion()

  const clearCloseTimeout = React.useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }, [])

  const close = React.useCallback(
    (restoreFocus: boolean) => {
      clearCloseTimeout()
      if (
        restoreFocus &&
        langContainerRef.current?.contains(document.activeElement)
      ) {
        triggerRef.current?.focus({ preventScroll: true })
      }
      setIsLangOpen(false)
    },
    [clearCloseTimeout]
  )

  React.useEffect(() => clearCloseTimeout, [clearCloseTimeout])

  // Klik di luar (pointerdown) dan tombol Escape untuk menutup
  React.useEffect(() => {
    if (!isLangOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        langContainerRef.current &&
        !langContainerRef.current.contains(event.target as Node)
      ) {
        close(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close(true)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [close, isLangOpen])

  const handleSelectLang = (selected: "id" | "en") => {
    if (selected === lang) {
      close(true)
      return
    }
    clearCloseTimeout()
    setLang(selected)
    // Jeda 260ms supaya pill layoutId terlihat meluncur ke opsi baru sebelum popover menutup
    closeTimeoutRef.current = setTimeout(() => close(true), 260)
  }

  const toggleOpen = () => {
    clearCloseTimeout()
    setIsLangOpen((prev) => !prev)
  }

  return (
    <div ref={langContainerRef} className="relative flex items-center">
      {/* Tombol Lingkaran Ikon Globe */}
      <motion.button
        ref={triggerRef}
        type="button"
        onClick={toggleOpen}
        animate={
          shouldReduceMotion ? undefined : { scale: isLangOpen ? 1.05 : 1 }
        }
        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
        transition={
          shouldReduceMotion
            ? undefined
            : { type: "spring", stiffness: 500, damping: 30 }
        }
        aria-controls={isLangOpen ? optionsId : undefined}
        aria-expanded={isLangOpen}
        aria-label={languageLabel}
        title={`${languageLabel} (ID / EN)`}
        className="group grid cursor-pointer place-items-center rounded-full [@media(any-pointer:coarse)]:size-11"
      >
        <span
          className={cn(
            "grid size-7 place-items-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:size-8",
            isLangOpen
              ? "border-foreground bg-foreground text-background shadow-md"
              : "border-border/50 bg-background/40 text-foreground/80 group-hover:border-foreground/50 group-hover:bg-foreground/5 group-hover:text-foreground"
          )}
        >
          <Globe
            aria-hidden="true"
            className={cn(
              "size-3.5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] sm:size-4",
              isLangOpen && "motion-safe:rotate-45"
            )}
          />
        </span>
      </motion.button>

      {/* Popover Kapsul Pilihan ID / EN */}
      <AnimatePresence>
        {isLangOpen && (
          <motion.div
            id={optionsId}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1, transition: { duration: 0.1 } }
                : {
                    opacity: 1,
                    scale: 1,
                    transition: {
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                      mass: 0.8,
                    },
                  }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.1 } }
                : {
                    opacity: 0,
                    scale: 0.92,
                    transition: {
                      duration: 0.15,
                      ease: [0.4, 0, 1, 1],
                    },
                  }
            }
            className="absolute top-full left-1/2 z-50 mt-2 origin-top -translate-x-1/2 min-[700px]:top-1/2 min-[700px]:right-full min-[700px]:left-auto min-[700px]:mt-0 min-[700px]:mr-2 min-[700px]:origin-right min-[700px]:translate-x-0 min-[700px]:-translate-y-1/2"
          >
            <div className="relative flex h-7 items-center rounded-full border border-border/50 bg-background/95 p-0.5 font-sans text-xs shadow-xl backdrop-blur-md sm:h-8 [@media(any-pointer:coarse)]:h-auto [@media(any-pointer:coarse)]:gap-1">
              {/* Opsi ID */}
              <button
                type="button"
                lang="id"
                aria-label="ID — Bahasa Indonesia"
                aria-pressed={lang === "id"}
                onClick={() => handleSelectLang("id")}
                className={cn(
                  "relative z-10 flex h-full cursor-pointer items-center justify-center px-2.5 font-medium transition-colors sm:px-3 [@media(any-pointer:coarse)]:min-h-11 [@media(any-pointer:coarse)]:min-w-11",
                  lang === "id"
                    ? "font-semibold text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Bahasa Indonesia"
              >
                {lang === "id" && (
                  <motion.div
                    layoutId="activeLangPill"
                    className="absolute inset-0 rounded-full bg-foreground shadow-xs"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 500,
                            damping: 34,
                          }
                    }
                  />
                )}
                <LetterRoll text="ID" hoverTarget="parent" className="z-20" />
              </button>

              {/* Opsi EN */}
              <button
                type="button"
                lang="en"
                aria-label="EN — English"
                aria-pressed={lang === "en"}
                onClick={() => handleSelectLang("en")}
                className={cn(
                  "relative z-10 flex h-full cursor-pointer items-center justify-center px-2.5 font-medium transition-colors sm:px-3 [@media(any-pointer:coarse)]:min-h-11 [@media(any-pointer:coarse)]:min-w-11",
                  lang === "en"
                    ? "font-semibold text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="English"
              >
                {lang === "en" && (
                  <motion.div
                    layoutId="activeLangPill"
                    className="absolute inset-0 rounded-full bg-foreground shadow-xs"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 500,
                            damping: 34,
                          }
                    }
                  />
                )}
                <LetterRoll text="EN" hoverTarget="parent" className="z-20" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
