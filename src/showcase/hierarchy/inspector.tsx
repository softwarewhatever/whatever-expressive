import type * as React from 'react'

import { M3Button as BaseButton } from "@/components/expressiveness/button"
import { CardContent } from "@/components/expressiveness/card"
import { Icon } from "whatever-expressive-core"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/expressiveness/select'
import { toast } from '@/components/expressiveness/sonner'
import { Switch } from '@/components/expressiveness/switch'
import { TextField } from '@/components/expressiveness/text-field'
import { Button } from "@/components/expressiveness/button"
import { Card } from "@/components/expressiveness/card"
import { Surface } from "whatever-expressive-core"

import { euro, STAFF, total, type Appointment, type Booking, type Client } from './data'
import { ClientAvatar, Muted, StatusTag } from './parts'

const CONTACT = [
  { icon: 'call', label: 'Ligar' },
  { icon: 'chat', label: 'WhatsApp' },
]

/** `filled` matches the expressive filled text fields */
export function StaffSelect({
  value,
  onChange,
  filled,
  label = 'Profissional responsável',
}: {
  value: string
  onChange: (value: string) => void
  filled?: boolean
  label?: string
}) {
  return (
    <Select value={value} onValueChange={(next) => next && onChange(next)}>
      <SelectTrigger
        label={label}
        variant={filled ? 'filled' : 'outlined'}
        className={
          filled
            ? 'w-full rounded-lg border-2 border-transparent bg-(--field-fill-expressive) hover:border-transparent focus-visible:shadow-none data-popup-open:shadow-none'
            : 'w-full'
        }
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STAFF.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function Setting({ label, checked, onChange }: { label: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 text-body-large">
      {label}
      <Switch checked={checked} onCheckedChange={onChange} icons />
    </label>
  )
}

export function ClientHeader({
  client,
  status,
  onEdit,
}: {
  client: Client
  status?: React.ComponentProps<typeof StatusTag>['status']
  onEdit: () => void
}) {
  return (
    <div className="flex items-start gap-4">
      <ClientAvatar name={client.name} size="lg" />
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-title-large-emphasized">{client.name}</h3>
        <Muted className="block pb-2 tabular-nums">{client.phone ? `+351 ${client.phone}` : 'Sem telemóvel'}</Muted>
        {status && <StatusTag status={status} />}
      </div>
      <div className="flex">
        {CONTACT.map(({ icon, label }) => (
          <Button
            key={icon}
            emphasis="low"
            size="icon"
            aria-label={label}
            disabled={!client.phone}
            onClick={() => toast(`${label}: ${client.name}`)}
          >
            <Icon name={icon} />
          </Button>
        ))}
        <Button emphasis="low" size="icon" aria-label="Editar cliente" onClick={onEdit}>
          <Icon name="edit" />
        </Button>
      </div>
    </div>
  )
}

export function Inspector({
  appointment: a,
  onChange,
  onNotes,
  onEditClient,
  onCancel,
}: {
  appointment: Appointment
  onChange: (patch: Partial<Booking>) => void
  onNotes: (notes: string) => void
  onEditClient: () => void
  onCancel: () => void
}) {
  const settled = a.arrived || a.status === 'completed'
  return (
    <>
      <ClientHeader client={a.client} status={a.status} onEdit={onEditClient} />

      <Card data-region="serviços" className="gap-3">
        <CardContent className="flex flex-col gap-2">
          <h4 className="flex justify-between gap-2 text-title-small">
            Serviços incluídos
            <Muted className="text-body-small tabular-nums">
              {a.time} · {a.minutes} min
            </Muted>
          </h4>
          {a.lines.map((line) => (
            <p key={line.name} className="flex justify-between gap-4 text-body-medium">
              {line.name}
              <span className="shrink-0 tabular-nums">{euro(line.price)}</span>
            </p>
          ))}
        </CardContent>
        <CardContent>
          <Surface data-region="total" className="relative flex justify-between rounded-sm px-3 py-2 tabular-nums">
            <span>
              <Muted className="block text-body-small">Subtotal {euro(total(a))}</Muted>
              <Muted className="block text-body-small">Sinal pago {euro(a.deposit)}</Muted>
            </span>
            <span className="text-right">
              <Muted className="block text-body-small">Por pagar</Muted>
              <span className="text-title-medium-emphasized">{euro(total(a) - a.deposit)}</span>
            </span>
          </Surface>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 pt-2">
        <TextField
          multiline
          rows={3}
          label="Notas internas do cliente"
          value={a.client.notes}
          onChange={(e) => onNotes(e.target.value)}
        />
        <StaffSelect value={a.staff} onChange={(staff) => onChange({ staff })} />
        <Setting
          label="Enviar lembrete por WhatsApp"
          checked={a.reminder}
          onChange={(reminder) => onChange({ reminder })}
        />
        <Setting
          label="Exigir sinal antecipado"
          checked={a.requireDeposit}
          onChange={(requireDeposit) => onChange({ requireDeposit })}
        />
      </div>

      <div className="mt-auto flex flex-col gap-2 border-t border-outline-variant pt-4">
        <Button
          emphasis="high"
          disabled={settled}
          onClick={() => {
            onChange({ arrived: true, status: 'confirmed' })
            toast(`${a.client.name} chegou.`)
          }}
        >
          {a.arrived ? 'Chegada confirmada' : 'Confirmar chegada'}
        </Button>
        <div className="flex flex-wrap gap-2">
          <BaseButton variant="tonal" className="flex-1" onClick={() => toast('Escolhe a nova hora na agenda.')}>
            Reagendar
          </BaseButton>
          {/* The clearer border: outline-variant is meant for decoration */}
          <Button className="flex-1 border-outline" onClick={() => toast('Link copiado.')}>
            Partilhar link
          </Button>
          <Button emphasis="low" danger onClick={onCancel}>
            Cancelar
          </Button>
        </div>
      </div>
    </>
  )
}
