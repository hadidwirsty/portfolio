"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Transition,
} from "framer-motion"
import {
  Home,
  User,
  FolderGit2,
  Mail,
  Layers,
  MoreHorizontal,
  X,
} from "lucide-react"

import { LetterRoll } from "@/components/ui/letter-roll"
import { nav, subpages } from "@/lib/cv-data"
import { useLanguage, useT } from "@/lib/language-context"

const ALLOWED_PATHS = ["/about", "/contact", "/portfolio", "/stack"]
const SCROLL_CHANGE_DISTANCE = 24
const MotionLink = motion.create(Link)

const SMOOTH_SPRING: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 34,
  mass: 0.75,
}

const REDUCED_TRANSITION: Transition = {
  duration: 0,
}

const CONTENT_FADE: Transition = { duration: 0.16, ease: "easeOut" }
const TAP_FEEDBACK =
  "motion-safe:transition-[background-color,color,scale] motion-safe:duration-150 motion-safe:active:scale-[0.97]"

export function DynamicIslandNav() {
  const pathname = usePathname()
  const { lang } = useLanguage()
  const navigationLabel =
    lang === "id" ? "Navigasi Dynamic Island" : "Dynamic Island Navigation"
  const openMenuLabel =
    lang === "id" ? "Buka menu navigasi" : "Open navigation menu"
  const closeMenuLabel =
    lang === "id" ? "Tutup menu navigasi" : "Close navigation menu"
  const shouldReduceMotion = useReducedMotion() ?? false
  const activeTransition = shouldReduceMotion
    ? REDUCED_TRANSITION
    : SMOOTH_SPRING
  const contentTransition = shouldReduceMotion
    ? REDUCED_TRANSITION
    : CONTENT_FADE

  const homeLabel = useT(nav.home)
  const aboutLabel = useT(subpages.about.title)
  const portfolioLabel = useT(subpages.portfolio.title)
  const contactLabel = useT(subpages.contact.title)
  const stackLabel = useT(subpages.stack.title)

  const [isScrollCompact, setIsScrollCompact] = React.useState(false)
  const [isDesktopHovered, setIsDesktopHovered] = React.useState(false)
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [hoveredItemKey, setHoveredItemKey] = React.useState<string | null>(
    null
  )
  const [isFooterVisible, setIsFooterVisible] = React.useState(false)

  const navRef = React.useRef<HTMLElement>(null)
  const mobileOpenerRef = React.useRef<HTMLButtonElement>(null)
  const mobileCloseRef = React.useRef<HTMLButtonElement>(null)
  const desktopCurrentLinkRef = React.useRef<HTMLAnchorElement>(null)
  const desktopMoreRef = React.useRef<HTMLButtonElement>(null)
  const restoreDesktopFocus = React.useRef(false)
  const restoreMobileFocus = React.useRef(false)

  const isAllowed = React.useMemo(() => {
    if (!pathname) return false
    return ALLOWED_PATHS.some(
      (path) => pathname === path || pathname.startsWith(path + "/")
    )
  }, [pathname])

  const navItems = React.useMemo(
    () => [
      { key: "home", href: "/", label: homeLabel, icon: Home },
      { key: "about", href: "/about", label: aboutLabel, icon: User },
      {
        key: "portfolio",
        href: "/portfolio",
        label: portfolioLabel,
        icon: FolderGit2,
      },
      { key: "contact", href: "/contact", label: contactLabel, icon: Mail },
      { key: "stack", href: "/stack", label: stackLabel, icon: Layers },
    ],
    [homeLabel, aboutLabel, portfolioLabel, contactLabel, stackLabel]
  )

  const isCurrentRoute = React.useCallback(
    (href: string) => {
      if (!pathname) return false
      if (href === "/") return pathname === "/"
      return pathname === href || pathname.startsWith(href + "/")
    },
    [pathname]
  )

  const activeItem = React.useMemo(() => {
    return navItems.find((item) => isCurrentRoute(item.href)) || navItems[0]
  }, [navItems, isCurrentRoute])

  React.useEffect(() => {
    if (!isAllowed) return

    let lastScrollY = window.scrollY
    let distance = 0
    let scrollRaf: number | null = null

    const handleScroll = () => {
      if (scrollRaf !== null) return
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = null
        const scrollY = Math.max(0, window.scrollY)
        const delta = scrollY - lastScrollY
        lastScrollY = scrollY

        if (scrollY <= 90) {
          distance = 0
          setIsScrollCompact(false)
          return
        }

        if (delta === 0) return
        distance =
          delta > 0
            ? Math.max(0, distance) + delta
            : Math.min(0, distance) + delta
        if (Math.abs(distance) < SCROLL_CHANGE_DISTANCE) return

        setIsScrollCompact(distance > 0)
        if (distance > 0) {
          setIsMobileMenuOpen(false)
          setIsDesktopMenuOpen(false)
        }
        distance = 0
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf)
    }
  }, [isAllowed, pathname])

  React.useEffect(() => {
    if (!isAllowed) return

    const checkFooter = () => {
      const footer = document.querySelector('footer[role="contentinfo"]')
      if (!footer) return null

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          setIsFooterVisible(Boolean(entry?.isIntersecting))
        },
        {
          root: null,
          threshold: 0.05,
          rootMargin: "0px",
        }
      )

      observer.observe(footer)
      return observer
    }

    let observer = checkFooter()
    const timer = setTimeout(() => {
      if (!observer) observer = checkFooter()
    }, 150)

    return () => {
      clearTimeout(timer)
      if (observer) observer.disconnect()
    }
  }, [isAllowed, pathname])

  const [prevPathname, setPrevPathname] = React.useState(pathname)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setIsMobileMenuOpen(false)
    setIsDesktopMenuOpen(false)
    setIsDesktopHovered(false)
    setHoveredItemKey(null)
  }

  const closeMobileMenu = React.useCallback(() => {
    restoreMobileFocus.current = true
    setIsMobileMenuOpen(false)
  }, [])

  const mobileMenuVisible = isMobileMenuOpen && !isFooterVisible
  const isDesktopExpanded =
    !isScrollCompact || isDesktopHovered || isDesktopMenuOpen

  React.useEffect(() => {
    if (mobileMenuVisible) {
      mobileCloseRef.current?.focus({ preventScroll: true })
    } else if (restoreMobileFocus.current) {
      restoreMobileFocus.current = false
      mobileOpenerRef.current?.focus({ preventScroll: true })
    }
  }, [mobileMenuVisible])

  React.useEffect(() => {
    if (isDesktopMenuOpen) {
      desktopCurrentLinkRef.current?.focus({ preventScroll: true })
    } else if (restoreDesktopFocus.current) {
      restoreDesktopFocus.current = false
      const target = isDesktopExpanded
        ? desktopCurrentLinkRef.current
        : desktopMoreRef.current
      target?.focus({ preventScroll: true })
    }
  }, [isDesktopExpanded, isDesktopMenuOpen])

  React.useEffect(() => {
    if (!mobileMenuVisible && !isDesktopMenuOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      if (mobileMenuVisible) closeMobileMenu()
      if (isDesktopMenuOpen) {
        // Escape can close the menu while focus is elsewhere on the page.
        restoreDesktopFocus.current =
          navRef.current?.contains(document.activeElement) ?? false
        setIsDesktopMenuOpen(false)
      }
    }
    const handleOutsidePress = (event: PointerEvent) => {
      if (
        isDesktopMenuOpen &&
        !navRef.current?.contains(event.target as Node)
      ) {
        setIsDesktopMenuOpen(false)
      }
    }

    document.addEventListener("keydown", handleEscape)
    document.addEventListener("pointerdown", handleOutsidePress)
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.removeEventListener("pointerdown", handleOutsidePress)
    }
  }, [closeMobileMenu, isDesktopMenuOpen, mobileMenuVisible])

  if (!isAllowed) return null

  const ActiveIcon = activeItem.icon
  const openMobileMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    mobileOpenerRef.current = event.currentTarget
    setIsMobileMenuOpen(true)
  }

  return (
    <>
      <AnimatePresence>
        {mobileMenuVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={contentTransition}
            onClick={closeMobileMenu}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs sm:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.nav
        role="navigation"
        aria-label={navigationLabel}
        inert={isFooterVisible}
        layoutRoot
        initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{
          opacity: isFooterVisible ? 0 : 1,
          y: isFooterVisible && !shouldReduceMotion ? -16 : 0,
          pointerEvents: isFooterVisible ? "none" : "auto",
        }}
        transition={activeTransition}
        className="fixed top-3 left-1/2 z-50 -translate-x-1/2 font-sans select-none sm:hidden"
      >
        <motion.div
          layout={!shouldReduceMotion}
          transition={activeTransition}
          style={{ borderRadius: 24 }}
          className="relative overflow-hidden bg-neutral-950/95 text-neutral-300 shadow-2xl shadow-black/60 backdrop-blur-md dark:bg-card/95 dark:text-neutral-200 dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.7)]"
        >
          <motion.div
            inert={mobileMenuVisible}
            layout={shouldReduceMotion ? false : "position"}
            initial={false}
            animate={{ opacity: mobileMenuVisible ? 0 : 1 }}
            transition={{
              opacity: contentTransition,
              layout: activeTransition,
            }}
            className={`flex w-max items-center gap-1.5 p-1.5 ${mobileMenuVisible ? "absolute top-0 left-1/2 -translate-x-1/2" : "relative"}`}
          >
            <button
              type="button"
              onClick={openMobileMenu}
              aria-expanded={mobileMenuVisible}
              className={`inline-flex items-center gap-2 rounded-full bg-neutral-800/90 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-tight text-white shadow-xs transition-colors hover:bg-neutral-700/90 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none focus-visible:ring-inset dark:bg-neutral-700/80 dark:hover:bg-neutral-600/80 ${TAP_FEEDBACK}`}
            >
              <ActiveIcon className="size-4 shrink-0 text-white" />
              <LetterRoll text={activeItem.label} hoverTarget="parent" />
            </button>

            <button
              type="button"
              onClick={openMobileMenu}
              aria-label={openMenuLabel}
              aria-expanded={mobileMenuVisible}
              title={openMenuLabel}
              className={`inline-flex size-7 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none focus-visible:ring-inset dark:text-neutral-400 dark:hover:text-white ${TAP_FEEDBACK}`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-3.5"
                aria-hidden="true"
              >
                <line x1="3" y1="5.5" x2="13" y2="5.5" />
                <line x1="3" y1="10.5" x2="13" y2="10.5" />
              </svg>
            </button>
          </motion.div>
          <motion.div
            inert={!mobileMenuVisible}
            layout={shouldReduceMotion ? false : "position"}
            initial={false}
            animate={{ opacity: mobileMenuVisible ? 1 : 0 }}
            transition={{
              opacity: contentTransition,
              layout: activeTransition,
            }}
            className={`max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-sm overflow-y-auto overscroll-contain p-4 ${mobileMenuVisible ? "relative" : "absolute top-0 left-1/2 -translate-x-1/2"}`}
          >
            <div className="flex items-center justify-end pb-2.5">
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label={closeMenuLabel}
                title={closeMenuLabel}
                className={`inline-flex size-8 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none focus-visible:ring-inset dark:text-neutral-400 dark:hover:text-white ${TAP_FEEDBACK}`}
              >
                <X className="size-4.5" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = isCurrentRoute(item.href)
                const Icon = item.icon

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3.5 rounded-2xl px-4 py-3 font-mono text-sm transition-colors focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none focus-visible:ring-inset ${
                      isActive
                        ? "bg-neutral-800 font-semibold text-white shadow-xs dark:bg-neutral-700/80"
                        : "text-neutral-400 hover:bg-white/5 hover:text-white dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="size-4.5 shrink-0" />
                    <LetterRoll text={item.label} hoverTarget="parent" />
                  </Link>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      </motion.nav>

      <motion.nav
        ref={navRef}
        role="navigation"
        aria-label={navigationLabel}
        inert={isFooterVisible}
        layoutRoot
        initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{
          opacity: isFooterVisible ? 0 : 1,
          y: isFooterVisible && !shouldReduceMotion ? -16 : 0,
          pointerEvents: isFooterVisible ? "none" : "auto",
        }}
        transition={activeTransition}
        onHoverStart={() => setIsDesktopHovered(true)}
        onHoverEnd={() => {
          setIsDesktopHovered(false)
          setHoveredItemKey(null)
        }}
        className="fixed top-3 left-1/2 z-50 hidden -translate-x-1/2 font-sans select-none sm:top-3.5 sm:flex md:top-4"
      >
        <motion.div
          layout={!shouldReduceMotion}
          transition={activeTransition}
          style={{ borderRadius: 26 }}
          className="relative flex items-center justify-center overflow-hidden bg-neutral-950/95 p-2 text-neutral-300 shadow-2xl shadow-black/50 backdrop-blur-md transition-colors duration-200 sm:h-13 sm:p-2 dark:bg-card/90 dark:text-neutral-200 dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.7)]"
        >
          <motion.div
            inert={!isDesktopExpanded}
            layout={shouldReduceMotion ? false : "position"}
            initial={false}
            animate={{ opacity: isDesktopExpanded ? 1 : 0 }}
            transition={{
              opacity: contentTransition,
              layout: activeTransition,
            }}
            className={`flex w-max items-center gap-1 sm:gap-1.5 ${isDesktopExpanded ? "relative" : "absolute left-1/2 -translate-x-1/2"}`}
          >
            {navItems.map((item) => {
              const isActive = isCurrentRoute(item.href)
              const isHovered = hoveredItemKey === item.key
              const showLabel = hoveredItemKey !== null ? isHovered : isActive
              const isHighlighted =
                hoveredItemKey !== null ? isHovered : isActive

              const Icon = item.icon

              return (
                <MotionLink
                  key={item.key}
                  href={item.href}
                  ref={isActive ? desktopCurrentLinkRef : undefined}
                  layout={shouldReduceMotion ? false : "position"}
                  transition={{ layout: activeTransition }}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  onHoverStart={() => setHoveredItemKey(item.key)}
                  onClick={() => setIsDesktopMenuOpen(false)}
                  className={`relative inline-flex h-9 items-center justify-center rounded-full font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none sm:h-10 ${
                    showLabel
                      ? "px-3.5 text-xs font-semibold text-white sm:px-4 sm:text-[13px]"
                      : "size-9 text-neutral-400 hover:text-neutral-200 sm:size-10 dark:text-neutral-400 dark:hover:text-white"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion
                          ? undefined
                          : "desktop-active-indicator"
                      }
                      transition={activeTransition}
                      className="absolute inset-0 -z-10 rounded-full bg-neutral-800 shadow-xs dark:bg-neutral-700/80"
                    />
                  )}

                  <Icon className="size-4.5 shrink-0 sm:size-5" />

                  {showLabel && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={contentTransition}
                      className="ml-2 font-mono tracking-tight whitespace-nowrap"
                    >
                      <LetterRoll text={item.label} isRolled={isHovered} />
                    </motion.span>
                  )}
                </MotionLink>
              )
            })}
          </motion.div>
          <motion.div
            inert={isDesktopExpanded}
            layout={shouldReduceMotion ? false : "position"}
            initial={false}
            animate={{ opacity: isDesktopExpanded ? 0 : 1 }}
            transition={{
              opacity: contentTransition,
              layout: activeTransition,
            }}
            className={`flex w-max items-center gap-1 ${isDesktopExpanded ? "absolute left-1/2 -translate-x-1/2" : "relative"}`}
          >
            <Link
              href={activeItem.href}
              aria-current="page"
              title={activeItem.label}
              className={`inline-flex h-9 items-center gap-2 rounded-full bg-neutral-800/90 px-3.5 font-mono text-xs font-semibold tracking-tight text-white shadow-xs transition-colors hover:bg-neutral-700/90 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none sm:h-10 sm:px-4 sm:text-[13px] dark:bg-neutral-700/80 dark:hover:bg-neutral-600/80 ${TAP_FEEDBACK}`}
            >
              <ActiveIcon className="size-4.5 shrink-0 text-white sm:size-5" />
              <LetterRoll text={activeItem.label} hoverTarget="parent" />
            </Link>

            <button
              ref={desktopMoreRef}
              type="button"
              onClick={() => setIsDesktopMenuOpen(true)}
              aria-expanded={isDesktopExpanded}
              aria-label={openMenuLabel}
              title={openMenuLabel}
              className={`inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none sm:size-10 dark:text-neutral-400 dark:hover:text-white ${TAP_FEEDBACK}`}
            >
              <MoreHorizontal className="size-4.5 sm:size-5" />
            </button>
          </motion.div>
        </motion.div>
      </motion.nav>
    </>
  )
}
