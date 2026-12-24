import { CardContent } from "@/components/expressiveness/card"
import { Progress } from '@/components/expressiveness/progress'
import { Card } from "@/components/expressiveness/card"
import { cn } from "whatever-expressive-core"

import { euro, total, type Appointment } from './data'
import { ClientAvatar, ListRow, Muted, StatusTag } from './parts'

export function Metrics({ open }: { open: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-[1.3fr_1fr_1fr]">
      {/* Featured by type and color: primary-container is only 4 tones from a tinted pane */}
      <Card size="sm" data-region="kpi" className="@max-2xl:col-span-2">
        <CardContent>
          <p className="text-label-large">Receita prevista hoje</p>
          <p className="text-headline-medium-emphasized text-primary tabular-nums">{euro(open ? 485 : 0)}</p>
          <Muted className="text-body-small">{open ? '+62,00 € face a ontem' : 'Sem marcações'}</Muted>
        </CardContent>
      </Card>
      <Card size="sm" data-region="kpi">
        <CardContent>
          <Muted className="text-label-large">Marcações</Muted>
          <p className="text-title-large-emphasized tabular-nums">{open ? 14 : 0}</p>
          <Muted className="text-body-small">{open ? '8 no Chiado, 6 em Alvalade' : 'Nenhuma loja'}</Muted>
        </CardContent>
      </Card>
      <Card size="sm" data-region="kpi">
        <CardContent>
          <Muted className="text-label-large">Taxa de ocupação</Muted>
          <p className="text-title-large-emphasized tabular-nums">{open ? 82 : 0}%</p>
          <Progress value={open ? 82 : 0} aria-label="Taxa de ocupação" className="mt-2" />
        </CardContent>
      </Card>
    </div>
  )
}

function Row({
  appointment: a,
  selected,
  onSelect,
}: {
  appointment: Appointment
  selected: boolean
  onSelect: () => void
}) {
  return (
    <ListRow
      selected={selected}
      onClick={onSelect}
      className="grid-cols-[3.25rem_minmax(0,1fr)_auto] @2xl:grid-cols-[3.25rem_2.5rem_minmax(0,1fr)_5.75rem_4.25rem_7rem]"
    >
      <span className="tabular-nums">
        <span className={cn('block', selected ? 'text-title-medium-emphasized' : 'text-title-medium')}>{a.time}</span>
        <Muted className="text-body-small">{a.minutes} min</Muted>
      </span>
      <span className="@max-2xl:hidden">
        <ClientAvatar name={a.client.name} strong={selected} />
      </span>
      <span className="min-w-0">
        <span className={cn('block truncate', selected ? 'text-title-small-emphasized' : 'text-title-small')}>
          {a.client.name}
        </span>
        <Muted className="block truncate text-body-small">{a.service}</Muted>
      </span>
      <Muted className="truncate text-body-small @max-2xl:hidden">{a.staff}</Muted>
      <span className={cn('text-right tabular-nums @max-2xl:hidden', selected ? 'text-label-large-emphasized' : 'text-label-large')}>
        {euro(total(a))}
      </span>
      <span className="justify-self-end">
        <StatusTag status={a.status} />
      </span>
    </ListRow>
  )
}

export function AppointmentList({
  appointments,
  selectedId,
  onSelect,
  empty,
}: {
  appointments: Appointment[]
  selectedId?: string
  onSelect: (id: string) => void
  empty: string
}) {
  if (!appointments.length) return <Muted className="py-16 text-center text-body-large">{empty}</Muted>
  const groups = [
    { label: 'Manhã', items: appointments.filter((a) => a.time < '13:00') },
    { label: 'Tarde', items: appointments.filter((a) => a.time >= '13:00') },
  ]
  return groups.map(
    ({ label, items }) =>
      items.length > 0 && (
        <section key={label} aria-label={label} className="flex flex-col gap-2">
          <h3 className="flex justify-between px-4 text-title-small">
            {label}
            <Muted className="text-body-small">{items.length === 1 ? '1 marcação' : `${items.length} marcações`}</Muted>
          </h3>
          <ul className="flex flex-col gap-0.5">
            {items.map((a) => (
              <Row key={a.id} appointment={a} selected={a.id === selectedId} onSelect={() => onSelect(a.id)} />
            ))}
          </ul>
        </section>
      ),
  )
}
