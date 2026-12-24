import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { type VariantProps } from "class-variance-authority"
import { cn } from "whatever-expressive-core"

import { Ripple } from "whatever-expressive-core"
import { toggleVariants } from "./toggle"
import { useStandardGroup } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 3,
  orientation: "horizontal",
})

/*
 * M3 Expressive button group.
 *  - spacing > 0: standard group (12dp gaps by default), items keep their own
 *    shapes; the pressed item grows by 15% and its neighbours make room
 *  - spacing = 0: connected group — 2px gaps, small inner corners, full outer
 *    corners, and the selected item turns fully round.
 */
function ToggleGroup({
  className,
  variant,
  size,
  spacing = 3,
  orientation = "horizontal",
  children,
  ref,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  const groupRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => groupRef.current!)
  useStandardGroup(groupRef, spacing > 0 && orientation === "horizontal")
  return (
    <ToggleGroupPrimitive
      ref={groupRef}
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      // custom properties: React's CSSProperties has no `--*` keys
      // oxlint-disable-next-line no-unsafe-type-assertion
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group flex w-fit data-horizontal:[--tap-target-x:0px] data-vertical:[--tap-target-y:0px] flex-row items-center gap-[--spacing(var(--gap))] data-[spacing=0]:gap-0.5 data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  width,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
          width,
        }),
        "overflow-x-clip focus-visible:z-10",
        // connected: inner corners small, outer corners full, selected = full
        "group-data-[spacing=0]/toggle-group:grow group-data-[spacing=0]/toggle-group:[--btn-r-pressed:var(--radius-xs)] group-data-[spacing=0]/toggle-group:[--btn-r-selected:var(--btn-h2)] group-data-[spacing=0]/toggle-group:[--btn-r:var(--radius-sm)]",
        "group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-(--btn-h2) group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-(--btn-h2)",
        "group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-(--btn-h2) group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-(--btn-h2)",
        // connected groups default to M3E filled toggles: surface-container → primary
        "group-data-[spacing=0]/toggle-group:data-[variant=default]:bg-surface-container group-data-[spacing=0]/toggle-group:data-[variant=default]:data-pressed:bg-primary group-data-[spacing=0]/toggle-group:data-[variant=default]:data-pressed:text-on-primary",
        className
      )}
      {...props}
    >
      <Ripple />
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
