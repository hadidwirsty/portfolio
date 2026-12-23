"use client"

import { useEffect } from "react"
import { useT } from "@/lib/language-context"
import type { Bi } from "@/lib/cv-data"

export function LocalizedPageTitle({ title }: { title: Bi }) {
  const localizedTitle = useT(title)

  useEffect(() => {
    const syncTitle = () => {
      if (document.title !== localizedTitle) {
        document.title = localizedTitle
      }
    }

    syncTitle()
    // Next.js can stream the server title after the page has hydrated.
    const observer = new MutationObserver(syncTitle)
    observer.observe(document.head, {
      characterData: true,
      childList: true,
      subtree: true,
    })

    return () => observer.disconnect()
  }, [localizedTitle])

  return null
}
