import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/expressiveness/card"
import { TextField } from '@/components/expressiveness/text-field'
import { Button } from "@/components/expressiveness/button"
import { Card } from "@/components/expressiveness/card"
import { SearchBar } from "@/components/expressiveness/search"
import { Surface } from "whatever-expressive-core"
import type { SurfaceRole } from "whatever-expressive-core"

const PARENTS: SurfaceRole[] = [
  'surface',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
  'primary-container',
  'primary',
  'inverse-surface',
]

const Actions = () => (
  <div className="flex flex-wrap gap-2">
    <Button emphasis="high">Save</Button>
    <Button>Share</Button>
    <Button emphasis="low">Skip</Button>
  </div>
)

/** The same children on every surface: nothing here picks a color */
export function AdaptiveDemo() {
  return (
    <section aria-labelledby="adaptive" className="flex flex-col gap-4">
      <h2 id="adaptive" className="text-title-large">
        Adapts to its surface
      </h2>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PARENTS.map((color) => (
          <Surface
            key={color}
            color={color}
            className="flex flex-col gap-4 rounded-lg border border-outline-variant p-4"
          >
            <p className="text-label-large">{color}</p>
            <Actions />
            <Card>
              <CardHeader>
                <CardTitle>Card</CardTitle>
                <CardDescription>One level in</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <SearchBar />
                <TextField variant="filled" label="Name" />
                <Card size="sm">
                  <CardContent className="flex flex-col gap-3">
                    <p>Two levels in</p>
                    <Card size="sm">
                      <CardContent>Three levels in</CardContent>
                    </Card>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </Surface>
        ))}
      </div>
    </section>
  )
}
