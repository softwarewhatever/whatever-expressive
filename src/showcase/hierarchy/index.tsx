import { useRef, useState } from 'react'

import { FilterChip } from '@/components/expressiveness/chip'
import { toast } from '@/components/expressiveness/sonner'
import { useColorMode } from "whatever-expressive-core"
import { Button } from "@/components/expressiveness/button"
import { Surface } from "whatever-expressive-core"
import { cn } from "whatever-expressive-core"
import { seedPresets, testSeeds } from "../seeds"

import { Choice } from '../choice'
import { ColorStyleSelect, CustomSeed, SeedSwatches } from '../theme-controls'
import { AppointmentList, Metrics } from './agenda'
import { ClientWizard, RemoveClientDialog } from './client-form'
import { ClientCarousel, ClientProfile, ClientTabs, StampCard } from './clients'
import {
  BLANK,
  BOOKINGS,
  CLIENT_FILTERS,
  clientRecord,
  CLIENTS,
  FILTERS,
  fold,
  TODAY,
  type Appointment,
  type Client,
  type ClientFields,
  type ClientRecord,
} from './data'
import { Inspector } from './inspector'
import { CancelDialog, NewSheet, type NewBooking, type OverlayProps } from './overlays'
import { Filters, Muted } from './parts'
import { BottomBar, DayStepper, Sidebar, TopBar, type Tab } from './shell'
import './xray.css'

/** All that a mode changes: `data-surface` on the shell and on its two panes */
const MODES = {
  a: { shell: 'surface-container', pane: 'surface-container-lowest' },
  b: { shell: 'surface-container-lowest', pane: 'surface-container' },
} as const

const SEEDS = [...testSeeds, ...seedPresets]

const MODE_OPTIONS = [
  { value: 'a', label: 'A: tinted shell' },
  { value: 'b', label: 'B: tinted panes' },
] as const

type Overlay = 'cancel' | 'new' | 'new-client' | 'edit-client' | 'remove-client' | null

const newClient = (fields: ClientFields): Client => ({
  ...fields,
  id: crypto.randomUUID(),
  since: TODAY,
  count: 0,
  spent: 0,
  visits: [],
})

/** Just added first, then today's by time, then the most recent visits */
const queueKey = ({ today, last, client }: ClientRecord) =>
  today.length ? `1${today[0].time}` : last ? `2${99999999 - Number(last.replaceAll('-', ''))}` : `0${client.name}`

/** By name, or by phone number however it is spaced */
const matchesClient = ({ name, phone }: Client, query: string) => {
  const digits = query.replace(/[\s+]/g, '')
  return fold(name).includes(fold(query)) || (/^\d+$/.test(digits) && `351${phone.replace(/\s/g, '')}`.includes(digits))
}

/**
 * A dense, realistic screen that uses every surface tier at once.
 * `fullPage` drops the test tools and the frame: it fills the window, adapts to
 * its width, and offers only the theme color.
 */
