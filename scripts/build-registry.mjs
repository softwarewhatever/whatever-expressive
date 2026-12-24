// Builds a shadcn-compatible static registry from src/components/expressiveness/*.tsx.
// Emits:
//   registry.json      read by `shadcn add softwarewhatever/whatever-expressive/<name>`
//                      straight from GitHub. Commit it.
//   public/r/*.json    the same items with file contents, for static hosting.
//
// Usage:
//   node scripts/build-registry.mjs
//   node scripts/build-registry.mjs --base-url https://example.com/r
//   REGISTRY_BASE_URL=https://example.com/r node scripts/build-registry.mjs
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const args = process.argv.slice(2)
const baseUrlIdx = args.indexOf('--base-url')
const rawBaseUrl =
  (baseUrlIdx >= 0 ? args[baseUrlIdx + 1] : undefined) ??
  process.env.REGISTRY_BASE_URL ??
  ''
const BASE_URL = rawBaseUrl.replace(/\/+$/, '')

const SRC_DIR = 'src/components/expressiveness'
// Where files land in a consumer project; kept apart from shadcn's own components/ui.
const INSTALL_DIR = 'components/expressiveness'
const OUT_DIR = 'public/r'
const GITHUB_REPO = 'softwarewhatever/whatever-expressive'
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const allDeps = { ...pkg.dependencies, ...pkg.devDependencies }

const getPackageName = (spec) => {
  if (spec.startsWith('@')) {
    const parts = spec.split('/')
    return `${parts[0]}/${parts[1]}`
  }
  return spec.split('/')[0]
}

const formatRegistryDep = (name) =>
  BASE_URL ? `${BASE_URL}/${name}.json` : `@whatever-expressive/${name}`

// `shadcn add` copies only what an item lists, so every component carries a
// credit comment and pulls in the license texts. The comment sits after the
// imports: `shadcn add` drops comments above the first statement of a file.
const LICENSE_ITEM = 'license'
// Every component needs core's package and CSS import
const BASE_ITEMS = ['core', LICENSE_ITEM]
const CREDIT = 'Derived from shadcn M3E, (c) 2026 Crysta1221, MIT'

const files = readdirSync(SRC_DIR)
  .filter((f) => /\.tsx?$/.test(f))
  .toSorted()

const componentNames = new Set(files.map((f) => basename(f).replace(/\.tsx?$/, '')))
for (const reserved of ['core', 'license', 'all']) {
  if (componentNames.has(reserved)) throw new Error(`"${reserved}" is a reserved item name`)
}

rmSync(OUT_DIR, { recursive: true, force: true })
mkdirSync(OUT_DIR, { recursive: true })

const items = []
// The same items for registry.json, with paths and dependencies in this repo
const githubItems = []

// Base style/core setup item
const coreItem = {
  $schema: 'https://ui.shadcn.com/schema/registry-item.json',
  name: 'core',
  type: 'registry:style',
  title: 'Whatever Expressive Core',
  description:
    'Installs whatever-expressive-core and adds its CSS entrypoint to your stylesheet.',
  dependencies: ['whatever-expressive-core'],
  css: {
    // No trailing semicolon: shadcn adds one
    '@import "whatever-expressive-core/styles.css"': {},
  },
}
writeFileSync(join(OUT_DIR, 'core.json'), JSON.stringify(coreItem, null, 2) + '\n')
items.push({
  name: coreItem.name,
  type: coreItem.type,
  title: coreItem.title,
  description: coreItem.description,
  dependencies: coreItem.dependencies,
})
{
  const { $schema: _, ...item } = coreItem
  githubItems.push(item)
}

const licenseItem = {
  name: LICENSE_ITEM,
  type: 'registry:item',
  title: 'Whatever Expressive licenses',
  description: 'License and upstream credits. Installed with every component.',
}
const licenseFiles = [
  ['LICENSE', 'LICENSE.txt'],
  ['NOTICE', 'NOTICE.txt'],
  ['licenses/Apache-2.0.txt', 'licenses/Apache-2.0.txt'],
].map(([path, target]) => ({
  path,
  type: 'registry:file',
  target: `${INSTALL_DIR}/${target}`,
}))
writeFileSync(
  join(OUT_DIR, `${LICENSE_ITEM}.json`),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      ...licenseItem,
      files: licenseFiles.map((file) => ({
        ...file,
        content: readFileSync(file.path, 'utf8'),
      })),
    },
    null,
    2,
  ) + '\n',
)
items.push({ ...licenseItem, files: licenseFiles })
githubItems.push({ ...licenseItem, files: licenseFiles })

