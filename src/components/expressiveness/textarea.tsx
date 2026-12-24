import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "whatever-expressive-core"

import { inputVariants } from "./input"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

function Textarea({
  className,
  variant,
  ...props
}: React.ComponentProps<"textarea"> &
  Pick<VariantProps<typeof inputVariants>, "variant">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        inputVariants({ variant }),
        "flex field-sizing-content h-auto min-h-24 resize-none px-4 py-4",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
