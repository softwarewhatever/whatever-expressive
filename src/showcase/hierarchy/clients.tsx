import { useState } from 'react'

import { Chip } from '@/components/expressiveness/chip'
import { CircularProgress } from '@/components/expressiveness/circular-progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/expressiveness/dropdown-menu'
import { CarouselSlide, ExpressiveCarousel } from '@/components/expressiveness/expressive-carousel'
import { Icon } from "whatever-expressive-core"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@/components/expressiveness/item'
import { LoadingIndicator } from '@/components/expressiveness/loading-indicator'
import { Progress, ProgressLabel, ProgressValue } from '@/components/expressiveness/progress'
import { Shape, type ShapeName } from '@/components/expressiveness/shape'
import { toast } from '@/components/expressiveness/sonner'
import { SplitButton } from '@/components/expressiveness/split-button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/expressiveness/tabs'
import { TextField } from '@/components/expressiveness/text-field'
import { Button } from "@/components/expressiveness/button"
import { Surface, surfaceClass } from "whatever-expressive-core"
import { cn } from "whatever-expressive-core"

import { Choice } from '../choice'
import { StyleFields } from './client-style'
import {
  birthdayLabel,
  CLIENT_FILTERS,
  euro,
  FILE_ITEMS,
  initials,
  missing,
  REWARD,
  shortDate,
  stamps,
  type Client,
  type ClientRecord,
  type Style,
} from './data'
import { Muted, StatusTag, Tag } from './parts'

const TONES = [
  'bg-primary-container text-on-primary-container',
  'bg-tertiary-container text-on-tertiary-container',
  'bg-secondary-container text-on-secondary-container',
]

export function ClientCarousel({
  records,
  all,
  filter,
  onFilter,
  selectedId,
  onSelect,
}: {
  records: ClientRecord[]
  all: ClientRecord[]
  filter: string
  onFilter: (filter: string) => void
  selectedId?: string
  onSelect: (id: string) => void
}) {
  const options = CLIENT_FILTERS.map(({ label, match }) => ({
    value: label,
    label: `${label} ${all.filter(match).length}`,
  }))
  return (
    <>
      <div className="-m-1 overflow-x-auto p-1">
        <div className="min-w-[34rem]">
          <Choice label="Filtrar clientes" options={options} value={filter} onChange={onFilter} />
        </div>
      </div>
      {records.length ? (
        // Its track is as wide as it was last measured: keep that out of the page's own width
        <ExpressiveCarousel className="contain-inline-size" aria-label="Clientes" height={196} itemWidth={168}>
          {records.map(({ client, today, last }, i) => {
            const selected = client.id === selectedId
            return (
              <CarouselSlide
                key={client.id}
                data-surface={selected ? 'primary' : 'auto'}
                data-region={selected ? 'selecionado' : 'cartão'}
                className={cn(surfaceClass, 'relative p-0')}
              >
                <button
                  type="button"
                  aria-current={selected || undefined}
                  onClick={() => onSelect(client.id)}
                  className="group relative state-layer flex size-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl px-3 text-center focus-ring-inset outline-none"
                >
                  <Shape
                    name={selected ? client.badge : 'circle'}
                    className={cn('grid size-24 place-items-center text-headline-medium-emphasized', TONES[selected ? 0 : i % 3])}
                  >
                    {initials(client.name)}
                  </Shape>
                  <span className="w-full">
                    <span className="block truncate text-title-small">{client.name}</span>
                    <Muted className="block truncate text-body-small">
                      {today.length ? `Hoje às ${today[0].time}` : last ? shortDate(last) : 'Ainda sem visitas'}
                    </Muted>
                  </span>
                </button>
              </CarouselSlide>
            )
          })}
        </ExpressiveCarousel>
      ) : (
        <Muted className="grid h-[196px] place-items-center text-body-large">Nenhum cliente corresponde à pesquisa.</Muted>
      )}
    </>
  )
}

