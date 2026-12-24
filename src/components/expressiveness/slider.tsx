"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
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

/*
 * M3 Expressive slider: a 16dp track split around a 4×44dp bar handle, with a
 * 6dp gap either side of the handle and a stop indicator at the end.
 *
 * The indicator element spans the active range; its children draw the active
 * segment (inset by the gap) and the inactive segments beyond it, and the
 * rounded track clips them.
 *
 * The handle is inset so it stays inside the track at both ends, and the stop
 * indicator is hidden once the handle reaches the end it would sit beside.
 */
const GAP = "8px" // 6dp gap + half of the 4dp handle

/* Compose/MDC slider sizes: track, handle, outer corner, inset icon */
const SIZES = {
  xs: { track: 16, handle: 44, radius: "var(--radius-sm)", icon: 0 },
  sm: { track: 24, handle: 44, radius: "var(--radius-sm)", icon: 0 },
  md: { track: 40, handle: 52, radius: "var(--radius-md)", icon: 24 },
  lg: { track: 56, handle: 68, radius: "var(--radius-lg)", icon: 24 },
  xl: { track: 96, handle: 108, radius: "var(--radius-2xl)", icon: 32 },
} as const

type SliderProps = SliderPrimitive.Root.Props & {
  size?: keyof typeof SIZES
  /** fill from the middle, for values either side of a neutral point */
  centered?: boolean
  /** mark every `step` on the track */
  stops?: boolean
  /** an icon inside the track (single-value sliders, `md` and larger) */
  icon?: React.ReactNode
  showValueLabel?: boolean
  getAriaLabel?: SliderPrimitive.Thumb.Props["getAriaLabel"]
  getAriaValueText?: SliderPrimitive.Thumb.Props["getAriaValueText"]
}

