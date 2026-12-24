import { Icon } from "whatever-expressive-core"
import { useM3Theme } from "whatever-expressive-core"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/expressiveness/select'
import type { SchemeVariant } from "whatever-expressive-core"
import { cn } from "whatever-expressive-core"

const variants: { value: SchemeVariant; label: string }[] = [
  { value: 'baseline', label: 'Baseline' },
  { value: 'tonalSpot', label: 'Tonal spot' },
  { value: 'expressive', label: 'Expressive' },
  { value: 'vibrant', label: 'Vibrant' },
  { value: 'neutral', label: 'Neutral' },
  { value: 'fidelity', label: 'Fidelity' },
  { value: 'content', label: 'Content' },
  { value: 'rainbow', label: 'Rainbow' },
  { value: 'fruitSalad', label: 'Fruit salad' },
  { value: 'monochrome', label: 'Monochrome' },
]

/** Perceived brightness, so the check mark shows on any swatch */
const isLight = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b > 140
}

export function SeedSwatches({
  label,
  seeds,
  small,
  className,
}: {
  label: string
  seeds: readonly { name: string; hex: string }[]
  small?: boolean
  className?: string
}) {
  const { theme, setSeedColor } = useM3Theme()
  const current = theme.source.primary.toUpperCase()
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap items-center gap-2', className)}>
      {seeds.map(({ name, hex }) => {
        const selected = current === hex.toUpperCase()
        return (
          <button
            key={hex}
            type="button"
            aria-label={name}
            title={`${name} ${hex}`}
            aria-pressed={selected}
            onClick={() => setSeedColor(hex)}
            className={cn(
              'grid shrink-0 cursor-pointer place-items-center border border-outline focus-ring transition-shape aria-pressed:rounded-md',
              small ? 'size-9 rounded-[18px]' : 'size-12 rounded-[24px]',
            )}
            style={{ backgroundColor: hex, color: isLight(hex) ? 'black' : 'white' }}
          >
            {selected && <Icon name="check" />}
          </button>
        )
      })}
    </div>
  )
}

/** Any other color; made to sit at the end of small `SeedSwatches` */
export function CustomSeed({ label, className }: { label: string; className?: string }) {
  const { theme, setSeedColor } = useM3Theme()
  return (
    <label
      className={cn(
        'relative state-layer grid size-9 shrink-0 place-items-center rounded-full border border-outline has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary',
        className,
      )}
    >
      <Icon name="palette" size={20} />
      <input
        type="color"
        aria-label={label}
        value={theme.source.primary}
        onChange={(event) => setSeedColor(event.target.value)}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
    </label>
  )
}

export function ColorStyleSelect() {
  const { theme, updateTheme } = useM3Theme()
  return (
    <Select items={variants} value={theme.variant} onValueChange={(variant) => variant && updateTheme({ variant })}>
      <SelectTrigger aria-label="Color style" className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {variants.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
