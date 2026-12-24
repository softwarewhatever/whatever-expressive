"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"
import { cn } from "whatever-expressive-core"
import { usePortalContainer } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  )
}

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 4,
  ...props
}: PreviewCardPrimitive.Popup.Props &
  Pick<
    PreviewCardPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  const container = usePortalContainer()
  return (
    <PreviewCardPrimitive.Portal
      container={container}
      data-slot="hover-card-portal"
    >
      <PreviewCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          data-surface="surface-container"
          className={cn(
            "z-50 w-72 motion-popup rounded-md bg-surface-container p-4 text-body-medium text-on-surface-variant shadow-elevation-2 outline-hidden",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
