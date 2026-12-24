import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'

import { Icon } from "whatever-expressive-core"
import { Shape, type ShapeName } from '@/components/expressiveness/shape'
import { Slider } from '@/components/expressiveness/slider'
import { Button } from "@/components/expressiveness/button"
import { Surface } from "whatever-expressive-core"
import { cn } from "whatever-expressive-core"

import { Choice } from '../choice'
import { BEARDS, FACES, type Face, type Style } from './data'
import { Muted } from './parts'

/** Radio buttons drawn as Material shapes */
export function ShapePicker<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string
  options: readonly { value: T; label: string; shape: ShapeName }[]
  value?: T
  onChange: (value: T) => void
  className?: string
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="pb-2 text-title-small">{label}</legend>
      <RadioGroup
        aria-label={label}
        value={value ?? ''}
        onValueChange={(next) => {
          const option = options.find((o) => o.value === next)
          if (option) onChange(option.value)
        }}
        className={cn('grid gap-1', className)}
      >
        {options.map((option) => {
          const checked = option.value === value
          return (
            <Radio.Root
              key={option.value}
              value={option.value}
              aria-label={option.label}
              className="relative state-layer flex cursor-pointer flex-col items-center gap-1 rounded-lg px-1 py-2 focus-ring outline-none"
            >
              <Shape
                name={option.shape}
                className={cn('grid size-11 place-items-center', checked ? 'bg-primary text-on-primary' : 'bg-outline')}
              >
                {checked && <Icon name="check" size={20} />}
              </Shape>
              <span className={checked ? 'text-label-medium-emphasized' : 'text-label-medium'}>{option.label}</span>
            </Radio.Root>
          )
        })}
      </RadioGroup>
    </fieldset>
  )
}

const FACE_OPTIONS = (Object.keys(FACES) as Face[]).map((value) => ({ value, ...FACES[value] }))
const BEARD_OPTIONS = BEARDS.map((value) => ({ value, label: value }))

const sidesLabel = (sides: number) => (sides ? `Pente ${sides}` : 'À navalha')
const volumeLabel = (volume: number) => (volume === 0 ? 'Natural' : volume > 0 ? `+${volume}` : `${volume}`)

const Heading = ({ children, value }: { children: string; value: string }) => (
  <p aria-hidden className="flex justify-between text-title-small">
    {children}
    <Muted className="text-label-large tabular-nums">{value}</Muted>
  </p>
)

/** The cut: used in the client's file and in the form */
export function StyleFields({ value: style, onChange }: { value: Style; onChange: (style: Style) => void }) {
  const face = style.face && FACES[style.face]
  const suits = face && face.sides === style.sides && face.volume === style.volume
  return (
    <>
      <ShapePicker
        label="Formato do rosto"
        options={FACE_OPTIONS}
        value={style.face}
        onChange={(next) => onChange({ ...style, face: next })}
        className="grid-cols-[repeat(auto-fit,minmax(4.5rem,1fr))]"
      />
      {face && (
        <Surface data-region="sugestão" className="relative flex min-h-16 items-center gap-3 rounded-lg px-4 py-2">
          <Shape name={face.shape} className="size-8 bg-tertiary" />
          <span className="min-w-0 flex-1">{face.tip}</span>
          <Button
            emphasis="low"
            disabled={suits}
            onClick={() => onChange({ ...style, sides: face.sides, volume: face.volume })}
          >
            {suits ? 'Aplicado' : 'Aplicar'}
          </Button>
        </Surface>
      )}
      <div className="flex flex-col gap-2">
        <Heading value={sidesLabel(style.sides)}>Lados</Heading>
        <Slider
          size="md"
          stops
          min={0}
          max={8}
          icon={<Icon name="content_cut" />}
          aria-label="Lados"
          getAriaValueText={(_, sides) => sidesLabel(sides)}
          value={[style.sides]}
          onValueChange={(next) => onChange({ ...style, sides: [next].flat()[0] })}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Heading value={volumeLabel(style.volume)}>Volume em cima</Heading>
        <Slider
          centered
          min={-50}
          max={50}
          step={5}
          aria-label="Volume em cima"
          getAriaValueText={(_, volume) => volumeLabel(volume)}
          value={[style.volume]}
          onValueChange={(next) => onChange({ ...style, volume: [next].flat()[0] })}
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-title-small">Barba</p>
        <Choice label="Barba" options={BEARD_OPTIONS} value={style.beard} onChange={(beard) => onChange({ ...style, beard })} />
      </div>
    </>
  )
}
