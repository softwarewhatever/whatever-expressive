# `whatever-expressive`

Open, editable **Material 3 Expressive** UI components (72 pure M3 components) distributed as a **shadcn-compatible registry**, powered by [`whatever-expressive-core`](../whatever-expressive-core).

## Architecture

- **`whatever-expressive-core`** (closed, updatable npm package): dynamic color engine, `surfaceTint`, adaptive nested surfaces (`data-surface="auto"`), design tokens (Google Sans Flex & JetBrains Mono), `<M3eProvider>`, `<M3ThemeScope>`, `<Surface>`, `<Icon>`, `<Ripple>`, `cn()`, and ESLint rules.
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

### Option 1 — Namespace in `components.json`

```json
{
  "registries": {
    "@whatever-expressive": "https://your-host.com/r/{name}.json"
  }
}
```

```bash
npx shadcn add @whatever-expressive/core
npx shadcn add @whatever-expressive/button @whatever-expressive/card @whatever-expressive/dialog
```

### Option 2 — Direct URL

```bash
npx shadcn add https://your-host.com/r/core.json
npx shadcn add https://your-host.com/r/button.json
```

Components are installed to `components/expressiveness/`, so they never overwrite shadcn's own files in `components/ui/`:

```tsx
import { Button } from '@/components/expressiveness/button'
```

Then wrap your app in `<M3eProvider>`:

```tsx
import { M3eProvider } from 'whatever-expressive-core'

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <M3eProvider primary="#0B57D0" mode="system">
      {children}
    </M3eProvider>
  )
}
```

## Scripts

- `pnpm dev` — run the showcase locally.
- `pnpm build` — type-check and build the showcase (`dist/`).
- `pnpm lint` — run ESLint with `whatever-expressive-core/eslint`.
- `pnpm registry:build` — generate `public/r/registry.json`, `public/r/core.json`, and 72 component JSON files.

## Credits & License

MIT License. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE) for upstream attributions (`Crysta1221/shadcn-m3e`, Compose Material 3, Material Web, `@material/material-color-utilities`, `shadcn/ui`, Material Symbols, Google Sans Flex, and JetBrains Mono).
