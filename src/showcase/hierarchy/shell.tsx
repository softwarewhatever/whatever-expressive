import type * as React from 'react'

import { M3Button as BaseButton } from "@/components/expressiveness/button"
import { NotificationBadge } from '@/components/expressiveness/badge'
import { ButtonGroup } from '@/components/expressiveness/button-group'
import { Icon } from "whatever-expressive-core"
import { NavigationBar, NavigationBarItem, NavigationRail, NavigationRailItem } from '@/components/expressiveness/navigation'
import { toast } from '@/components/expressiveness/sonner'
import { Button } from "@/components/expressiveness/button"
import { Surface, surfaceClass } from "whatever-expressive-core"
import { cn } from "whatever-expressive-core"

import { TODAY } from './data'
import { ClientAvatar, Muted, Tag } from './parts'

const NAV = [
  { icon: 'calendar_month', label: 'Agenda' },
  { icon: 'group', label: 'Clientes' },
  { icon: 'content_cut', label: 'Serviços', count: 3 },
  { icon: 'badge', label: 'Equipa' },
  { icon: 'payments', label: 'Financeiro' },
  { icon: 'settings', label: 'Definições' },
]

const notBuilt = (what: string) => toast(`${what}: fora deste teste, só a Agenda e os Clientes estão montados.`)

export type Tab = 'Agenda' | 'Clientes'
const isTab = (label: string): label is Tab => label === 'Agenda' || label === 'Clientes'

type NavProps = { tab: Tab; onTab: (tab: Tab) => void }

/** Takes the sidebar's place on narrow screens, where M3 allows five destinations */
export function BottomBar({ tab, onTab }: NavProps) {
  return (
    <NavigationBar aria-label="Principal" className="sticky bottom-0 z-10 @5xl:hidden">
      {NAV.slice(0, 5).map(({ icon, label, count }) => (
        <NavigationBarItem
          key={label}
          icon={icon}
          label={label}
          badge={count}
          active={label === tab}
          onClick={() => (isTab(label) ? onTab(label) : notBuilt(label))}
        />
      ))}
    </NavigationBar>
  )
}

/** `children` go above the profile; `sticky` keeps it in view while the page scrolls */
export function Sidebar({ tab, onTab, sticky, children }: NavProps & { sticky?: boolean; children?: React.ReactNode }) {
  return (
    <div
      className={cn(
        'hidden w-60 shrink-0 flex-col gap-4 py-4 pl-4 @5xl:flex',
        sticky && 'sticky top-0 h-dvh overflow-y-auto',
      )}
    >
      <button
        type="button"
        onClick={() => notBuilt('Trocar de espaço')}
        className="relative state-layer flex cursor-pointer items-center gap-3 rounded-lg p-2 text-left focus-ring outline-none"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary text-on-primary">
          <Icon name="content_cut" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-title-medium-emphasized">Navalha & Cia</span>
          <Muted className="block truncate text-body-small">Loja do Chiado</Muted>
        </span>
        <Icon name="unfold_more" size={20} />
        <span className="sr-only">Trocar de espaço</span>
      </button>

      {/* No surface of its own: it shows the shell, so it must not declare one */}
      <NavigationRail expanded compact data-surface={undefined} aria-label="Principal" className="h-auto w-full flex-1 bg-transparent px-0 py-0">
        {NAV.map(({ icon, label, count }) => (
          <div key={label} className="relative">
            <NavigationRailItem
              icon={icon}
              active={label === tab}
              onClick={() => (isTab(label) ? onTab(label) : notBuilt(label))}
              className="w-full"
              label={
                <span className={label === tab ? 'text-label-large-emphasized' : undefined}>
                  {label}
                  {count && <span className="sr-only">, {count} por rever</span>}
                </span>
              }
            />
            {count && (
              <Tag aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                {count}
              </Tag>
            )}
          </div>
        ))}
      </NavigationRail>

      {children}

      <Surface data-region="perfil" className="relative flex items-center gap-3 rounded-lg p-3">
        <span className="relative">
          <ClientAvatar name="Catarina Lobo" />
          <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-(--surface-fill) bg-primary" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-title-small">Catarina Lobo</span>
          <Muted className="block truncate text-body-small">Gerente · disponível</Muted>
        </span>
      </Surface>
    </div>
  )
}

const day = new Intl.DateTimeFormat('pt-PT', { day: 'numeric' })
const month = new Intl.DateTimeFormat('pt-PT', { month: 'short' })
const weekday = new Intl.DateTimeFormat('pt-PT', { weekday: 'short' })
const capital = (s: string) => s[0].toUpperCase() + s.slice(1).replace('.', '')

function dateLabel(offset: number) {
  const date = new Date(`${TODAY}T00:00`)
  date.setDate(date.getDate() + offset)
  const name = { [-1]: 'Ontem', 0: 'Hoje', 1: 'Amanhã' }[offset] ?? capital(weekday.format(date))
  return `${name}, ${day.format(date)} ${capital(month.format(date))}`
}

export function DayStepper({ offset, onOffset }: { offset: number; onOffset: (offset: number) => void }) {
  const step = { variant: 'tonal', 'data-surface': 'auto' } as const
  return (
    <ButtonGroup variant="connected" aria-label="Dia">
      <BaseButton {...step} size="icon" className={surfaceClass} aria-label="Dia anterior" onClick={() => onOffset(offset - 1)}>
        <Icon name="chevron_left" />
      </BaseButton>
      <BaseButton {...step} className={`${surfaceClass} min-w-32`} aria-live="polite" onClick={() => onOffset(0)}>
        {dateLabel(offset)}
      </BaseButton>
      <BaseButton {...step} size="icon" className={surfaceClass} aria-label="Dia seguinte" onClick={() => onOffset(offset + 1)}>
        <Icon name="chevron_right" />
      </BaseButton>
    </ButtonGroup>
  )
}

export function TopBar({
  title,
  children,
  searchLabel,
  query,
  onQuery,
  action,
  onAction,
}: {
  title: string
  children?: React.ReactNode
  searchLabel: string
  query: string
  onQuery: (query: string) => void
  action: string
  onAction: () => void
}) {
  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-4">
      <h2 className="text-headline-small-emphasized whitespace-nowrap @max-5xl:mr-auto">{title}</h2>
      {children}
      <label
        data-surface="auto"
        data-region="pesquisa"
        className={`${surfaceClass} relative flex h-12 min-w-0 flex-1 cursor-text @max-[75rem]:order-last @max-[75rem]:basis-full items-center gap-3 rounded-full px-4 focus-within:outline-2 focus-within:outline-secondary`}
      >
        <Icon name="search" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          aria-label={searchLabel}
          placeholder={searchLabel}
          className="w-full min-w-0 bg-transparent text-body-large outline-none placeholder:text-(color:--surface-content-variant)"
        />
      </label>
      <Button emphasis="low" size="icon" className="ml-auto @max-2xl:hidden" aria-label="Notificações, 1 nova" onClick={() => notBuilt('Notificações')}>
        <span className="relative">
          <Icon name="notifications" />
          <NotificationBadge aria-hidden className="absolute top-0.5 right-0.5" />
        </span>
      </Button>
      <Button emphasis="high" onClick={onAction}>
        <Icon name="add" data-icon="inline-start" />
        {action}
      </Button>
    </header>
  )
}
