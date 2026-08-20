import { readFile, readdir } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'

const root = process.cwd()
const sourceRoot = join(root, 'src')
const allowedPriceFile = join(sourceRoot, 'config', 'pricing.ts')
const requiredFiles = [
  'AGENTS.md', 'README.md', 'index.html', 'public/robots.txt', 'public/sitemap.xml',
  'src/config/pricing.ts', 'src/config/site.ts', 'src/pages/NotFound.tsx',
  'assets/logo/BlackVolt_Logo_Official.png', 'docs/DEPLOYMENT.md', 'docs/BRAND.md',
  'src/assets/portfolio/andrew-stone/desktop-homepage.jpg',
  'src/assets/portfolio/andrew-stone/desktop-services.jpg',
  'src/assets/portfolio/andrew-stone/desktop-gallery.jpg',
  'src/assets/portfolio/andrew-stone/mobile-homepage.jpg',
]

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await walk(path))
    else files.push(path)
  }
  return files
}

const failures = []
for (const path of requiredFiles) {
  try { await readFile(join(root, path)) } catch { failures.push(`Missing required file: ${path}`) }
}

const sourceFiles = (await walk(sourceRoot)).filter((file) => ['.ts', '.tsx'].includes(extname(file)))
for (const file of sourceFiles) {
  const content = await readFile(file, 'utf8')
  if (file !== allowedPriceFile && /€\s?\d/.test(content)) {
    failures.push(`Price-like value outside pricing config: ${relative(root, file)}`)
  }
  if (/\b(?:hundreds of customers|industry leader|guaranteed ROAS|\+300% sales|50 leads)\b/i.test(content)) {
    failures.push(`Unverified marketing claim: ${relative(root, file)}`)
  }
}

const index = await readFile(join(root, 'index.html'), 'utf8')
for (const marker of ['canonical', 'og:title', 'twitter:card', 'application/ld+json']) {
  if (!index.includes(marker)) failures.push(`Missing SEO marker: ${marker}`)
}

const appSource = sourceFiles.length ? (await Promise.all(sourceFiles.map((file) => readFile(file, 'utf8')))).join('\n') : ''
for (const id of ['top', 'needs', 'journey', 'websites', 'automation', 'ads', 'portfolio', 'packages', 'extras', 'process', 'contact', 'main']) {
  if (!appSource.includes(`id="${id}"`)) failures.push(`Missing navigation target: #${id}`)
}

for (const phrase of [
  'Что нужно вашему бизнесу?',
  'Не просто сайт — понятный путь до заявки',
  'Что значит «автоматизация» на практике?',
  'Реклама должна приводить не просмотры, а обращения',
  'Расскажите, чем занимается ваш бизнес',
]) {
  if (!appSource.includes(phrase)) failures.push(`Missing client-first phrase: ${phrase}`)
}

if (/\b(?:CPL|CAC|ROAS|webhook)\b/.test(appSource.replace(await readFile(join(root, 'src', 'config', 'services.ts'), 'utf8'), ''))) {
  failures.push('Technical jargon leaked into the V3 primary experience')
}

if (failures.length) {
  console.error(failures.map((failure) => `✗ ${failure}`).join('\n'))
  process.exit(1)
}

console.log(`✓ QA passed: ${sourceFiles.length} source files checked`)
