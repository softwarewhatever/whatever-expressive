import type * as React from 'react'

import { Avatar, AvatarFallback } from '@/components/expressiveness/avatar'
import { FilterChip } from '@/components/expressiveness/chip'
import { Icon } from "whatever-expressive-core"
import { surfaceClass } from "whatever-expressive-core"
import { cn } from "whatever-expressive-core"

import { initials, SEGMENT, STATUS, type Status } from './data'

export const Muted = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span className={cn('text-(color:--surface-content-variant)', className)} {...props} />
)

/** A small tag on whichever surface stands out from the row or pane it is in */
export const Tag = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span
    data-surface="auto"
    className={cn(
      surfaceClass,
      'inline-flex h-6 w-fit shrink-0 items-center gap-1 rounded-full px-2 text-label-medium whitespace-nowrap',
      className,
    )}
    {...props}
  />
)

export function StatusTag({ status }: { status: Status | keyof typeof SEGMENT }) {
  const { icon, label, color } = { ...STATUS, ...SEGMENT }[status]
  return (
    <Tag>
      <Icon name={icon} size={16} fill className={color} />
      {label}
    </Tag>
  )
}

export const ClientAvatar = ({
  name,
  strong,
  size,
}: {
  name: string
  strong?: boolean
  size?: 'sm' | 'default' | 'lg'
}) => (
  <Avatar size={size} aria-hidden>
    <AvatarFallback className={strong ? 'bg-primary text-on-primary' : undefined}>{initials(name)}</AvatarFallback>
  </Avatar>
)

export function Filters({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { label: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <FilterChip key={option.label} pressed={value === option.label} onPressedChange={() => onChange(option.label)}>
          {option.label}
        </FilterChip>
      ))}
    </div>
  )
}

/** One row of a segmented list; `className` sets the columns */
export function ListRow({ selected, className, ...props }: React.ComponentProps<'button'> & { selected: boolean }) {
  return (
    <li className="group/row">
      <button
        type="button"
        aria-current={selected || undefined}
        data-surface={selected ? 'secondary-container' : 'auto'}
        data-region={selected ? 'selecionada' : 'linha'}
        className={cn(
          surfaceClass,
          'relative state-layer grid w-full cursor-pointer items-center gap-3 rounded-xs px-4 py-2.5 text-left focus-ring transition-shape outline-none',
          'group-first/row:rounded-t-xl group-last/row:rounded-b-xl',
          selected && 'rounded-xl',
          className,
        )}
        {...props}
      />
    </li>
  )
}
