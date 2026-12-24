import type * as React from "react"
import { cn } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

/**
 * M3 circular progress indicator (indeterminate). The arc grows and shrinks
 * while the whole ring rotates. Inherits `currentColor`; defaults to primary.
 * For the M3 Expressive shape-morphing indicator see `LoadingIndicator`.
 */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 48 48"
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn(
        "size-5 animate-[m3-spinner-rotate_1.568s_linear_infinite] text-primary",
        className
      )}
      {...props}
    >
      <circle
        cx="24"
        cy="24"
        r="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        pathLength={100}
        className="origin-center animate-[m3-spinner-arc_1.333s_var(--md-sys-motion-easing-standard)_infinite] [stroke-dasharray:100]"
      />
    </svg>
  )
}

export { Spinner }
