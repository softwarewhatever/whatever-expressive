import type { ReactNode } from 'react'

import { M3Button as Button } from "@/components/expressiveness/button"
import { M3Card as Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/expressiveness/card"
import { useColorMode } from "whatever-expressive-core"
import { Icon } from "whatever-expressive-core"
import {
  SHAPE_SCALE,
  useM3Theme,
  type ContrastSetting,
  type MotionScheme,
} from "whatever-expressive-core"
import { Slider } from '@/components/expressiveness/slider'
import { toast } from '@/components/expressiveness/sonner'
import { seedPresets, testSeeds } from "./seeds"

import { Choice } from './choice'
import { ColorStyleSelect, SeedSwatches } from './theme-controls'

const modes = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
] as const

const contrasts: { value: ContrastSetting; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'standard', label: 'Standard' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

const motions: { value: MotionScheme; label: string }[] = [
  { value: 'expressive', label: 'Expressive' },
  { value: 'standard', label: 'Standard' },
]

function Setting({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="text-title-small">{title}</h3>
      {children}
    </div>
  )
}

export function ThemePanel() {
  const { theme, updateTheme, setSeedColor, resetTheme, css } = useM3Theme()
  const { mode, setMode } = useColorMode()

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(css)
      toast('Theme CSS copied')
    } catch {
      toast("Couldn't copy. Allow clipboard access and try again.")
    }
  }

  return (
    <Card size="lg" data-surface="surface-container" className="rounded-2xl bg-surface-container">
      <CardHeader>
        <CardTitle>
          <h2>Theme</h2>
        </CardTitle>
        <CardDescription>
          Every component on this page follows these settings.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        <Setting title="Seed color">
          <SeedSwatches label="Seed colors" seeds={seedPresets} />
          <p className="text-body-small text-on-surface-variant">Hard to theme</p>
          <SeedSwatches label="Test colors" seeds={testSeeds} />
          <label className="flex w-fit cursor-pointer items-center gap-3 text-body-medium">
            <input
              type="color"
              value={theme.source.primary}
              onChange={(event) => setSeedColor(event.target.value)}
              className="h-10 w-14 cursor-pointer rounded-sm focus-ring"
            />
            Custom color
          </label>
        </Setting>

        <Setting title="Color style">
          <ColorStyleSelect />
          {theme.variant === 'baseline' && (
            <p className="text-body-small text-on-surface-variant">
              Baseline is a fixed scheme. Pick a seed color to leave it.
            </p>
          )}
        </Setting>

        <Setting title="Mode">
          <Choice label="Mode" options={modes} value={mode} onChange={setMode} />
        </Setting>

        <Setting title="Contrast">
          <Choice
            label="Contrast"
            options={contrasts}
            value={theme.contrast}
            onChange={(contrast) => updateTheme({ contrast })}
          />
        </Setting>

        <Setting title="Motion">
          <Choice
            label="Motion"
            options={motions}
            value={theme.motion}
            onChange={(motion) => updateTheme({ motion })}
          />
        </Setting>

        <Setting title="Corner scale">
          <Slider
            aria-label="Corner scale"
            showValueLabel
            min={SHAPE_SCALE.min}
            max={SHAPE_SCALE.max}
            step={0.1}
            value={[theme.shapeScale]}
            onValueChange={(value) =>
              updateTheme({ shapeScale: [value].flat()[0] })
            }
          />
        </Setting>

        <div className="flex flex-wrap gap-2 md:col-span-full">
          <Button variant="tonal" onClick={copyCss}>
            <Icon name="content_copy" />
            Copy CSS
          </Button>
          <Button variant="text" onClick={resetTheme}>
            Reset theme
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