function Slider({
  className,
  style,
  defaultValue,
  value,
  min = 0,
  max = 100,
  step = 1,
  size = "xs",
  centered = false,
  stops = false,
  icon,
  showValueLabel = false,
  getAriaLabel,
  getAriaValueText,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SliderProps) {
  const { track, handle, radius } = SIZES[size]
  return (
    <SliderPrimitive.Root
      className={(state) =>
        cn(
          "group/slider data-horizontal:w-full data-vertical:h-full",
          typeof className === "function" ? className(state) : className
        )
      }
      data-slot="slider"
      data-size={size}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      step={step}
      thumbAlignment="edge"
      // Keep the track gap when a consumer supplies layout styles.
      style={(state) =>
        ({
          "--slider-gap": GAP,
          "--slider-track": `${track}px`,
          "--slider-handle": `${handle}px`,
          "--slider-radius": radius,
          ...(typeof style === "function" ? style(state) : style),
        }) as React.CSSProperties
      }
      {...props}
    >
      <SliderPrimitive.Value
        render={(_valueProps, state) => (
          <SliderContents
            state={state}
            step={step}
            centered={centered && state.values.length === 1}
            stops={stops}
            icon={icon}
            iconSize={SIZES[size].icon}
            showValueLabel={showValueLabel}
            getAriaLabel={getAriaLabel}
            getAriaValueText={getAriaValueText}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
          />
        )}
      />
    </SliderPrimitive.Root>
  )
}

/** The middle of the handle at a fraction of the range; it stays inside the track */
const at = (fraction: number) => `(2px + ${fraction} * (100% - 4px))`

function SliderContents({
  state,
  step,
  centered,
  stops,
  icon,
  iconSize,
  showValueLabel,
  ...thumbProps
}: {
  state: SliderPrimitive.Root.State
  step: number
  iconSize: number
} & Pick<
  SliderProps,
  | "centered"
  | "stops"
  | "icon"
  | "showValueLabel"
  | "getAriaLabel"
  | "getAriaValueText"
  | "aria-label"
  | "aria-labelledby"
  | "aria-describedby"
>) {
  const [interaction, setInteraction] = React.useState(0)
  const [length, setLength] = React.useState(0)
  const track = React.useRef<HTMLDivElement>(null)
  const { values, min, max } = state
  const count = values.length
  const range = count > 1
  const vertical = state.orientation === "vertical"
  const fraction = (value: number) => (value - min) / (max - min || 1)
  const handles = values.map(fraction)
  const start = centered
    ? Math.min(handles[0], 0.5)
    : range
      ? handles[0]
      : 0
  const end = centered ? Math.max(handles[0], 0.5) : handles[count - 1]
  const showIcon = !!icon && iconSize > 0 && !range && !centered

  React.useLayoutEffect(() => {
    const element = track.current
    if (!showIcon || !element) return undefined
    const measure = () =>
      setLength(vertical ? element.offsetHeight : element.offsetWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [showIcon, vertical])
  // An active track too short for the icon hands it to the inactive one
  const iconFits = end * length - 8 >= iconSize + 16

  const steps = Math.floor((max - min) / step + 1e-6)
  const dots =
    stops && steps > 0 && steps <= 100
      ? Array.from({ length: steps + 1 }, (_, i) => fraction(min + i * step))
      : centered || range
        ? [0, 1]
        : [1]

  /** Lay something out along the track, in the direction values grow */
  const place = (from: string, to?: string): React.CSSProperties =>
    vertical
      ? { bottom: from, top: to && `calc(100% - ${to})` }
      : { insetInlineStart: from, insetInlineEnd: to && `calc(100% - ${to})` }
  const segment = cn(
    "absolute rounded-xs",
    vertical ? "inset-x-0" : "inset-y-0"
  )
  const inactive = cn(
    segment,
    "bg-secondary-container group-data-disabled/slider:bg-on-surface/12"
  )
  // A segment is cut back only where a handle ends it
  const activeFrom =
    range || (centered && handles[0] < 0.5)
      ? `calc(${at(start)} + var(--slider-gap))`
      : centered
        ? "50%"
        : "0px"
  const activeTo =
    centered && handles[0] <= 0.5
      ? "50%"
      : `(${at(end)} - var(--slider-gap))`

  return (
    <SliderPrimitive.Control
      onPointerDownCapture={() => setInteraction((previous) => previous + 1)}
      className="relative flex touch-none items-center select-none data-horizontal:h-(--slider-handle) data-horizontal:w-full data-vertical:h-full data-vertical:min-h-40 data-vertical:w-(--slider-handle) data-vertical:flex-col"
    >
      <SliderPrimitive.Track
        ref={track}
        data-slot="slider-track"
        className="relative grow overflow-hidden rounded-(--slider-radius) select-none data-horizontal:h-(--slider-track) data-horizontal:w-full data-vertical:h-full data-vertical:w-(--slider-track)"
      >
        {(range || centered) && (
          <span
            className={inactive}
            style={place("0px", `(${at(start)} - var(--slider-gap))`)}
          />
        )}
        <span
          data-slot="slider-range"
          className={cn(
            segment,
            "bg-primary group-data-disabled/slider:bg-on-surface/38"
          )}
          style={place(activeFrom, activeTo)}
        />
        <span
          className={inactive}
          style={place(`calc(${at(end)} + var(--slider-gap))`, "100%")}
        />
        {dots
          .filter(
            (dot) =>
              // hidden under a handle, or cut in half by the centered fill
              ![...handles, ...(centered ? [0.5] : [])].some(
                (edge) => Math.abs(edge - dot) < 1e-6
              )
          )
          .map((dot) => (
            <span
              key={dot}
              aria-hidden
              data-slot="slider-stop"
              className={cn(
                "pointer-events-none absolute size-1 rounded-full",
                vertical
                  ? "left-1/2 -translate-x-1/2 translate-y-1/2"
                  : "top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2",
                dot >= start && dot <= end
                  ? "bg-on-primary"
                  : "bg-on-secondary-container group-data-disabled/slider:bg-on-surface/38"
              )}
              style={place(
                `clamp(var(--slider-radius), ${at(dot)}, 100% - var(--slider-radius))`
              )}
            />
          ))}
        {showIcon && (
          <span
            aria-hidden
            data-slot="slider-icon"
            className={cn(
              "pointer-events-none absolute grid place-items-center [&_svg]:size-full",
              vertical ? "inset-x-0 mx-auto" : "inset-y-0 my-auto",
              iconFits
                ? "text-on-primary"
                : "text-on-secondary-container group-data-disabled/slider:text-on-surface/38"
            )}
            style={{
              width: iconSize,
              height: iconSize,
              ...place(
                iconFits ? "8px" : `calc(${at(end)} + var(--slider-gap) + 8px)`
              ),
            }}
          >
            {icon}
          </span>
        )}
      </SliderPrimitive.Track>
      {Array.from({ length: count }, (_, index) => (
        <SliderThumb
          key={index}
          index={index}
          interaction={interaction}
          state={state}
          showValueLabel={showValueLabel}
          {...thumbProps}
        />
      ))}
    </SliderPrimitive.Control>
  )
}

function SliderThumb({
  state,
  showValueLabel,
  index,
  interaction,
  ...props
}: {
  state: SliderPrimitive.Root.State
  showValueLabel?: boolean
  index: number
  interaction: number
} & SliderPrimitive.Thumb.Props) {
  const [anchor, setAnchor] = React.useState<HTMLDivElement | null>(null)
  const container = usePortalContainer()
  const [focused, setFocused] = React.useState(false)
  const [keyboardInteraction, setKeyboardInteraction] = React.useState<
    number | null
  >(null)
  const [dismissed, setDismissed] = React.useState<number | null>(null)
  // Base UI clears activeThumbIndex on release while the input keeps focus.
  // A second drag of that input does not emit another focus event.
  const active = state.dragging && focused
  const open =
    !!showValueLabel &&
    !state.disabled &&
    dismissed !== interaction &&
    (keyboardInteraction === interaction || active)

  return (
    <>
      <SliderPrimitive.Thumb
        ref={setAnchor}
        index={index}
        data-slot="slider-thumb"
        onFocus={(event) => {
          setFocused(true)
          setKeyboardInteraction(
            event.currentTarget.matches(":focus-visible") ? interaction : null
          )
          setDismissed(null)
        }}
        onBlur={() => {
          setFocused(false)
          setKeyboardInteraction(null)
          setDismissed(null)
        }}
        onPointerDown={() => setDismissed(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            if (open) {
              event.preventDefault()
              event.stopPropagation()
            }
            setDismissed(interaction)
          } else {
            setKeyboardInteraction(interaction)
            setDismissed(null)
          }
        }}
        className="z-1 block shrink-0 cursor-grab rounded-full bg-primary transition-[width,height] motion-spatial-fast select-none group-data-dragging/slider:cursor-grabbing group-data-horizontal/slider:h-(--slider-handle) group-data-horizontal/slider:w-1 group-data-vertical/slider:h-1 group-data-vertical/slider:w-(--slider-handle) has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary group-data-horizontal/slider:data-dragging:w-0.5 group-data-vertical/slider:data-dragging:h-0.5 data-disabled:bg-on-surface/38"
        {...props}
      />
      {showValueLabel && (
        <TooltipPrimitive.Root open={open}>
          <TooltipPrimitive.Portal
            container={
              container === undefined
                ? (anchor?.closest<HTMLElement>('[data-slot="theme-scope"]') ??
                  undefined)
                : container
            }
          >
            <TooltipPrimitive.Positioner
              anchor={anchor}
              side={state.orientation === "vertical" ? "inline-start" : "top"}
              sideOffset={12}
              collisionBoundary={container ?? undefined}
              className="pointer-events-none z-50"
            >
              {/* Compose SliderTokens: inverse roles, label-large and a 12dp gap.
                  matraic/m3e supplies the 48×44dp full-rounded value bubble. */}
              <TooltipPrimitive.Popup
                aria-hidden
                role="presentation"
                data-slot="slider-value-label"
                className="flex min-h-11 min-w-12 items-center justify-center rounded-full bg-inverse-surface px-3 text-label-large text-inverse-on-surface transition-[opacity,transform] motion-spatial-fast data-ending-style:scale-50 data-ending-style:opacity-0 data-starting-style:scale-50 data-starting-style:opacity-0"
              >
                <SliderPrimitive.Value render={<span aria-hidden />}>
                  {(formatted) => formatted[index]}
                </SliderPrimitive.Value>
              </TooltipPrimitive.Popup>
            </TooltipPrimitive.Positioner>
          </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
      )}
    </>
  )
}

export { Slider, type SliderProps }