export function ClientProfile({
  record: { client, count, spent, segment },
  onEdit,
  onBook,
  onRemove,
}: {
  record: ClientRecord
  onEdit: (step?: number) => void
  onBook: () => void
  onRemove: () => void
}) {
  const [open, setOpen] = useState(false)
  const gaps = missing(client)
  const done = FILE_ITEMS - gaps.length
  const contact = (how: string) => toast(client.phone ? `${how}: ${client.name}` : 'Falta o telemóvel deste cliente.')
  return (
    <>
      <div className="flex items-center gap-5">
        <CircularProgress
          aria-label="Visitas no cartão atual"
          variant="wavy"
          size={168}
          thickness={8}
          value={stamps(count)}
          max={REWARD}
        >
          <Shape name={client.badge} className="grid size-28 place-items-center text-display-small-emphasized text-on-primary">
            {initials(client.name)}
          </Shape>
        </CircularProgress>
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="line-clamp-3 text-headline-small-emphasized">{client.name}</h3>
          <Muted className="text-body-medium tabular-nums">{client.phone || 'Sem telemóvel'}</Muted>
          {client.birthday && <Muted className="text-body-medium">Faz anos a {birthdayLabel(client.birthday)}</Muted>}
          <span className="flex flex-wrap gap-1 pt-1">
            {segment && <StatusTag status={segment} />}
            {client.services.map((service) => (
              <Tag key={service}>{service}</Tag>
            ))}
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-3 text-center tabular-nums">
        {[
          ['Visitas', count],
          ['Total', euro(spent)],
          ['Média', euro(count ? spent / count : 0)],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt>
              <Muted className="text-body-small">{label}</Muted>
            </dt>
            <dd className="text-title-large-emphasized">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3">
        <Progress variant="wavy" value={done} max={FILE_ITEMS} aria-label="Ficha preenchida">
          <ProgressLabel>{gaps.length ? 'Ficha por completar' : 'Ficha completa'}</ProgressLabel>
          <ProgressValue>{() => `${done} de ${FILE_ITEMS}`}</ProgressValue>
        </Progress>
        {gaps.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {gaps.map((gap) => (
              <Chip key={gap.label} icon="add" onClick={() => onEdit(gap.step)}>
                {gap.label}
              </Chip>
            ))}
          </div>
        )}
      </div>

      <DropdownMenu open={open} onOpenChange={setOpen}>
        <SplitButton
          size="md"
          open={open}
          onAction={onBook}
          trailingLabel="Mais ações"
          className="mt-auto"
          renderTrailing={(button) => <DropdownMenuTrigger render={button} />}
        >
          <Icon name="event" />
          Marcar visita
        </SplitButton>
        <DropdownMenuContent grouped color="vibrant" align="end" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => contact('Ligar')}>
              <Icon name="call" /> Ligar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => contact('WhatsApp')}>
              <Icon name="chat" /> WhatsApp
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => onEdit()}>
              <Icon name="edit" /> Editar ficha
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onRemove}>
              <Icon name="delete" /> Remover cliente
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}

const STAMP_SHAPES: ShapeName[] = [
  'sunny',
  '4-leaf-clover',
  '9-sided-cookie',
  'heart',
  'soft-burst',
  'flower',
  'gem',
  'puffy',
  '8-leaf-clover',
  'very-sunny',
]

/** Finishing today's visit adds a stamp: its dot grows and morphs into a shape */
export function StampCard({ record: { count, today }, onComplete }: { record: ClientRecord; onComplete: (id: string) => void }) {
  const filled = stamps(count)
  const left = REWARD - filled
  const next = today.find((b) => b.status !== 'completed')
  return (
    <Surface color="primary" data-region="cartão de visitas" className="relative flex flex-col gap-4 rounded-2xl p-5">
      <div aria-live="polite">
        <h3 className="text-title-large-emphasized">
          {left ? `${left === 1 ? 'Falta 1 visita' : `Faltam ${left} visitas`} para a oferta` : 'Cartão completo!'}
        </h3>
        <p>{left ? 'À décima visita, a seguinte é por conta da casa.' : 'A próxima visita é por conta da casa.'}</p>
      </div>
      <ol aria-label={`${filled} de ${REWARD} carimbos`} className="grid grid-cols-5 justify-items-center gap-3">
        {STAMP_SHAPES.map((shape, i) => (
          <li key={shape} className="grid size-14 place-items-center">
            <Shape
              name={i < filled ? shape : 'circle'}
              className={cn(
                'grid transition-[clip-path,width] motion-spatial-default',
                i < filled ? 'size-14' : 'size-5',
                'place-items-center bg-primary-container text-title-medium-emphasized text-on-primary-container',
              )}
            >
              {i < filled && (i === REWARD - 1 ? <Icon name="redeem" /> : i + 1)}
            </Shape>
          </li>
        ))}
      </ol>
      {next && (
        <Button emphasis="high" onClick={() => onComplete(next.id)}>
          <Icon name="check" data-icon="inline-start" />
          Concluir visita das {next.time}
        </Button>
      )}
    </Surface>
  )
}

