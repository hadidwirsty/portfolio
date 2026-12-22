"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { Switch } from "@/components/ui/switch"
import { useLanguage } from "@/lib/language-context"
import { changeTheme } from "@/lib/theme-transition"
import { cn } from "@/lib/utils"

const emptySubscribe = () => () => {}

function useMounted() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

interface ThemeSwitchProps {
  className?: string
}

export function ThemeSwitch({ className }: ThemeSwitchProps) {
  const { lang } = useLanguage()
  const themeLabel = lang === "id" ? "Tema gelap" : "Dark mode"
  const mounted = useMounted()
  const { resolvedTheme, setTheme } = useTheme()
  const [pending, setPending] = React.useState<{
    from?: string
    value: boolean
  } | null>(null)

  const checked =
    pending && pending.from === resolvedTheme
      ? pending.value
      : resolvedTheme === "dark"

  return (
    <div className="grid place-items-center any-pointer-coarse:size-11">
      {mounted ? (
        <Switch
          checked={checked}
          onCheckedChange={(next) => {
            setPending({ from: resolvedTheme, value: next })
            changeTheme(next ? "dark" : "light", setTheme)
          }}
          size="sm"
          aria-label={themeLabel}
          title={themeLabel}
          className={cn(
            "any-pointer-coarse:after:inset-auto any-pointer-coarse:after:top-1/2 any-pointer-coarse:after:left-1/2 any-pointer-coarse:after:size-11 any-pointer-coarse:after:-translate-1/2",
            className
          )}
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-3.5 w-6 rounded-full bg-input/80"
        />
      )}
    </div>
  )
}
