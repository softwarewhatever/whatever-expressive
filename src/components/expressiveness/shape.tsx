import * as React from "react"

import { cn } from "whatever-expressive-core"
import { shapeClipPath, type ShapeName } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

/*
 * Port of m3e-shape: clips its box (and children) to a Material shape-library
 * shape. Every polygon has the same point count, so changing `name` morphs on
 * the slow effects spring. img/video children fill the shape (object-cover).
 * Decorative by default: no ARIA role.
 */
type ShapeProps = React.ComponentProps<"div"> & {
  name?: ShapeName
}

function Shape({ name, className, style, ...props }: ShapeProps) {
  return (
    <div
      data-slot="shape"
      className={cn(
        "relative inline-block aspect-square size-12 shrink-0 bg-primary transition-[clip-path] motion-effects-slow will-change-[clip-path]",
        "[&>img]:absolute [&>img]:inset-0 [&>img]:size-full [&>img]:object-cover",
        "[&>video]:absolute [&>video]:inset-0 [&>video]:size-full [&>video]:object-cover",
        className
      )}
      style={{ clipPath: name ? shapeClipPath(name) : undefined, ...style }}
      {...props}
    />
  )
}

export { Shape, type ShapeName, type ShapeProps }
export { SHAPE_NAMES } from "whatever-expressive-core"
