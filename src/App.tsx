import { useSyncExternalStore } from 'react'

import { AppBar, useScrolled } from '@/components/expressiveness/app-bar'
import { Card } from '@/components/expressiveness/card'
import { AdaptiveDemo } from '@/showcase/adaptive'
import { Choice } from '@/showcase/choice'
import { Credits } from '@/showcase/credits'
import { Demos } from '@/showcase/demos'
import { HierarchyStressTest } from '@/showcase/hierarchy'
import { ThemePanel } from '@/showcase/theme-panel'

const VIEWS = [
  { value: 'components', label: 'Components' },
  { value: 'hierarchy', label: 'Hierarchy stress test' },
] as const

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function App() {
  const scrolled = useScrolled()
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => '',
  )
  const hierarchy = hash === '#hierarchy'

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Card className="m-2 p-4" interactive>
        <h1 className="text-headline-small-emphasized">Material 3 Expressive</h1>
      </Card>

      <AppBar
        className="sticky top-0 z-10"
        scrolled={scrolled}
        title="Material 3 Expressive"
      />
      <main
        className={`mx-auto flex w-full flex-col gap-4 px-4 pt-2 pb-12 sm:px-6 ${hierarchy ? 'max-w-[1600px]' : 'max-w-7xl'}`}
      >
        <div className="w-full max-w-md">
          <Choice
            label="View"
            options={VIEWS}
            value={hierarchy ? 'hierarchy' : 'components'}
            onChange={(view) => (window.location.hash = view)}
          />
        </div>
        <ThemePanel />
        {hierarchy ? (
          <HierarchyStressTest />
        ) : (
          <>
            <AdaptiveDemo />
            <Demos />
          </>
        )}
        <Credits />
      </main>
    </div>
  )
}

export default App