/** Changes stay a draft until saved */
function StyleEditor({ client, onSave }: { client: Client; onSave: (style: Style) => void }) {
  const [draft, setDraft] = useState(client.style)
  const [saving, setSaving] = useState(false)
  const changed = (['face', 'beard', 'sides', 'volume'] as const).some((key) => draft[key] !== client.style[key])

  const save = () => {
    setSaving(true)
    // There is no server here: long enough to see the indicator
    setTimeout(() => {
      onSave(draft)
      setSaving(false)
      toast(`Estilo de ${client.name} guardado.`)
    }, 900)
  }

  return (
    <div className="flex h-full flex-col gap-5">
      <fieldset disabled={saving} className="contents">
        <div inert={saving} className="flex flex-col gap-5">
          <StyleFields value={draft} onChange={setDraft} />
        </div>
      </fieldset>
      <div className="mt-auto flex min-h-12 items-center justify-end gap-2" aria-live="polite">
        <Muted className="mr-auto text-body-medium">
          {saving ? 'A guardar…' : changed ? 'Alterações por guardar' : 'Tudo guardado'}
        </Muted>
        {saving ? (
          <LoadingIndicator aria-label="A guardar" />
        ) : (
          <>
            <Button emphasis="low" disabled={!changed} onClick={() => setDraft(client.style)}>
              Repor
            </Button>
            <Button emphasis="high" disabled={!changed} onClick={save}>
              Guardar estilo
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

export function ClientTabs({
  record: { client, today, visits },
  onChange,
  onOpenAppointment,
}: {
  record: ClientRecord
  onChange: (patch: Partial<Client>) => void
  onOpenAppointment: (id: string) => void
}) {
  const upcoming = today.filter((b) => b.status !== 'completed')
  return (
    <Tabs defaultValue="style" className="flex-1 gap-5">
      <TabsList variant="primary">
        <TabsTrigger value="style">Estilo</TabsTrigger>
        <TabsTrigger value="visits">Visitas</TabsTrigger>
        <TabsTrigger value="notes">Notas</TabsTrigger>
      </TabsList>
      <TabsContent value="style">
        <StyleEditor key={client.id} client={client} onSave={(style) => onChange({ style })} />
      </TabsContent>
      <TabsContent value="visits">
        {upcoming.length + visits.length === 0 && <Muted>Ainda sem visitas.</Muted>}
        <ItemGroup aria-label="Visitas">
          {upcoming.map((b) => (
            <Item key={b.id} variant="segmented">
              <ItemMedia>
                <Icon name="schedule" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{b.service}</ItemTitle>
                <ItemDescription>
                  Hoje às {b.time} · {b.staff}
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  emphasis="low"
                  size="icon"
                  aria-label={`Abrir marcação das ${b.time} na agenda`}
                  onClick={() => onOpenAppointment(b.id)}
                >
                  <Icon name="arrow_forward" />
                </Button>
              </ItemActions>
            </Item>
          ))}
          {visits.map((v) => (
            <Item key={v.date + v.service} variant="segmented">
              <ItemMedia>
                <Icon name="check_circle" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{v.service}</ItemTitle>
                <ItemDescription>
                  {shortDate(v.date)} · {v.staff}
                </ItemDescription>
              </ItemContent>
              <ItemActions className="tabular-nums">{euro(v.price)}</ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </TabsContent>
      <TabsContent value="notes" className="pt-2">
        <TextField
          multiline
          rows={6}
          label="Notas internas do cliente"
          supportingText="Também aparecem na agenda."
          value={client.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
        />
      </TabsContent>
    </Tabs>
  )
}
