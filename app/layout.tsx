import type { Metadata } from "next"
import { Fraunces, Geist_Mono, Inter, Pixelify_Sans } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/lib/language-context"
import { DynamicIslandNav } from "@/components/dynamic-island-nav"
import { PageTransition } from "@/components/page-transition"
import { cn } from "@/lib/utils"
import { siteUrl } from "@/lib/site-metadata"

import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  preload: false,
})

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixel",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        fraunces.variable,
        pixelifySans.variable
      )}
    >
      <body>
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <DynamicIslandNav />
            <PageTransition />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
