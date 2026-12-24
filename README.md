# `whatever-expressive`

Open, editable **Material 3 Expressive** UI components (72 pure M3 components) distributed as a **shadcn-compatible registry**, powered by [`whatever-expressive-core`](../whatever-expressive-core).

## Architecture

- **`whatever-expressive-core`** (closed, updatable npm package): dynamic color engine, `surfaceTint`, adaptive nested surfaces (`data-surface="auto"`), design tokens (Google Sans Flex & JetBrains Mono), `<ExpressivenessProvider>`, `<M3ThemeScope>`, `<Surface>`, `<Icon>`, `<Ripple>`, `cn()`, and ESLint rules.
- **`whatever-expressive`** (this repo — open UI registry + showcase): 72 pure Material 3 components built on `@base-ui/react` and `whatever-expressive-core`. Every component uses relative sibling imports (`./button`) so it drops cleanly into any consumer project.

## Building & Hosting the Registry

```bash
pnpm install
# Using @whatever-expressive/* namespace format (recommended for shadcn v3/v4):
pnpm registry:build

# Or with absolute URLs for direct `npx shadcn add <url>`:
REGISTRY_BASE_URL=https://your-host.com/r pnpm registry:build

# Build the showcase + copy public/r/ into dist/r/:
pnpm build
```

Deploy `dist/` to GitHub Pages, Vercel, or Cloudflare Pages.

## Installing in a Consumer Project

### New project

```bash
pnpm dlx shadcn@latest init -t vite -n my-app --defaults
cd my-app
pnpm dlx shadcn@latest add softwarewhatever/whatever-expressive/all
```

Then replace everything in `src/index.css` with the two imports below. shadcn's starter theme comes after ours and would override its fonts, background, and corner sizes:

```css
@import "tailwindcss";
@import "whatever-expressive-core/styles.css";
```

Finally, replace the template's `<ThemeProvider>` in `src/main.tsx` with [`<ExpressivenessProvider>`](#provider).

### Option 1 — From GitHub

No setup in `components.json` needed. Every component also installs `whatever-expressive-core` and adds its CSS import:

```bash
# Everything
pnpm dlx shadcn@latest add softwarewhatever/whatever-expressive/all

# Or only what you need
pnpm dlx shadcn@latest add softwarewhatever/whatever-expressive/button
```

### Option 2 — Namespace in `components.json`

```json
{
  "registries": {
    "@whatever-expressive": "https://your-host.com/r/{name}.json"
  }
}
```

```bash
npx shadcn add @whatever-expressive/all
npx shadcn add @whatever-expressive/button @whatever-expressive/card @whatever-expressive/dialog
```

### Option 3 — Direct URL

```bash
npx shadcn add https://your-host.com/r/all.json
npx shadcn add https://your-host.com/r/button.json
```

Components are installed to `components/expressiveness/`, so they never overwrite shadcn's own files in `components/ui/`:

```tsx
import { Button } from '@/components/expressiveness/button'
```

### Provider

Wrap your app in `<ExpressivenessProvider>`:

```tsx
import { ExpressivenessProvider } from 'whatever-expressive-core'

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <ExpressivenessProvider primary="#0B57D0" mode="system">
      {children}
    </ExpressivenessProvider>
  )
}
```

### Other languages

The pickers, dialogs and sheets are in English until you pass their words. The pickers take `locale` for names and the order of a typed date, and `labels` for the rest. Dialogs and sheets take `closeLabel`:

```tsx
<DatePickerModal
  locale="pt-PT"
  title="Escolha uma data"
  labels={{ cancel: 'Cancelar', enterDate: 'Escreva a data' }}
/>
<TimePicker hour24 title="Escolha a hora" labels={{ cancel: 'Cancelar' }} />
<DialogContent closeLabel="Fechar">…</DialogContent>
```

## Scripts

- `pnpm dev` — run the showcase locally.
- `pnpm build` — type-check and build the showcase (`dist/`).
- `pnpm lint` — run ESLint with `whatever-expressive-core/eslint`.
- `pnpm registry:build` — generate `registry.json` (read by shadcn from GitHub; commit it after changing components), `public/r/registry.json`, `public/r/core.json`, `public/r/license.json`, `public/r/all.json`, and 72 component JSON files.

## Credits & License

This project started from **[shadcn M3E](https://github.com/Crysta1221/shadcn-m3e) by [Crysta1221](https://github.com/Crysta1221)**, and builds on the work of:

| Project | Author | License | Used for |
| --- | --- | --- | --- |
| [shadcn M3E](https://github.com/Crysta1221/shadcn-m3e) | Crysta1221 | MIT | The library this project started from |
| [m3e](https://github.com/matraic/m3e) | matraic | MIT | Shape library, press morph, progress, button groups |
| [M3E Canvas](https://github.com/lnkiai/m3e-canvas) | lnkiai | MIT | Loading indicator shapes and morph model |
| [m3-loading-indicator](https://github.com/Aler1x/m3-loading-indicator) | Alerix | Apache-2.0 | TypeScript port of the Android loading indicator |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | shadcn | MIT | Component APIs and utility CSS |
| [Compose Material 3](https://github.com/androidx/androidx) | The Android Open Source Project | Apache-2.0 | Design tokens, dimensions, and behavior |
| [Material Components for Android](https://github.com/material-components/material-components-android) | The Android Open Source Project | Apache-2.0 | Original loading indicator |
| [Material Web](https://github.com/material-components/material-web) | Google | Apache-2.0 | Press ripple |
| [Material Color Utilities](https://github.com/material-foundation/material-color-utilities) | Google | Apache-2.0 | Dynamic color |
| [Material Symbols](https://github.com/google/material-design-icons) | Google | Apache-2.0 | Icons |
| [Google Sans Flex](https://github.com/googlefonts/googlesans-flex) | The Google Sans Flex Project Authors | OFL-1.1 | Typeface |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | The JetBrains Mono Project Authors | OFL-1.1 | Monospaced typeface |

It also depends on Base UI, React, Tailwind CSS, tw-animate-css, class-variance-authority, cn, cmdk, date-fns, Embla Carousel, input-otp, React DayPicker, react-resizable-panels, Recharts, Iconify, and Fontsource.

`whatever-expressive` is released under the [MIT License](./LICENSE). See [NOTICE](./NOTICE) and [licenses/](./licenses) for the full attributions and license texts. Every component installed from the registry carries a credit header and adds `LICENSE.txt`, `NOTICE.txt`, and `licenses/` next to it; please keep them.
