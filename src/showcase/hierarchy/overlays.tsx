import { useState } from 'react'

import { FilterChip } from '@/components/expressiveness/chip'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
} from '@/components/expressiveness/dialog'
import { Icon } from "whatever-expressive-core"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/expressiveness/sheet'
import { TextField } from '@/components/expressiveness/text-field'
import { Button } from "@/components/expressiveness/button"
import { Surface } from "whatever-expressive-core"

import { euro, SERVICES, STAFF, type Appointment, type Booking, type Client } from './data'
import { StaffSelect } from './inspector'
import { Muted } from './parts'

export type OverlayProps = { open: boolean; onOpenChange: (open: boolean) => void; xray?: '' }

export function CancelDialog({
  open,
  onOpenChange,
  xray,
  appointment: a,
  onConfirm,
}: OverlayProps & { appointment: Appointment; onConfirm: () => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent lang="pt-PT" showCloseButton={false} data-xray={xray} data-region="diálogo">
        <DialogIcon>
          <Icon name="event_busy" />
        </DialogIcon>
        <DialogHeader>
          <DialogTitle>Cancelar marcação?</DialogTitle>
          <DialogDescription>
            {a.client.name} tem {a.service.toLowerCase()} às {a.time} com {a.staff}. A hora fica livre
            {a.deposit > 0 && ` e o sinal de ${euro(a.deposit)} é devolvido`}.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button emphasis="low" />}>Manter</DialogClose>
          <Button emphasis="high" danger onClick={onConfirm}>
            Cancelar marcação
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** What the form knows; the screen finds or adds the client */
export type NewBooking = { booking: Omit<Booking, 'clientId'>; name: string; phone: string; notes: string }

function NewForm({ client: preset, onCreate }: { client?: Client; onCreate: (created: NewBooking) => void }) {
  const [service, setService] = useState(SERVICES[2])
  const [name, setName] = useState(preset?.name ?? '')
  const [phone, setPhone] = useState(preset?.phone ?? '')
  const [time, setTime] = useState('16:30')
  const [staff, setStaff] = useState(preset?.staff ?? STAFF[0])
  const [notes, setNotes] = useState('')

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(e) => {
        e.preventDefault()
        onCreate({
          name: name.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
          booking: {
            id: crypto.randomUUID(),
            time,
            minutes: service.minutes,
            service: service.name,
            tags: service.tags,
            lines: [{ name: service.name, price: service.price }],
            deposit: 0,
            staff,
            status: 'pending',
            reminder: true,
            requireDeposit: false,
          },
        })
      }}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 pt-1 pb-6">
        <div role="group" aria-label="Serviço" className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <FilterChip key={s.name} pressed={s === service} onPressedChange={() => setService(s)}>
              {s.name}
            </FilterChip>
          ))}
        </div>
        <div className="flex flex-col gap-0.5">
          <TextField
            variant="filled"
            connected="first"
            required
            pattern=".*\S.*"
            label="Nome do cliente"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            variant="filled"
            connected="middle"
            type="tel"
            label="Telemóvel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <TextField
            variant="filled"
            connected="middle"
            required
            type="time"
            label="Hora"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <TextField
            variant="filled"
            connected="last"
            multiline
            rows={2}
            label="Notas"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
        <StaffSelect filled value={staff} onChange={setStaff} />
        <Surface data-region="resumo" className="relative flex items-center justify-between rounded-md p-4">
          <span>
            <span className="block text-title-small">{service.name}</span>
            <Muted className="text-body-small">{service.minutes} min</Muted>
          </span>
          <span className="text-title-large-emphasized tabular-nums">{euro(service.price)}</span>
        </Surface>
      </div>
      <SheetFooter className="justify-end">
        <SheetClose render={<Button emphasis="low" />}>Descartar</SheetClose>
        <Button emphasis="high" type="submit">
          Guardar marcação
        </Button>
      </SheetFooter>
    </form>
  )
}

export function NewSheet({
  open,
  onOpenChange,
  xray,
  client,
  onCreate,
}: OverlayProps & { client?: Client; onCreate: (created: NewBooking) => void }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        lang="pt-PT"
        showCloseButton={false}
        data-xray={xray}
        data-region="painel"
        className="data-[side=right]:w-[min(100%,28rem)]"
      >
        <SheetHeader>
          <SheetTitle>Nova marcação</SheetTitle>
          <SheetDescription>Hoje, 24 de dezembro, no Chiado</SheetDescription>
        </SheetHeader>
        <SheetClose render={<Button emphasis="low" size="icon" className="absolute top-4 right-4" aria-label="Fechar" />}>
          <Icon name="close" />
        </SheetClose>
        <NewForm client={client} onCreate={onCreate} />
      </SheetContent>
    </Sheet>
  )
}
