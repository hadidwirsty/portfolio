"use client"

import Image from "next/image"
import { Popover } from "@base-ui/react/popover"

import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function AvatarGreeting({
  src,
  className,
  popupClassName,
  eager = false,
}: {
  src: string
  className: string
  popupClassName?: string
  eager?: boolean
}) {
  const { lang } = useLanguage()

  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={0}
        closeDelay={75}
        aria-label={lang === "id" ? "Sapa Hadid" : "Say hi to Hadid"}
        className={cn(
          "group/avatar relative shrink-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className
        )}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes="96px"
          loading={eager ? "eager" : "lazy"}
          className="pointer-events-none object-contain [image-rendering:pixelated] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-aria-expanded/avatar:scale-105"
        />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="top" sideOffset={8} className="z-50">
          <Popover.Popup
            initialFocus={false}
            finalFocus={false}
            className={cn(
              "sticker-tooltip whitespace-nowrap transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
              popupClassName
            )}
          >
            <Popover.Title>
              {lang === "id" ? "Halo" : "Hi"}{" "}
              <span
                aria-hidden="true"
                className="animate-wave-hand select-none"
              >
                👋
              </span>
            </Popover.Title>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
