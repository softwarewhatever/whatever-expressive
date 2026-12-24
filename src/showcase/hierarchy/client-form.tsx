import { useEffect, useRef, useState } from 'react'

import { Checkbox } from '@/components/expressiveness/checkbox'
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
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '@/components/expressiveness/item'
import { LoadingIndicator } from '@/components/expressiveness/loading-indicator'
import { Progress } from '@/components/expressiveness/progress'
import { ScrollField } from '@/components/expressiveness/scroll-field'
import { Shape } from '@/components/expressiveness/shape'
import { TextField } from '@/components/expressiveness/text-field'
import { Button } from "@/components/expressiveness/button"
import { Surface } from "whatever-expressive-core"
import { cn } from "whatever-expressive-core"

import { Choice } from '../choice'
import { ShapePicker, StyleFields } from './client-style'
import {
  BADGES,
  birthdayLabel,
  BLANK,
  CHANNELS,
  FACES,
  fold,
  initials,
  SERVICES,
  type Client,
  type ClientFields,
  type ClientRecord,
} from './data'
import { Setting, StaffSelect } from './inspector'
import type { OverlayProps } from './overlays'

export function RemoveClientDialog({
  open,
  onOpenChange,
  xray,
  record: { client, today },
  onConfirm,
}: OverlayProps & { record: ClientRecord; onConfirm: () => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent lang="pt-PT" showCloseButton={false} data-xray={xray} data-region="diálogo">
        <DialogIcon>
          <Icon name="person_remove" />
        </DialogIcon>
        <DialogHeader>
          <DialogTitle>Remover cliente?</DialogTitle>
          <DialogDescription>
            As notas e o histórico de {client.name} são apagados
            {today.length > 0 && `, tal como o que tem na agenda de hoje (${today.map((b) => b.time).join(', ')})`}.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button emphasis="low" />}>Manter</DialogClose>
          <Button emphasis="high" danger onClick={onConfirm}>
            Remover cliente
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const STEPS = ['Quem é', 'Estilo', 'Preferências', 'Rever']
const LAST = STEPS.length - 1
const BADGE_OPTIONS = BADGES.map((badge) => ({ ...badge, shape: badge.value }))
const CHANNEL_OPTIONS = CHANNELS.map((value) => ({ value, label: value }))
const daysIn = (month: number) => new Date(2024, month, 0).getDate()

type Edit = { draft: ClientFields; edit: (patch: Partial<ClientFields>) => void }

function StepButton({ index, step, onStep }: { index: number; step: number; onStep: (step: number) => void }) {
  const done = index < step
  const current = index === step
  return (
    <li>
      <button
        type="button"
        disabled={!done}
        aria-current={current ? 'step' : undefined}
        onClick={() => onStep(index)}
        className="relative state-layer flex cursor-pointer items-center gap-2 rounded-full p-1 pr-3 focus-ring outline-none disabled:cursor-default"
      >
        <Shape
          name={done ? '9-sided-cookie' : current ? 'sunny' : 'circle'}
          className={cn(
            'grid size-9 place-items-center text-label-large-emphasized',
            done || current ? 'bg-primary text-on-primary' : 'bg-secondary-container text-on-secondary-container',
          )}
        >
          {done ? <Icon name="check" size={20} /> : index + 1}
        </Shape>
        <span className={current ? 'text-label-large-emphasized' : 'text-label-large max-sm:sr-only'}>{STEPS[index]}</span>
      </button>
    </li>
  )
}

function Identity({ draft, edit, nameError, phoneError }: Edit & { nameError?: string; phoneError?: string }) {
  const { birthday } = draft
  return (
    <>
      <div className="flex flex-col gap-0.5">
        <TextField
          variant="filled"
          connected="first"
          label="Nome do cliente"
          value={draft.name}
          onChange={(e) => edit({ name: e.target.value })}
          error={!!nameError}
          errorText={nameError}
        />
        <TextField
          variant="filled"
          connected="last"
          type="tel"
          label="Telemóvel"
          value={draft.phone}
          onChange={(e) => edit({ phone: e.target.value })}
          error={!!phoneError}
          errorText={phoneError}
        />
      </div>
      <ShapePicker
        label="Forma no perfil"
        options={BADGE_OPTIONS}
        value={draft.badge}
        onChange={(badge) => edit({ badge })}
        className="grid-cols-[repeat(auto-fit,minmax(4rem,1fr))]"
      />
      <Setting
        label="Guardar aniversário"
        checked={!!birthday}
        onChange={(on) => edit({ birthday: on ? { day: 1, month: 1 } : undefined })}
      />
      {birthday && (
        <div className="flex items-center justify-center gap-6">
          <ScrollField
            label="Dia"
            min={1}
            max={daysIn(birthday.month)}
            digits={2}
            value={birthday.day}
            onValueChange={(day) => edit({ birthday: { ...birthday, day } })}
          />
          <ScrollField
            label="Mês"
            min={1}
            max={12}
            digits={2}
            value={birthday.month}
            onValueChange={(month) => edit({ birthday: { month, day: Math.min(birthday.day, daysIn(month)) } })}
          />
          <span className="w-36 text-title-medium">{birthdayLabel(birthday)}</span>
        </div>
      )}
    </>
  )
}

function Preferences({ draft, edit }: Edit) {
  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-title-small">Serviços favoritos</p>
        <div role="group" aria-label="Serviços favoritos" className="flex flex-wrap gap-2">
          {SERVICES.map(({ name }) => (
            <FilterChip
              key={name}
              pressed={draft.services.includes(name)}
              onPressedChange={(on) =>
                edit({ services: on ? [...draft.services, name] : draft.services.filter((s) => s !== name) })
              }
            >
              {name}
            </FilterChip>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-title-small">Contactar por</p>
        <Choice label="Contactar por" options={CHANNEL_OPTIONS} value={draft.channel} onChange={(channel) => edit({ channel })} />
      </div>
      <StaffSelect filled label="Profissional preferido" value={draft.staff} onChange={(staff) => edit({ staff })} />
      <TextField
        variant="filled"
        expressive
        multiline
        rows={3}
        label="Notas"
        value={draft.notes}
        onChange={(e) => edit({ notes: e.target.value })}
      />
    </>
  )
}

function Review({ draft, edit, onStep, error }: Edit & { onStep: (step: number) => void; error: boolean }) {
  const { style } = draft
  const rows = [
    [draft.name, [draft.phone, draft.birthday && birthdayLabel(draft.birthday)]],
    [style.face ? `Rosto ${FACES[style.face].label.toLowerCase()}` : 'Rosto por definir', [style.beard, `Lados ${style.sides}`]],
    [draft.services.join(', ') || 'Sem serviços favoritos', [draft.staff, draft.channel]],
  ] as const
  return (
    <>
      <ItemGroup aria-label="Resumo">
        {rows.map(([title, details], i) => (
          <Item key={STEPS[i]} variant="segmented">
            <ItemContent>
              <ItemTitle>{title}</ItemTitle>
              <ItemDescription>{details.filter(Boolean).join(' · ') || 'Sem mais dados'}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button emphasis="low" size="icon" aria-label={`Editar ${STEPS[i].toLowerCase()}`} onClick={() => onStep(i)}>
                <Icon name="edit" />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
      <div>
        <label className="flex cursor-pointer items-center gap-4 text-body-large">
          <Checkbox
            checked={draft.consent}
            onCheckedChange={(consent) => edit({ consent })}
            aria-invalid={error || undefined}
            aria-describedby={error ? 'consent-error' : undefined}
          />
          O cliente autoriza guardar estes dados.
        </label>
        {error && (
          <p id="consent-error" role="alert" className="pt-1 pl-9 text-body-small text-error">
            Confirma a autorização para guardar.
          </p>
        )}
      </div>
    </>
  )
}

type FormProps = {
  client?: Client
  clients: Client[]
  initialStep?: number
  onSave: (fields: ClientFields) => void
}

function Form({ client, clients, initialStep = 0, onSave }: FormProps) {
  const [draft, setDraft] = useState<ClientFields>(client ?? BLANK)
  const [step, setStep] = useState(initialStep)
  const [tried, setTried] = useState(false)
  const [saving, setSaving] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const edit = (patch: Partial<ClientFields>) => setDraft((old) => ({ ...old, ...patch }))
  const go = (next: number) => {
    setStep(next)
    setTried(false)
    heading.current?.focus()
  }

  const name = draft.name.trim()
  // Bookings find their client by name, so two cannot share one
  const taken = clients.some((c) => c.id !== client?.id && fold(c.name) === fold(name))
  const nameError = taken ? 'Já existe um cliente com este nome.' : tried && !name ? 'Escreve o nome.' : undefined
  const digits = draft.phone.replace(/\s/g, '')
  const badPhone = digits !== '' && !/^\d{9}$/.test(digits)

  const submit = () => {
    const blocked = !name || taken || badPhone
    if (blocked && step !== 0) setStep(0)
    setTried(true)
    if (blocked || (step === LAST && !draft.consent)) return
    if (step < LAST) return go(step + 1)
    setSaving(true)
    // There is no server here: long enough to see the indicator
    timer.current = window.setTimeout(() => {
      const phone = digits.replace(/(\d{3})(?=\d)/g, '$1 ')
      const { badge, birthday, style, services, channel, staff, consent } = draft
      onSave({ name, phone, notes: draft.notes.trim(), badge, birthday, style, services, channel, staff, consent })
    }, 1100)
  }

  return (
    <>
      <Surface
        color="primary"
        data-region="pré-visualização"
        className="relative flex w-72 shrink-0 flex-col items-center justify-center gap-6 p-6 text-center max-md:hidden"
      >
        <Shape
          name={step === 1 && draft.style.face ? FACES[draft.style.face].shape : draft.badge}
          className="grid size-52 place-items-center bg-primary-container text-display-large-emphasized text-on-primary-container"
        >
          {name ? initials(name) : <Icon name="person" size={72} />}
        </Shape>
        <div className="w-full">
          <p className="line-clamp-2 text-headline-small-emphasized">{name || 'Novo cliente'}</p>
          <p>{draft.services.join(' · ') || draft.style.beard}</p>
        </div>
      </Surface>

      <form
        noValidate
        className="flex min-w-0 flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
      >
        <div className="flex flex-col gap-4 px-6 pt-6">
          <DialogTitle>{client ? 'Editar cliente' : 'Novo cliente'}</DialogTitle>
          <ol className="-ml-1 flex flex-wrap justify-between">
            {STEPS.map((label, index) => (
              <StepButton key={label} index={index} step={saving ? STEPS.length : step} onStep={go} />
            ))}
          </ol>
          <Progress
            variant="wavy"
            aria-label="Progresso do formulário"
            value={saving ? null : step + 1}
            max={STEPS.length}
          />
        </div>

        {saving ? (
          <div role="status" className="flex flex-1 flex-col items-center justify-center gap-6 text-title-medium">
            <LoadingIndicator variant="contained" size={112} aria-hidden />
            A guardar a ficha…
          </div>
        ) : (
          <>
            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
              <h3 ref={heading} tabIndex={-1} className="sr-only">
                Passo {step + 1} de {STEPS.length}: {STEPS[step]}
              </h3>
              {step === 0 && (
                <Identity
                  draft={draft}
                  edit={edit}
                  nameError={nameError}
                  phoneError={tried && badPhone ? 'Usa 9 algarismos.' : undefined}
                />
              )}
              {step === 1 && <StyleFields value={draft.style} onChange={(style) => edit({ style })} />}
              {step === 2 && <Preferences draft={draft} edit={edit} />}
              {step === LAST && <Review draft={draft} edit={edit} onStep={go} error={tried && !draft.consent} />}
            </div>
            <div className="flex justify-end gap-2 px-6 pb-6">
              <DialogClose render={<Button emphasis="low" className="mr-auto" />}>Descartar</DialogClose>
              {step > 0 && <Button onClick={() => go(step - 1)}>Voltar</Button>}
              <Button emphasis="high" type="submit">
                {step < LAST ? 'Continuar' : 'Guardar cliente'}
              </Button>
            </div>
          </>
        )}
      </form>
    </>
  )
}

/** Adds a client, or edits the one it is given, in four steps */
export function ClientWizard({ open, onOpenChange, xray, ...form }: OverlayProps & FormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        lang="pt-PT"
        showCloseButton={false}
        data-xray={xray}
        data-region="formulário"
        className="flex h-[min(48rem,calc(100dvh-2rem))] w-full max-w-[60rem] flex-row gap-0 overflow-hidden p-0 sm:max-w-[60rem]"
      >
        <Form {...form} />
      </DialogContent>
    </Dialog>
  )
}
