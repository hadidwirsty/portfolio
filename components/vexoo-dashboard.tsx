"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowRight, Download } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { profile, FRONTEND_STACK, subpages, ui } from "@/lib/cv-data"
import { useLanguage, useT } from "@/lib/language-context"
import { AsciiWaterReveal } from "@/components/ui/ascii-water-reveal"
import { GradientMotionBackground } from "@/components/ui/gradient-motion-background"
import { LetterRoll, ResponsiveLetterRoll } from "@/components/ui/letter-roll"
import { VexooLanguageToggle } from "@/components/vexoo-language-toggle"
import { ThemeSwitch } from "@/components/theme-switch"
import { AnimatedCardLabel } from "@/components/animated-card-label"
import { KineticHeading } from "@/components/kinetic-heading"
import {
  useDashboardIntro,
  DashboardIntroOverlay,
} from "@/components/dashboard-intro"

type HoveredCard =
  "about" | "portfolio" | "contact" | "stack" | "resume" | "greeting" | null

const WIB_TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
})

function DashboardHeaderTicker({
  lang,
  role,
  location,
  openToWorkText,
  openToWorkShortText,
}: {
  lang: "id" | "en"
  role: string
  location: string
  openToWorkText: string
  openToWorkShortText: string
}) {
  const [timeString, setTimeString] = React.useState("")
  const [tickerIndex, setTickerIndex] = React.useState(0)

  React.useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    const scheduleNextTick = () => {
      const now = new Date()
      setTimeString(WIB_TIME_FORMATTER.format(now))
      const msUntilNextMinute =
        (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50
      timeoutId = setTimeout(
        scheduleNextTick,
        Math.max(1000, msUntilNextMinute)
      )
    }
    scheduleNextTick()
    return () => clearTimeout(timeoutId)
  }, [])

  React.useEffect(() => {
    const tickerInterval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % 3)
    }, 3800)
    return () => clearInterval(tickerInterval)
  }, [])

  const locationDesktop = `${location} • ${timeString || "14:00"} GMT+7`
  const locationMobile = `${location.split(",")[0].trim()} • ${timeString || "14:00"}`

  return (
    <div className="relative flex h-7 items-center justify-center justify-self-center overflow-hidden md:h-8 [@media(any-pointer:coarse)]:max-[384px]:col-span-full [@media(any-pointer:coarse)]:max-[384px]:row-start-2">
      <AnimatePresence mode="wait">
        {tickerIndex === 0 && (
          <motion.div
            key="ticker-role"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex items-center justify-center text-xs font-medium whitespace-nowrap text-muted-foreground md:text-sm"
          >
            <LetterRoll
              key={`role-${lang}`}
              text={role}
              direction="up"
              stagger={0.65}
              duration={0.4}
              isRolled={true}
              className="text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground md:text-sm"
            />
          </motion.div>
        )}

        {tickerIndex === 1 && (
          <motion.div
            key="ticker-loc"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex items-center justify-center text-xs font-medium whitespace-nowrap text-muted-foreground md:text-sm"
          >
            <div className="sm:hidden">
              <LetterRoll
                key={`loc-mob-${timeString}`}
                text={locationMobile}
                direction="up"
                stagger={0.65}
                duration={0.4}
                isRolled={true}
                className="text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground md:text-sm"
              />
            </div>
            <div className="hidden sm:block">
              <LetterRoll
                key={`loc-desk-${timeString}`}
                text={locationDesktop}
                direction="up"
                stagger={0.65}
                duration={0.4}
                isRolled={true}
                className="text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground md:text-sm"
              />
            </div>
          </motion.div>
        )}

        {tickerIndex === 2 && (
          <motion.div
            key="ticker-badge"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <div className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-border/50 bg-card/8 px-2.5 py-0.5 font-pixel text-sm font-semibold tracking-wider text-muted-foreground shadow-2xs backdrop-blur-[10px] transition-all duration-300 select-none hover:border-border hover:bg-card/2 hover:text-foreground sm:gap-2 sm:px-3 sm:py-1">
              <GradientMotionBackground
                seed={77}
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-transparent transition-opacity duration-500 group-hover:opacity-25 dark:bg-transparent"
              />
              <span className="relative z-10 flex size-2 shrink-0 items-center justify-center">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500 sm:size-2" />
              </span>
              <ResponsiveLetterRoll
                mobileText={openToWorkShortText}
                desktopText={openToWorkText}
                langKey={lang}
                direction="up"
                stagger={0.65}
                duration={0.4}
                hoverTarget="parent"
                className="relative z-10 font-pixel text-xs font-semibold tracking-wider text-muted-foreground transition-colors group-hover:text-foreground md:text-sm"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function VexooDashboard() {
  const router = useRouter()
  const { lang } = useLanguage()
  const { phase, isIntroActive, getCardMotionProps } = useDashboardIntro()

  const role = useT(profile.role)
  const location = useT(profile.location)
  const cvFile = useT(profile.cvFile)
  const downloadCvText = useT(ui.downloadCv)
  const viewStackText = useT(ui.viewStack)
  const copyrightNotice = useT(ui.copyrightNotice)
  const openToWorkText = useT(ui.openToWork)
  const openToWorkShortText = useT(ui.openToWorkShort)

  const [hoveredCard, setHoveredCard] = React.useState<HoveredCard>(null)

  const getKineticText = () => {
    switch (hoveredCard) {
      case "about":
        return lang === "id" ? subpages.about.title.id : subpages.about.title.en
      case "portfolio":
        return lang === "id"
          ? subpages.portfolio.title.id
          : subpages.portfolio.title.en
      case "contact":
        return lang === "id"
          ? subpages.contact.title.id
          : subpages.contact.title.en
      case "stack":
        return lang === "id" ? subpages.stack.title.id : subpages.stack.title.en
      case "resume":
        return downloadCvText
      case "greeting":
        return lang === "id" ? "Halo 👋" : "Hi 👋"
      default:
        return "Hadidwirsty"
    }
  }

  const hoverProps = (card: Exclude<HoveredCard, null>) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== "touch") setHoveredCard(card)
    },
    onPointerLeave: () => setHoveredCard(null),
    onPointerCancel: () => setHoveredCard(null),
  })

  const prefetchStack = () => router.prefetch("/stack")

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-x-hidden bg-background p-3.5 font-sans text-foreground select-none md:p-6 lg:p-5 xl:p-6">
      <DashboardIntroOverlay phase={phase} />

      <AsciiWaterReveal
        fontSize={12}
        density={1.05}
        damping={0.96}
        velocity={0.48}
        maxOpacity={0.25}
      />

      <motion.header
        initial={isIntroActive ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
        animate={
          isIntroActive
            ? phase === "phaseC" || phase === "phaseD"
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: -8 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-20 grid h-10 shrink-0 grid-cols-[auto_1fr_auto] grid-rows-1 items-center gap-1.5 font-sans text-xs tracking-tight sm:gap-3 md:h-12 md:grid-cols-[1fr_auto_1fr] md:gap-4 md:text-sm [@media(any-pointer:coarse)]:max-[384px]:h-auto [@media(any-pointer:coarse)]:max-[384px]:grid-rows-none"
      >
        {/* Left: Logo */}
        <div className="flex shrink-0 items-center justify-self-start">
          <Link
            href="/"
            className="inline-flex items-center"
            title={profile.name}
          >
            <Image
              src="/images/logo-white.png"
              alt="Hadidwirsty"
              width={200}
              height={26}
              sizes="(max-width: 640px) 130px, 200px"
              className="hidden h-3.75 w-auto object-contain sm:h-5 lg:h-6.5 dark:block"
            />
            <Image
              src="/images/logo-black.png"
              alt="Hadidwirsty"
              width={200}
              height={26}
              sizes="(max-width: 640px) 130px, 200px"
              className="block h-3.75 w-auto object-contain sm:h-5 lg:h-6.5 dark:hidden"
            />
          </Link>
        </div>

        {/* Center: Ticker */}
        <DashboardHeaderTicker
          lang={lang}
          role={role}
          location={location}
          openToWorkText={openToWorkText}
          openToWorkShortText={openToWorkShortText}
        />

        {/* Right: Controls */}
        <div className="col-start-3 row-start-1 flex shrink-0 items-center gap-1.5 justify-self-end sm:gap-2.5 md:gap-4 lg:gap-5">
          <VexooLanguageToggle />
          <ThemeSwitch />
        </div>
      </motion.header>

      <main className="relative z-10 flex min-h-0 flex-1 flex-col py-1.5 md:py-2 lg:pt-2 lg:pb-0">
        <div className="relative flex min-h-0 w-full flex-1 flex-col">
          <motion.div
            initial={isIntroActive ? { opacity: 0 } : { opacity: 1 }}
            animate={
              isIntroActive && phase === "phaseA"
                ? { opacity: 0 }
                : { opacity: 1 }
            }
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <KineticHeading
              text={getKineticText()}
              motionKey={hoveredCard || "default"}
            />
          </motion.div>

          <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col gap-2.5 md:grid md:grid-rows-[1.1fr_1.9fr] md:gap-3.5 lg:grid-rows-2 xl:gap-4">
            <div className="flex min-h-0 flex-1 flex-col gap-2.5 md:grid md:h-full md:grid-cols-2 md:grid-rows-1 md:gap-3.5 lg:col-span-12 lg:grid-cols-12 lg:gap-4">
              {/* Card About (1) */}
              <motion.div
                {...getCardMotionProps(0)}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.985 }}
                className="min-h-0 flex-1 md:col-span-1 md:h-full lg:col-span-3"
              >
                <Link
                  href="/about"
                  {...hoverProps("about")}
                  className="group relative flex h-full min-h-24 w-full cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-border/50 bg-card/8 p-4 shadow-xs backdrop-blur-[10px] transition-all duration-500 hover:border-border hover:bg-card/2 hover:shadow-2xl hover:shadow-black/15 sm:rounded-3xl sm:p-5 dark:hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)]"
                >
                  <GradientMotionBackground
                    seed={11}
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-transparent transition-opacity duration-500 group-hover:opacity-25 dark:bg-transparent"
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <AnimatedCardLabel
                      idText={subpages.about.title.id}
                      enText={subpages.about.title.en}
                      isHovered={hoveredCard === "about"}
                    />
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </motion.div>

              {/* Card Portfolio (2) */}
              <motion.div
                {...getCardMotionProps(1)}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.985 }}
                className="min-h-0 flex-1 md:col-span-1 md:h-full lg:col-span-9"
              >
                <Link
                  href="/portfolio"
                  {...hoverProps("portfolio")}
                  className="group relative flex h-full min-h-24 w-full cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-border/50 bg-card/8 p-4 shadow-xs backdrop-blur-[10px] transition-all duration-500 hover:border-border hover:bg-card/2 hover:shadow-2xl hover:shadow-black/15 sm:rounded-3xl sm:p-5 dark:hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)]"
                >
                  <GradientMotionBackground
                    seed={22}
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-transparent transition-opacity duration-500 group-hover:opacity-25 dark:bg-transparent"
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <AnimatedCardLabel
                      idText={subpages.portfolio.title.id}
                      enText={subpages.portfolio.title.en}
                      isHovered={hoveredCard === "portfolio"}
                    />
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </motion.div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-2.5 md:grid md:h-full md:grid-rows-[1.05fr_0.95fr] md:gap-3.5 lg:col-span-12 lg:row-span-1 lg:grid lg:grid-cols-12 lg:grid-rows-1 lg:gap-4">
              <div className="grid min-h-0 flex-1 grid-cols-2 gap-2.5 md:flex md:h-full md:flex-row md:gap-3.5 lg:col-span-9 lg:gap-4">
                {/* Card Contact (3) */}
                <motion.div
                  {...getCardMotionProps(2)}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.985 }}
                  className="col-span-1 h-full min-h-0 md:h-full md:flex-1"
                >
                  <Link
                    href="/contact"
                    {...hoverProps("contact")}
                    className="group relative flex h-full w-full cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-border/50 bg-card/8 p-4 shadow-xs backdrop-blur-[10px] transition-all duration-500 hover:border-border hover:bg-card/2 hover:shadow-2xl hover:shadow-black/15 sm:rounded-3xl sm:p-5 dark:hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)]"
                  >
                    <GradientMotionBackground
                      seed={33}
                      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-transparent transition-opacity duration-500 group-hover:opacity-25 dark:bg-transparent"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <AnimatedCardLabel
                        idText={subpages.contact.title.id}
                        enText={subpages.contact.title.en}
                        isHovered={hoveredCard === "contact"}
                      />
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5"
                      />
                    </div>
                  </Link>
                </motion.div>

                {/* Card Avatar Profile (4) */}
                <motion.div
                  {...getCardMotionProps(3)}
                  {...hoverProps("greeting")}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.985 }}
                  className="group relative col-span-1 h-full min-h-0 overflow-hidden rounded-xl border border-border/50 bg-card/8 p-2 shadow-xs backdrop-blur-[10px] transition-all duration-500 hover:border-border hover:bg-card/2 hover:shadow-2xl hover:shadow-black/15 sm:rounded-3xl sm:p-3 md:aspect-square md:h-full md:w-auto md:shrink-0 dark:hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)]"
                >
                  <GradientMotionBackground
                    seed={44}
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-transparent transition-opacity duration-500 group-hover:opacity-25 dark:bg-transparent"
                  />
                  <div className="relative z-10 flex h-full w-full items-end justify-center">
                    <Image
                      src="/images/pixel-art-sticker/pixel-art-business-avatar-sticker.png"
                      alt={profile.name}
                      width={512}
                      height={512}
                      priority
                      quality={95}
                      className="h-full w-auto max-w-full object-contain object-bottom transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </motion.div>
              </div>

              <div className="grid min-h-0 flex-[0.85] grid-cols-2 gap-2.5 md:h-full md:grid-rows-1 md:gap-3.5 lg:col-span-3 lg:flex lg:h-full lg:flex-col lg:gap-4">
                {/* Card Stack (5) */}
                <motion.div
                  {...getCardMotionProps(4)}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.985 }}
                  className="col-span-1 h-full min-h-0 lg:h-auto lg:flex-1"
                >
                  <Link
                    href="/stack"
                    prefetch={false}
                    onMouseEnter={prefetchStack}
                    onFocus={prefetchStack}
                    onPointerDown={(event) => {
                      if (event.isPrimary && event.button === 0) prefetchStack()
                    }}
                    {...hoverProps("stack")}
                    className="group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-border/50 bg-card/8 p-4 shadow-xs backdrop-blur-[10px] transition-all duration-500 hover:border-border hover:bg-card/2 hover:shadow-2xl hover:shadow-black/15 sm:rounded-3xl sm:p-5 lg:p-3.5 xl:p-4 dark:hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)]"
                    title={viewStackText}
                  >
                    <GradientMotionBackground
                      seed={55}
                      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-transparent transition-opacity duration-500 group-hover:opacity-25 dark:bg-transparent"
                    />

                    <div className="relative z-10 my-auto flex w-full flex-1 items-center justify-start overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-1">
                      <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                          repeat: Infinity,
                          ease: "linear",
                          duration: 20,
                        }}
                        className="flex w-max shrink-0 items-center"
                      >
                        {/* Track 1 */}
                        <div className="flex shrink-0 items-center gap-2 pr-2 sm:gap-2.5 sm:pr-2.5 md:gap-3.5 md:pr-3.5 lg:gap-2.5 lg:pr-2.5 xl:gap-3 xl:pr-3 2xl:gap-4 2xl:pr-4">
                          {FRONTEND_STACK.map((item) => (
                            <div
                              key={`t1-${item.name}`}
                              className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-foreground/5 p-2 shadow-xs transition-transform duration-200 hover:scale-120 sm:size-11 sm:rounded-xl md:size-14 md:p-2.5 lg:size-10 lg:rounded-xl lg:p-2 xl:size-11 xl:p-2 2xl:size-15 2xl:rounded-2xl 2xl:p-3"
                              title={item.name}
                            >
                              <Image
                                src={item.src}
                                alt={item.name}
                                width={48}
                                height={48}
                                sizes="32px"
                                unoptimized={item.src.endsWith(".svg")}
                                className="size-6 object-contain sm:size-7 md:size-8 lg:size-6 xl:size-7 2xl:size-8"
                              />
                            </div>
                          ))}
                        </div>

                        {/* Track 2 (Seamless clone) */}
                        <div
                          className="flex shrink-0 items-center gap-2 pr-2 sm:gap-2.5 sm:pr-2.5 md:gap-3.5 md:pr-3.5 lg:gap-2.5 lg:pr-2.5 xl:gap-3 xl:pr-3 2xl:gap-4 2xl:pr-4"
                          aria-hidden="true"
                        >
                          {FRONTEND_STACK.map((item) => (
                            <div
                              key={`t2-${item.name}`}
                              className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-foreground/5 p-2 shadow-xs transition-transform duration-200 hover:scale-120 sm:size-11 sm:rounded-xl md:size-14 md:p-2.5 lg:size-10 lg:rounded-xl lg:p-2 xl:size-11 xl:p-2 2xl:size-15 2xl:rounded-2xl 2xl:p-3"
                              title={item.name}
                            >
                              <Image
                                src={item.src}
                                alt={item.name}
                                width={48}
                                height={48}
                                sizes="32px"
                                unoptimized={item.src.endsWith(".svg")}
                                className="size-6 object-contain sm:size-7 md:size-8 lg:size-6 xl:size-7 2xl:size-8"
                              />
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <AnimatedCardLabel
                        idText={subpages.stack.title.id}
                        enText={subpages.stack.title.en}
                        isHovered={hoveredCard === "stack"}
                      />
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5"
                      />
                    </div>
                  </Link>
                </motion.div>

                {/* CV download card */}
                <motion.div
                  {...getCardMotionProps(5)}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.985 }}
                  className="col-span-1 h-full min-h-0 lg:h-auto lg:flex-1"
                >
                  <a
                    href={cvFile}
                    download
                    {...hoverProps("resume")}
                    className="group relative flex h-full w-full cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-border/50 bg-card/8 p-4 shadow-xs backdrop-blur-[10px] transition-all duration-500 hover:border-border hover:bg-card/2 hover:shadow-2xl hover:shadow-black/15 max-[359px]:px-2 sm:rounded-3xl sm:p-5 dark:hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)]"
                    aria-label={downloadCvText}
                  >
                    <GradientMotionBackground
                      seed={66}
                      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] bg-transparent transition-opacity duration-500 group-hover:opacity-25 dark:bg-transparent"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <AnimatedCardLabel
                        idText={ui.downloadCv.id}
                        enText={ui.downloadCv.en}
                        isHovered={hoveredCard === "resume"}
                      />
                      <Download
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5"
                      />
                    </div>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <motion.footer
        initial={isIntroActive ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
        animate={
          isIntroActive
            ? phase === "phaseC" || phase === "phaseD"
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 8 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-20 mt-2 flex shrink-0 flex-col items-center justify-between gap-1.5 font-sans text-xs text-muted-foreground/60 sm:mt-3 md:text-sm lg:mt-4 lg:flex-row"
      >
        <div>
          © {new Date().getFullYear()} {profile.name}. {copyrightNotice}
        </div>
        <div className="flex items-center gap-1">
          <span>{lang === "id" ? "Terinspirasi dari" : "Inspired by"}</span>
          <a
            href="https://vexoo.framer.website/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground/80 underline decoration-border/60 underline-offset-3 transition-colors hover:text-foreground hover:decoration-foreground"
          >
            Vexoo
          </a>
          <span>Framer Template</span>
        </div>
      </motion.footer>
    </div>
  )
}
