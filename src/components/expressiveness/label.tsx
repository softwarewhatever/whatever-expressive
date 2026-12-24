import * as React from "react"
import { cn } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-body-large text-on-surface select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-on-surface/38 peer-disabled:cursor-not-allowed peer-disabled:text-on-surface/38",
        className
      )}
      {...props}
    />
  )
}

export { Label }
