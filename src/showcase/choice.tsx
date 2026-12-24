import { ToggleGroup, ToggleGroupItem } from '@/components/expressiveness/toggle-group'

/** Connected button group where exactly one option is always selected */
export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <ToggleGroup
      spacing={0}
      variant="tonal"
      aria-label={label}
      className="w-full"
      value={[value]}
      onValueChange={([next]) => {
        const option = options.find((o) => o.value === next)
        if (option) onChange(option.value)
      }}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          className="px-3"
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
