import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import type { ReactNode } from "react"
import { cn } from "whatever-expressive-core"

import { Ripple } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

/*
 * M3 Expressive toggle button. Selecting it swaps its shape
 * (round → square, or square → round) and its container color.
 * Base UI marks the selected state with `data-pressed`.
 */
const toggleVariants = cva(
  "group/toggle state-layer tap-target relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-(--btn-r) border border-transparent text-label-large whitespace-nowrap focus-ring transition-shape outline-none select-none disabled:pointer-events-none disabled:bg-on-surface/10! disabled:text-on-surface/38! data-press:rounded-(--btn-r-pressed) data-pressed:rounded-(--btn-r-selected) data-pressed:data-press:rounded-(--btn-r-pressed) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&>*:not([data-slot=ripple])]:relative [&>*:not([data-slot=ripple])]:z-1",
  {
    variants: {
      variant: {
        /* standard (M3E icon toggle): no container, selected content in primary */
        default:
          "bg-transparent text-on-surface-variant disabled:bg-transparent! data-pressed:text-primary",
        filled:
          "bg-surface-container text-on-surface-variant data-pressed:bg-primary data-pressed:text-on-primary",
        tonal:
          "bg-secondary-container text-on-secondary-container data-pressed:bg-secondary data-pressed:text-on-secondary",
        outline:
          "border-outline-variant bg-transparent text-on-surface-variant data-pressed:border-transparent data-pressed:bg-inverse-surface data-pressed:text-inverse-on-surface",
        elevated:
          "bg-surface-container-low text-primary shadow-elevation-1 data-pressed:bg-primary data-pressed:text-on-primary",
      },
      size: {
        xs: "h-8 min-w-8 px-3 [--btn-h2:16px] [--btn-r-pressed:var(--radius-sm)] [--btn-r-selected:var(--radius-md)] [--btn-r:16px] [&_svg:not([class*='size-'])]:size-5",
        sm: "h-10 min-w-10 px-4 [--btn-h2:20px] [--btn-r-pressed:var(--radius-sm)] [--btn-r-selected:var(--radius-md)] [--btn-r:20px] [&_svg:not([class*='size-'])]:size-5",
        default:
          "h-10 min-w-10 px-4 [--btn-h2:20px] [--btn-r-pressed:var(--radius-sm)] [--btn-r-selected:var(--radius-md)] [--btn-r:20px] [&_svg:not([class*='size-'])]:size-5",
        md: "h-14 min-w-14 px-6 text-title-medium [--btn-h2:28px] [--btn-r-pressed:var(--radius-md)] [--btn-r-selected:var(--radius-lg)] [--btn-r:28px] [&_svg:not([class*='size-'])]:size-6",
        lg: "h-24 min-w-24 px-12 text-headline-small [--btn-h2:48px] [--btn-r-pressed:var(--radius-lg)] [--btn-r-selected:var(--radius-2xl)] [--btn-r:48px] [&_svg:not([class*='size-'])]:size-8",
        xl: "h-34 min-w-34 px-16 text-headline-large [--btn-h2:68px] [--btn-r-pressed:var(--radius-lg)] [--btn-r-selected:var(--radius-2xl)] [--btn-r:68px] [&_svg:not([class*='size-'])]:size-10",
      },
      /* icon toggles: M3E offers three widths at every size */
      width: { default: "", narrow: "", wide: "" },
      shape: {
        round: "",
        /* square at rest, round when selected */
        square:
          "[--btn-r:var(--btn-r-square,var(--radius-md))] data-pressed:rounded-(--btn-h2)",
      },
    },
    compoundVariants: [
      { variant: "outline", size: "lg", className: "border-2" },
      { variant: "outline", size: "xl", className: "border-3" },
      {
        size: "xs",
        width: "narrow",
        className: "w-[28px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-5",
      },
      {
        size: "xs",
        width: "default",
        className: "w-[32px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-5",
      },
      {
        size: "xs",
        width: "wide",
        className: "w-[40px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-5",
      },
      {
        size: "sm",
        width: "narrow",
        className: "w-[32px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "sm",
        width: "default",
        className: "w-[40px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "sm",
        width: "wide",
        className: "w-[52px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "default",
        width: "narrow",
        className: "w-[32px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "default",
        width: "default",
        className: "w-[40px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "default",
        width: "wide",
        className: "w-[52px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "md",
        width: "narrow",
        className: "w-[48px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "md",
        width: "default",
        className: "w-[56px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "md",
        width: "wide",
        className: "w-[72px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-6",
      },
      {
        size: "lg",
        width: "narrow",
        className: "w-[64px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-8",
      },
      {
        size: "lg",
        width: "default",
        className: "w-[96px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-8",
      },
      {
        size: "lg",
        width: "wide",
        className: "w-[128px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-8",
      },
      {
        size: "xl",
        width: "narrow",
        className: "w-[104px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-10",
      },
      {
        size: "xl",
        width: "default",
        className: "w-[136px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-10",
      },
      {
        size: "xl",
        width: "wide",
        className: "w-[184px] min-w-0 px-0 [&_svg:not([class*='size-'])]:size-10",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "round",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  shape = "round",
  width,
  children,
  selectedIcon,
  selectedLabel,
  ...props
}: TogglePrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    /** shown instead of the icon while selected (play ↔ pause); icons of selected
     *  toggles are already filled when you use `<Icon fill="auto" />` */
    selectedIcon?: ReactNode
    /** shown instead of the label while selected */
    selectedLabel?: ReactNode
  }) {
  const swaps = selectedIcon !== undefined || selectedLabel !== undefined
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, shape, width, className }))}
      {...props}
    >
      <Ripple />
      {swaps ? (
        <>
          <span className="contents group-data-pressed/toggle:hidden">
            {children}
          </span>
          <span className="hidden items-center gap-[inherit] group-data-pressed/toggle:inline-flex">
            {selectedIcon}
            {selectedLabel}
          </span>
        </>
      ) : (
        children
      )}
    </TogglePrimitive>
  )
}

export { Toggle, toggleVariants }