export function HierarchyStressTest({ fullPage = false }: { fullPage?: boolean }) {
  const [mode, setMode] = useState<keyof typeof MODES>('a')
  const { resolvedMode, setMode: setColorMode } = useColorMode()
  const [inspect, setInspect] = useState(false)
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [tab, setTab] = useState<Tab>('Agenda')

  const [clients, setClients] = useState(CLIENTS)
  const [bookings, setBookings] = useState(BOOKINGS)
  const [selectedId, setSelectedId] = useState<string | undefined>('a3')
  const [filter, setFilter] = useState('Todos')
  const [query, setQuery] = useState('')
  const [offset, setOffset] = useState(0)
  const [clientId, setClientId] = useState<string | undefined>('c3')
  const [clientFilter, setClientFilter] = useState('Todos')
  const [clientQuery, setClientQuery] = useState('')
  const [formStep, setFormStep] = useState(0)

  const { shell, pane } = MODES[mode]
  const xray = inspect ? '' : undefined
  const onClients = tab === 'Clientes'
  const isToday = offset === 0
  const appointments = bookings.map((b) => ({ ...b, client: clients.find((c) => c.id === b.clientId)! }))
  const selected = isToday ? appointments.find((a) => a.id === selectedId) : undefined
  const { match } = FILTERS.find((f) => f.label === filter)!
  const visible = appointments.filter(
    (a) => isToday && match(a) && fold(`${a.client.name} ${a.service}`).includes(fold(query)),
  )

  const records = clients
    .map((c) => clientRecord(c, bookings))
    .sort((x, y) => queueKey(x).localeCompare(queueKey(y)))
  const record = records.find((r) => r.client.id === clientId)
  const { match: matchClient } = CLIENT_FILTERS.find((f) => f.label === clientFilter)!
  const visibleRecords = records.filter((r) => matchClient(r) && matchesClient(r.client, clientQuery))
  const editing = onClients ? record?.client : selected?.client

  const patchClient = (id: string, patch: Partial<Client>) =>
    setClients((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)))

  const showAppointment = (id: string) => {
    setSelectedId(id)
    setFilter('Todos')
    setQuery('')
    setOffset(0)
    openTab('Agenda')
  }

  const create = ({ booking, name, phone, notes }: NewBooking) => {
    const known = clients.find((c) => fold(c.name) === fold(name))
    const client = known ?? newClient({ ...BLANK, name, phone, notes, staff: booking.staff })
    if (known)
      patchClient(known.id, {
        phone: phone || known.phone,
        notes: [known.notes, notes].filter(Boolean).join('\n'),
      })
    else setClients((list) => [...list, client])
    setBookings((list) =>
      [...list, { ...booking, clientId: client.id }].sort((x, y) => x.time.localeCompare(y.time)),
    )
    showAppointment(booking.id)
    setOverlay(null)
    toast(`Marcação de ${client.name} guardada.`)
  }

  const cancel = (a: Appointment) => {
    const rest = bookings.filter((b) => b.id !== a.id)
    setBookings(rest)
    setSelectedId(rest[0]?.id)
    setOverlay(null)
    toast(`Marcação de ${a.client.name} cancelada.`)
  }

  const addClient = (fields: ClientFields) => {
    const client = newClient(fields)
    setClients((list) => [...list, client])
    setClientId(client.id)
    setClientFilter('Todos')
    setClientQuery('')
    setOverlay(null)
    toast(`${client.name} foi adicionado aos clientes.`)
  }

  const removeClient = ({ client }: ClientRecord) => {
    const at = records.findIndex((r) => r.client.id === client.id)
    const rest = bookings.filter((b) => b.clientId !== client.id)
    setClients((list) => list.filter((c) => c.id !== client.id))
    setBookings(rest)
    if (!rest.some((b) => b.id === selectedId)) setSelectedId(rest[0]?.id)
    setClientId((records[at + 1] ?? records[at - 1])?.client.id)
    setOverlay(null)
    toast(`${client.name} foi removido dos clientes.`)
  }

  const openTab = (next: Tab) => {
    setTab(next)
    if (fullPage) window.scrollTo(0, 0)
  }

  /** On narrow screens the details are below the list, out of sight */
  const detail = useRef<HTMLDivElement>(null)
  const selectAppointment = (id: string) => {
    setSelectedId(id)
    if (detail.current && detail.current.getBoundingClientRect().top > window.innerHeight * 0.7)
      detail.current.scrollIntoView()
  }

  const editClient = (step = 0) => {
    setFormStep(step)
    setOverlay('edit-client')
  }

  const toggle = (which: Overlay): OverlayProps => ({
    open: overlay === which,
    onOpenChange: (open: boolean) => setOverlay(open ? which : null),
    xray,
  })

  return (
    <section aria-label={fullPage ? 'Navalha & Cia' : 'Full interface hierarchy stress test'} className="flex flex-col gap-4">
      {!fullPage && (
        <Surface className="sticky top-18 z-10 flex flex-wrap items-center gap-3 rounded-lg p-3">
          <div className="w-full max-w-sm">
            <Choice label="Canvas architecture" options={MODE_OPTIONS} value={mode} onChange={setMode} />
          </div>
          <FilterChip pressed={inspect} onPressedChange={setInspect}>
            Inspect surfaces
          </FilterChip>
          <div className="ml-auto flex gap-2">
            <Button disabled={onClients ? !record : !selected} onClick={() => setOverlay(onClients ? 'remove-client' : 'cancel')}>
              Open dialog
            </Button>
            <Button onClick={() => setOverlay('new')}>Open side sheet</Button>
          </div>
          {/* One row that scrolls, so the bar stays short; the padding is room for focus rings */}
          <div className="flex w-full items-center gap-3">
            <SeedSwatches
              label="Test colors"
              seeds={SEEDS}
              className="-m-1 min-w-0 flex-1 flex-nowrap overflow-x-auto p-1"
            />
            <FilterChip pressed={resolvedMode === 'dark'} onPressedChange={(dark) => setColorMode(dark ? 'dark' : 'light')}>
              Dark
            </FilterChip>
            <div className="w-40 shrink-0 max-sm:hidden">
              <ColorStyleSelect />
            </div>
          </div>
        </Surface>
      )}

      <div className={fullPage ? undefined : 'overflow-x-auto rounded-2xl border border-outline-variant'}>
        <div className={cn('@container', !fullPage && 'min-w-[1240px]')}>
          <Surface
            color={shell}
            lang="pt-PT"
            data-xray={xray}
            data-region="shell"
            className={cn('relative flex flex-col @5xl:flex-row @5xl:gap-4', fullPage ? 'min-h-dvh' : 'min-h-[900px]')}
          >
            {fullPage && <h1 className="sr-only">Navalha & Cia</h1>}
            <Sidebar tab={tab} onTab={openTab} sticky={fullPage}>
              {fullPage && (
                <div className="flex flex-col gap-3">
                  <p className="text-title-small">Cor</p>
                  <div className="grid grid-cols-5 justify-items-center gap-2">
                    <SeedSwatches small label="Cor do tema" seeds={SEEDS} className="contents" />
                    <CustomSeed label="Outra cor" />
                  </div>
                </div>
              )}
            </Sidebar>
            {fullPage && (
              <div className="flex gap-2 overflow-x-auto px-4 pt-3 pb-1 @5xl:hidden">
                <SeedSwatches small label="Cor do tema" seeds={SEEDS} className="flex-nowrap" />
                <CustomSeed label="Outra cor" />
              </div>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-4 px-4 pb-4 @5xl:pl-0">
              {onClients ? (
                <TopBar
                  title="Clientes"
                  searchLabel="Procurar nome ou telemóvel"
                  query={clientQuery}
                  onQuery={setClientQuery}
                  action="Novo cliente"
                  onAction={() => setOverlay('new-client')}
                />
              ) : (
                <TopBar
                  title={isToday ? 'Agenda de hoje' : 'Agenda'}
                  searchLabel="Procurar cliente ou serviço"
                  query={query}
                  onQuery={setQuery}
                  action="Nova marcação"
                  onAction={() => setOverlay('new')}
                >
                  <DayStepper offset={offset} onOffset={setOffset} />
                </TopBar>
              )}
              {onClients ? (
                <>
                  <Surface color={pane} data-region="lista" className="relative flex min-w-0 flex-col gap-4 rounded-2xl p-3 @2xl:p-5">
                    <ClientCarousel
                      // A new set of clients starts from its beginning
                      key={`${clientFilter} ${clientQuery} ${clients.length}`}
                      records={visibleRecords}
                      all={records}
                      filter={clientFilter}
                      onFilter={setClientFilter}
                      selectedId={clientId}
                      onSelect={setClientId}
                    />
                  </Surface>
                  {record ? (
                    <div className="grid flex-1 gap-4 @min-[75rem]:grid-cols-[5fr_6fr]">
                      <div className="flex min-w-0 flex-col gap-4">
                        <Surface color={pane} data-region="perfil do cliente" className="relative flex flex-1 flex-col gap-5 rounded-2xl p-3 @2xl:p-5">
                          <ClientProfile
                            record={record}
                            onEdit={editClient}
                            onBook={() => setOverlay('new')}
                            onRemove={() => setOverlay('remove-client')}
                          />
                        </Surface>
                        <StampCard
                          record={record}
                          onComplete={(id) =>
                            setBookings((list) => list.map((b) => (b.id === id ? { ...b, status: 'completed' } : b)))
                          }
                        />
                      </div>
                      <Surface color={pane} data-region="ficha" className="relative flex min-w-0 flex-col rounded-2xl p-3 @2xl:p-5">
                        <ClientTabs
                          record={record}
                          onChange={(patch) => patchClient(record.client.id, patch)}
                          onOpenAppointment={showAppointment}
                        />
                      </Surface>
                    </div>
                  ) : (
                    <Surface color={pane} className="grid flex-1 place-items-center rounded-2xl p-3 @2xl:p-5">
                      <Muted className="text-body-large">Escolhe um cliente para ver a ficha.</Muted>
                    </Surface>
                  )}
                </>
              ) : (
              <div className="grid flex-1 gap-4 @min-[75rem]:grid-cols-[3fr_2fr]">
                <Surface color={pane} data-region="lista" className="relative flex min-w-0 flex-col gap-4 rounded-2xl p-3 @2xl:p-5">
                  <Metrics open={isToday} />
                      <Filters label="Filtrar marcações" options={FILTERS} value={filter} onChange={setFilter} />
                      <AppointmentList
                        appointments={visible}
                        selectedId={selected?.id}
                        onSelect={selectAppointment}
                        empty={isToday ? 'Nenhuma marcação corresponde ao filtro.' : 'Sem marcações neste dia.'}
                      />
                </Surface>
                <Surface ref={detail} color={pane} data-region="detalhe" className="relative flex min-w-0 flex-col gap-4 rounded-2xl p-3 @2xl:p-5">
                  {selected ? (
                    <Inspector
                      appointment={selected}
                      onCancel={() => setOverlay('cancel')}
                      onChange={(patch) =>
                        setBookings((list) => list.map((b) => (b.id === selected.id ? { ...b, ...patch } : b)))
                      }
                      onNotes={(notes) => patchClient(selected.clientId, { notes })}
                      onEditClient={() => editClient()}
                    />
                  ) : (
                    <Muted className="m-auto text-body-large">Escolhe uma marcação para ver os detalhes.</Muted>
                  )}
                </Surface>
              </div>
              )}
            </div>
            <BottomBar tab={tab} onTab={openTab} />
          </Surface>
        </div>
      </div>

      {selected && <CancelDialog {...toggle('cancel')} appointment={selected} onConfirm={() => cancel(selected)} />}
      {record && <RemoveClientDialog {...toggle('remove-client')} record={record} onConfirm={() => removeClient(record)} />}
      <NewSheet {...toggle('new')} client={onClients ? record?.client : undefined} onCreate={create} />
      <ClientWizard {...toggle('new-client')} clients={clients} onSave={addClient} />
      {editing && (
        <ClientWizard
          {...toggle('edit-client')}
          clients={clients}
          client={editing}
          initialStep={formStep}
          onSave={(fields) => {
            patchClient(editing.id, fields)
            setOverlay(null)
            toast(`Dados de ${fields.name} guardados.`)
          }}
        />
      )}
    </section>
  )
}
