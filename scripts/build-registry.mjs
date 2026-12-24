// Builds a shadcn-compatible static registry from src/components/expressiveness/*.tsx.
// Emits public/r/registry.json, public/r/core.json, public/r/license.json, and
// public/r/<name>.json.
//
// Usage:
//   node scripts/build-registry.mjs
//   node scripts/build-registry.mjs --base-url https://example.com/r
//   REGISTRY_BASE_URL=https://example.com/r node scripts/build-registry.mjs
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import ts from 'typescript'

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
// credit header and pulls in the full license texts.
const LICENSE_ITEM = 'license'
const HEADER = `/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: ./LICENSE.txt
 */
`

/**
 * Puts the header after the imports: `shadcn add` drops comments above the
 * first statement of a file.
 */
const withHeader = (file, content) => {
  const source = ts.createSourceFile(file, content, ts.ScriptTarget.Latest)
  const body = source.statements.find(
    (node) =>
      !ts.isImportDeclaration(node) &&
      !(ts.isExpressionStatement(node) && ts.isStringLiteral(node.expression)),
  )
  if (!body || body === source.statements[0]) {
    throw new Error(`${file}: no import to place the credit header after`)
  }
  const at = body.getFullStart()
  return `${content.slice(0, at)}\n\n${HEADER}\n${content.slice(at).trimStart()}`
}

const files = readdirSync(SRC_DIR)
  .filter((f) => /\.tsx?$/.test(f))
  .toSorted()

const componentNames = new Set(files.map((f) => basename(f).replace(/\.tsx?$/, '')))

rmSync(OUT_DIR, { recursive: true, force: true })
mkdirSync(OUT_DIR, { recursive: true })

const items = []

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
    '@import "whatever-expressive-core/styles.css";': {},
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

const licenseFile = {
  path: `${INSTALL_DIR}/LICENSE.txt`,
  type: 'registry:file',
  target: `${INSTALL_DIR}/LICENSE.txt`,
}
const licenseItem = {
  name: LICENSE_ITEM,
  type: 'registry:item',
  title: 'Whatever Expressive licenses',
  description: 'License and upstream credits. Installed with every component.',
}
writeFileSync(
  join(OUT_DIR, `${LICENSE_ITEM}.json`),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      ...licenseItem,
      files: [
        {
          ...licenseFile,
          content:
            ['LICENSE', 'NOTICE', 'licenses/Apache-2.0.txt']
              .map((f) => readFileSync(f, 'utf8').trim())
              .join(`\n\n${'='.repeat(78)}\n\n`) + '\n',
        },
      ],
    },
    null,
    2,
  ) + '\n',
)
items.push({ ...licenseItem, files: [licenseFile] })

for (const file of files) {
  const name = basename(file).replace(/\.tsx?$/, '')
  const fullPath = join(SRC_DIR, file)
  const content = readFileSync(fullPath, 'utf8')

  const deps = new Set()
  const registryDeps = new Set([formatRegistryDep(LICENSE_ITEM)])

  for (const m of content.matchAll(/(?:from|import)\s+["']([^"']+)["']/g)) {
    const spec = m[1]
    if (spec === 'react' || spec === 'react-dom' || spec.startsWith('react/')) {
      continue
    }
    if (spec.startsWith('./')) {
      const target = spec.slice(2).replace(/\.tsx?$/, '')
      if (target !== name && componentNames.has(target)) {
        registryDeps.add(formatRegistryDep(target))
      }
      continue
    }
    if (spec.startsWith('.') || spec.startsWith('@/')) continue
    const pkgName = getPackageName(spec)
    if (pkgName in allDeps || pkgName === 'whatever-expressive-core') {
      deps.add(pkgName)
    }
  }

  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name,
    type: 'registry:ui',
    dependencies: [...deps].toSorted(),
    registryDependencies: [...registryDeps].toSorted(),
    files: [
      {
        path: `${INSTALL_DIR}/${file}`,
        type: 'registry:ui',
        target: `${INSTALL_DIR}/${file}`,
        content: withHeader(file, content),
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
}

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'whatever-expressive',
  items,
}

writeFileSync(join(OUT_DIR, 'registry.json'), JSON.stringify(registry, null, 2) + '\n')
console.log(
  `built registry: ${files.length} UI components + core + license -> ${OUT_DIR}/` +
    (BASE_URL ? ` (baseUrl: ${BASE_URL})` : ' (namespace: @whatever-expressive/*)'),
)
