type Credit = { name: string; by: string; href: string; license: string; what: string }

/** Keep in step with NOTICE */
const DERIVED: Credit[] = [
  {
    name: 'shadcn M3E',
    by: 'Crysta1221',
    href: 'https://github.com/Crysta1221/shadcn-m3e',
    license: 'MIT',
    what: 'The library this project started from',
  },
  {
    name: 'm3e',
    by: 'matraic',
    href: 'https://github.com/matraic/m3e',
    license: 'MIT',
    what: 'Shape library, press morph, progress, button groups',
  },
  {
    name: 'M3E Canvas',
    by: 'lnkiai',
    href: 'https://github.com/lnkiai/m3e-canvas',
    license: 'MIT',
    what: 'Loading indicator shapes and morph model',
  },
  {
    name: 'm3-loading-indicator',
    by: 'Alerix',
    href: 'https://github.com/Aler1x/m3-loading-indicator',
    license: 'Apache-2.0',
    what: 'TypeScript port of the Android loading indicator',
  },
  {
    name: 'shadcn/ui',
    by: 'shadcn',
    href: 'https://github.com/shadcn-ui/ui',
    license: 'MIT',
    what: 'Component APIs and utility CSS',
  },
  {
    name: 'Compose Material 3',
    by: 'The Android Open Source Project',
    href: 'https://github.com/androidx/androidx',
    license: 'Apache-2.0',
    what: 'Design tokens, dimensions, and behavior',
  },
  {
    name: 'Material Components for Android',
    by: 'The Android Open Source Project',
    href: 'https://github.com/material-components/material-components-android',
    license: 'Apache-2.0',
    what: 'Original loading indicator',
  },
  {
    name: 'Material Web',
    by: 'Google',
    href: 'https://github.com/material-components/material-web',
    license: 'Apache-2.0',
    what: 'Press ripple',
  },
  {
    name: 'Material Color Utilities',
    by: 'Google',
    href: 'https://github.com/material-foundation/material-color-utilities',
    license: 'Apache-2.0',
    what: 'Dynamic color',
  },
  {
    name: 'Material Symbols',
    by: 'Google',
    href: 'https://github.com/google/material-design-icons',
    license: 'Apache-2.0',
    what: 'Icons',
  },
  {
    name: 'Google Sans Flex',
    by: 'The Google Sans Flex Project Authors',
    href: 'https://github.com/googlefonts/googlesans-flex',
    license: 'OFL-1.1',
    what: 'Typeface',
  },
  {
    name: 'JetBrains Mono',
    by: 'The JetBrains Mono Project Authors',
    href: 'https://github.com/JetBrains/JetBrainsMono',
    license: 'OFL-1.1',
    what: 'Monospaced typeface',
  },
]

const LIBRARIES = [
  ['Base UI', 'https://base-ui.com'],
  ['React', 'https://react.dev'],
  ['Tailwind CSS', 'https://tailwindcss.com'],
  ['tw-animate-css', 'https://github.com/Wombosvideo/tw-animate-css'],
  ['class-variance-authority', 'https://github.com/joe-bell/cva'],
  ['cn', 'https://github.com/shadcn-ui/cn'],
  ['cmdk', 'https://github.com/pacocoursey/cmdk'],
  ['date-fns', 'https://github.com/date-fns/date-fns'],
  ['Embla Carousel', 'https://www.embla-carousel.com'],
  ['input-otp', 'https://input-otp.rodz.dev'],
  ['React DayPicker', 'https://daypicker.dev'],
  ['react-resizable-panels', 'https://react-resizable-panels.vercel.app'],
  ['Recharts', 'https://github.com/recharts/recharts'],
  ['Iconify', 'https://iconify.design'],
  ['Fontsource', 'https://fontsource.org'],
] as const

const LINK =
  'rounded-xs text-primary underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-secondary'

export function Credits() {
  return (
    <footer
      aria-labelledby="credits"
      className="mt-8 flex flex-col gap-6 border-t border-outline-variant pt-8"
    >
      <div className="flex flex-col gap-1">
        <h2 id="credits" className="text-title-large">
          Credits
        </h2>
        <p className="text-body-medium text-on-surface-variant">
          Built on shadcn M3E by Crysta1221, and on the work of everyone below.
        </p>
      </div>
      <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {DERIVED.map(({ name, by, href, license, what }) => (
          <li key={href} className="flex flex-col">
            <a href={href} target="_blank" rel="noreferrer" className={`self-start text-title-small ${LINK}`}>
              {name}
            </a>
            <span className="text-body-medium">{what}</span>
            <span className="text-body-small text-on-surface-variant">
              {by} · {license}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-1">
        <h3 className="text-title-small">Libraries</h3>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-body-medium">
          {LIBRARIES.map(([name, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" className={LINK}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-body-small text-on-surface-variant">
        Material Design is a trademark of Google LLC. Not affiliated with or endorsed by Google,
        shadcn/ui, or any project listed here.
        {/* both files are written by `vite build` */}
        {import.meta.env.PROD && (
          <>
            {' '}
            <a href={`${import.meta.env.BASE_URL}NOTICE.txt`} className={LINK}>
              Full notices
            </a>
            {' · '}
            <a href={`${import.meta.env.BASE_URL}dependency-licenses.txt`} className={LINK}>
              Dependency licenses
            </a>
          </>
        )}
      </p>
    </footer>
  )
}