const allPackages = new Set()
for (const file of files) {
  const name = basename(file).replace(/\.tsx?$/, '')
  const fullPath = join(SRC_DIR, file)
  const content = readFileSync(fullPath, 'utf8')
  if (!content.includes(CREDIT)) {
    throw new Error(`${fullPath}: add the credit comment after the imports (see button.tsx)`)
  }

  const deps = new Set()
  const registryDeps = new Set(BASE_ITEMS)

  for (const m of content.matchAll(/(?:from|import)\s+["']([^"']+)["']/g)) {
    const spec = m[1]
    if (spec === 'react' || spec === 'react-dom' || spec.startsWith('react/')) {
      continue
    }
    if (spec.startsWith('./')) {
      const target = spec.slice(2).replace(/\.tsx?$/, '')
      if (target !== name && componentNames.has(target)) {
        registryDeps.add(target)
      }
      continue
    }
    if (spec.startsWith('.') || spec.startsWith('@/')) continue
    const pkgName = getPackageName(spec)
    if (pkgName in allDeps || pkgName === 'whatever-expressive-core') {
      deps.add(pkgName)
    }
  }

  for (const dep of deps) allPackages.add(dep)

  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name,
    type: 'registry:ui',
    dependencies: [...deps].toSorted(),
    registryDependencies: [...registryDeps].toSorted().map(formatRegistryDep),
    files: [
      {
        path: `${INSTALL_DIR}/${file}`,
        type: 'registry:ui',
        target: `${INSTALL_DIR}/${file}`,
        content,
      },
    ],
  }

  writeFileSync(join(OUT_DIR, `${name}.json`), JSON.stringify(item, null, 2) + '\n')
  items.push({
    name,
    type: 'registry:ui',
    dependencies: item.dependencies,
    registryDependencies: item.registryDependencies,
    files: [
      {
        path: `${INSTALL_DIR}/${file}`,
        type: 'registry:ui',
        target: `${INSTALL_DIR}/${file}`,
      },
    ],
  })
  githubItems.push({
    name,
    type: 'registry:ui',
    dependencies: item.dependencies,
    registryDependencies: [...registryDeps].toSorted().map((dep) => `${GITHUB_REPO}/${dep}`),
    files: [{ path: fullPath, type: 'registry:ui', target: `${INSTALL_DIR}/${file}` }],
  })
}

// One item holding every file, so `add .../all` fetches a single item
const allItem = {
  name: 'all',
  type: 'registry:ui',
  title: 'All Whatever Expressive components',
  description: `All ${files.length} components, with whatever-expressive-core.`,
  dependencies: [...allPackages].toSorted(),
}
const allFiles = files.map((file) => ({
  path: `${INSTALL_DIR}/${file}`,
  type: 'registry:ui',
  target: `${INSTALL_DIR}/${file}`,
}))
const allRegistryDeps = BASE_ITEMS.map(formatRegistryDep)
writeFileSync(
  join(OUT_DIR, 'all.json'),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      ...allItem,
      registryDependencies: allRegistryDeps,
      files: allFiles.map((file, i) => ({
        ...file,
        content: readFileSync(join(SRC_DIR, files[i]), 'utf8'),
      })),
    },
    null,
    2,
  ) + '\n',
)
items.push({ ...allItem, registryDependencies: allRegistryDeps, files: allFiles })
githubItems.push({
  ...allItem,
  registryDependencies: BASE_ITEMS.map((dep) => `${GITHUB_REPO}/${dep}`),
  files: allFiles.map((file, i) => ({ ...file, path: join(SRC_DIR, files[i]) })),
})

const writeRegistry = (path, registryItems) => {
  const registry = {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'whatever-expressive',
    homepage: `https://github.com/${GITHUB_REPO}`,
    items: registryItems,
  }
  writeFileSync(path, JSON.stringify(registry, null, 2) + '\n')
}

writeRegistry(join(OUT_DIR, 'registry.json'), items)
writeRegistry('registry.json', githubItems)
console.log(
  `built registry: ${files.length} UI components + core + license + all -> registry.json, ${OUT_DIR}/` +
    (BASE_URL ? ` (baseUrl: ${BASE_URL})` : ' (namespace: @whatever-expressive/*)'),
)
