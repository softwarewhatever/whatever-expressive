import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "whatever-expressive-core"

import { Separator } from "./separator"
import { KeyboardArrowDownIcon } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="item-group"
      className={cn(
        "group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2 has-data-[variant=segmented]:gap-0.5",
        className
      )}
      {...props}
    />
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-2", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "group/item relative flex w-full flex-wrap items-center rounded-lg border text-body-large text-on-surface focus-ring transition-shape [a]:state-layer [a]:cursor-pointer [button]:state-layer [button]:cursor-pointer",
  {
    variants: {
      variant: {
        default: "border-transparent",
        outline: "border-outline-variant",
        muted: "border-transparent bg-surface-container",
        /* M3E segmented list: 4dp items with 16dp ends; hover → 12dp, press/select → 16dp */
        segmented:
          "rounded-xs border-transparent bg-surface first:rounded-t-lg last:rounded-b-lg only:rounded-lg hover:rounded-md has-focus-visible:rounded-lg data-press:rounded-lg data-selected:rounded-lg data-selected:bg-secondary-container data-selected:text-on-secondary-container",
      },
      size: {
        default: "min-h-14 gap-3 px-4 py-2.5",
        sm: "min-h-12 gap-3 px-3 py-2",
        xs: "gap-2.5 px-3 py-2.5 in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof itemVariants>) {
  const selected = (props as Record<string, unknown>)["data-selected"]
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(itemVariants({ variant, size, className })),
        "data-surface":
          variant === "muted"
            ? "surface-container"
            : variant !== "segmented"
              ? undefined
              : selected != null && selected !== false
                ? "secondary-container"
                : "surface",
      } as React.ComponentProps<"div">,
      props
    ),
    render,
    state: {
      slot: "item",
      variant,
      size,
    },
  })
}

/**
 * A segmented list item that opens to show more items (`children`), inside an
 * `ItemGroup`. `trigger` is its content: ItemMedia, ItemContent.
 */
function ItemExpand({
  trigger,
  children,
  className,
  ...props
}: Omit<Collapsible.Root.Props, "children"> & {
  trigger: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Collapsible.Root
      data-slot="item-expand"
      className={cn("group/item-expand flex w-full flex-col", className)}
      {...props}
    >
      <Item
        variant="segmented"
        render={<Collapsible.Trigger />}
        className="rounded-xs! text-left group-first/item-expand:rounded-t-lg! group-last/item-expand:rounded-b-lg! group-data-open/item-expand:rounded-t-lg! group-data-open/item-expand:rounded-b-xs!"
      >
        {trigger}
        <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-full transition-colors motion-effects-default group-data-open/item-expand:bg-surface-container">
          <KeyboardArrowDownIcon className="size-6 transition-transform motion-spatial-fast group-data-open/item-expand:rotate-180" />
        </span>
      </Item>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] motion-spatial-default data-ending-style:h-0 data-starting-style:h-0">
        <div className="flex flex-col gap-0.5 pt-0.5 [&>*:first-child]:rounded-t-xs">
          {children}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "[&_svg:not([class*='size-'])]:size-4",
        image:
          "size-14 overflow-hidden rounded-md group-data-[size=sm]/item:size-10 group-data-[size=xs]/item:size-6 group-data-[size=xs]/item:rounded-md [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0.5 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "line-clamp-1 flex w-fit items-center gap-2 text-body-large text-on-surface underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-left text-body-medium text-on-surface-variant [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemExpand,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}
