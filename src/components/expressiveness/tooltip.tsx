"use client"

import type * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "whatever-expressive-core"
import { usePortalContainer } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

function TooltipProvider({
  delay = 500,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  const container = usePortalContainer()
  return (
    <TooltipPrimitive.Portal container={container}>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "z-50 inline-flex min-h-6 w-fit max-w-xs motion-popup items-center gap-1.5 rounded-xs bg-inverse-surface px-2 py-1 text-body-small text-inverse-on-surface has-data-[slot=kbd]:pr-1 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:bg-inverse-on-surface/20 **:data-[slot=kbd]:text-inverse-on-surface",
            className
          )}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

/*
 * M3 rich tooltip (Compose RichTooltipTokens): surface-container, 12dp corners,
 * elevation 2, with an optional subhead and up to two text buttons. It is a
 * popover because its buttons have to be reachable: a tooltip never takes focus.
 */
function RichTooltip(props: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="rich-tooltip" {...props} />
}

/** Opens on hover, and stays open after a click */
function RichTooltipTrigger({
  openOnHover = true,
  delay = 500,
  ...props
}: PopoverPrimitive.Trigger.Props) {
  return (
    <PopoverPrimitive.Trigger
      data-slot="rich-tooltip-trigger"
      openOnHover={openOnHover}
      delay={delay}
      {...props}
    />
  )
}

/** Closes the tooltip; wrap an action in it with `render` */
const RichTooltipClose = PopoverPrimitive.Close

function RichTooltipContent({
  className,
  title,
  actions,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: Omit<PopoverPrimitive.Popup.Props, "title"> &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    title?: React.ReactNode
    /** one or two text buttons */
    actions?: React.ReactNode
  }) {
  const container = usePortalContainer()
  return (
    <PopoverPrimitive.Portal container={container}>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          data-slot="rich-tooltip-content"
          data-surface="surface-container"
          className={cn(
            "z-50 flex w-fit max-w-80 motion-popup flex-col rounded-md bg-surface-container px-4 pt-3 pb-2 text-body-medium text-on-surface-variant shadow-elevation-2 outline-hidden",
            className
          )}
          {...props}
        >
          {title && (
            <PopoverPrimitive.Title className="pb-1 text-title-small">
              {title}
            </PopoverPrimitive.Title>
          )}
          <PopoverPrimitive.Description render={<div />}>
            {children}
          </PopoverPrimitive.Description>
          {actions && <div className="-ml-3 flex gap-2 pt-3">{actions}</div>}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  RichTooltip,
  RichTooltipTrigger,
  RichTooltipContent,
  RichTooltipClose,
}
