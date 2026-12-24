import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "whatever-expressive-core"
import { Ripple } from "whatever-expressive-core"
import { CheckIcon, ChevronRightIcon } from "whatever-expressive-core"
import { usePortalContainer } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

/*
 * M3 Expressive vertical menu (Compose StandardMenu / VibrantMenu /
 * SegmentedMenu tokens). `vibrant` is tertiary-container with a tertiary
 * selection. `grouped` gives each DropdownMenuGroup its own container, 2dp
 * apart. Submenus follow the menu that opens them.
 */
const MENU_COLORS = {
  standard:
    "[--menu:var(--md-sys-color-surface-container-low)] [--on-menu:var(--md-sys-color-on-surface)] [--on-menu-variant:var(--md-sys-color-on-surface-variant)] [--menu-selected:var(--md-sys-color-tertiary-container)] [--on-menu-selected:var(--md-sys-color-on-tertiary-container)]",
  vibrant:
    "[--menu:var(--md-sys-color-tertiary-container)] [--on-menu:var(--md-sys-color-on-tertiary-container)] [--on-menu-variant:var(--md-sys-color-on-tertiary-container)] [--menu-selected:var(--md-sys-color-tertiary)] [--on-menu-selected:var(--md-sys-color-on-tertiary)]",
} as const
const MENU_SURFACE = {
  standard: "surface-container-low",
  vibrant: "tertiary-container",
} as const

type MenuStyle = { color: keyof typeof MENU_COLORS; grouped: boolean }
const MenuStyleContext = React.createContext<MenuStyle>({
  color: "standard",
  grouped: false,
})

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
  const container = usePortalContainer()
  return (
    <MenuPrimitive.Portal
      container={container}
      data-slot="dropdown-menu-portal"
      {...props}
    />
  )
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  color: colorProp,
  grouped = false,
  className,
  ...props
}: Omit<MenuPrimitive.Popup.Props, "color"> &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > &
  Partial<MenuStyle>) {
  const container = usePortalContainer()
  const parent = React.useContext(MenuStyleContext)
  const color = colorProp ?? parent.color
  const style = React.useMemo(() => ({ color, grouped }), [color, grouped])
  return (
    <MenuStyleContext.Provider value={style}>
      <MenuPrimitive.Portal container={container}>
        <MenuPrimitive.Positioner
          className="isolate z-50 outline-none"
          align={align}
          alignOffset={alignOffset}
          side={side}
          sideOffset={sideOffset}
        >
          <MenuPrimitive.Popup
            data-slot="dropdown-menu-content"
            data-color={color}
            data-surface={grouped ? undefined : MENU_SURFACE[color]}
            className={cn(
              "z-50 max-h-(--available-height) w-(--anchor-width) min-w-48 motion-menu overflow-x-hidden overflow-y-auto rounded-lg text-(color:--on-menu) shadow-elevation-2 outline-none",
              MENU_COLORS[color],
              grouped ? "flex flex-col gap-0.5" : "bg-(--menu) p-1",
              className
            )}
            {...props}
          />
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuStyleContext.Provider>
  )
}

function DropdownMenuGroup({ className, ...props }: MenuPrimitive.Group.Props) {
  const { color, grouped } = React.useContext(MenuStyleContext)
  return (
    <MenuPrimitive.Group
      data-slot="dropdown-menu-group"
      data-surface={grouped ? MENU_SURFACE[color] : undefined}
      className={cn(
        grouped &&
          "rounded-sm bg-(--menu) p-1 first:rounded-t-lg last:rounded-b-lg",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-4 pt-3 pb-1.5 text-label-large text-(color:--on-menu-variant) data-inset:pl-11",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  children,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item relative flex min-h-11 cursor-default items-center gap-3 rounded-xs px-4 py-2 text-body-large outline-hidden transition-shape select-none first:rounded-t-md last:rounded-b-md focus:bg-current/10 data-inset:pl-11 data-[variant=destructive]:text-error data-[variant=destructive]:focus:bg-error/10 data-disabled:pointer-events-none data-disabled:opacity-38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 data-[variant=destructive]:*:[svg]:text-error",
        className
      )}
      {...props}
    >
      <Ripple />
      {children}
    </MenuPrimitive.Item>
  )
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "relative flex min-h-11 cursor-default items-center gap-3 rounded-xs px-4 py-2 text-body-large outline-hidden transition-shape select-none first:rounded-t-md last:rounded-b-md focus:bg-current/10 data-inset:pl-11 data-popup-open:bg-current/10 data-open:bg-current/10 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <Ripple />
      {children}
      <ChevronRightIcon className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -3,
  side = "right",
  sideOffset = 0,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "w-auto min-w-36",
        className
      )}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "relative flex min-h-11 cursor-default items-center gap-3 rounded-xs py-2 pr-10 pl-4 text-body-large outline-hidden transition-shape select-none first:rounded-t-md last:rounded-b-md focus:bg-current/10 data-inset:pl-11 data-checked:rounded-md data-checked:bg-(--menu-selected) data-checked:text-(color:--on-menu-selected) data-disabled:pointer-events-none data-disabled:opacity-38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      checked={checked}
      {...props}
    >
      <Ripple />
      <span
        className="pointer-events-none absolute right-4 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex min-h-11 cursor-default items-center gap-3 rounded-xs py-2 pr-10 pl-4 text-body-large outline-hidden transition-shape select-none first:rounded-t-md last:rounded-b-md focus:bg-current/10 data-inset:pl-11 data-checked:rounded-md data-checked:bg-(--menu-selected) data-checked:text-(color:--on-menu-selected) data-disabled:pointer-events-none data-disabled:opacity-38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <Ripple />
      <span
        className="pointer-events-none absolute right-4 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(
        "-mx-1 my-1 h-0.5 bg-surface in-data-[color=vibrant]:bg-current/20",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-label-medium tracking-wider text-(color:--on-menu-variant)",
        className
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
