import { readFile, readdir } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'

const root = process.cwd()
const sourceRoot = join(root, 'src')
const allowedPriceFile = join(sourceRoot, 'config', 'pricing.ts')
const priceTestFiles = new Set([join(root, 'scripts', 'qa.mjs'), join(root, 'scripts', 'browser-qa.mjs')])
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
  if (/\b(?:hundreds of customers|industry leader|guaranteed ROAS|\+300% sales|50 leads)\b/i.test(content)) {
    failures.push(`Unverified marketing claim: ${relative(root, file)}`)
  }
}

const repositoryPriceFiles = [
  ...sourceFiles,
  ...await walk(join(root, 'docs')),
  ...await walk(join(root, 'scripts')),
  join(root, 'README.md'),
  join(root, 'AGENTS.md'),
  join(root, 'index.html'),
].filter((file) => ['.ts', '.tsx', '.js', '.mjs', '.md', '.txt', '.html'].includes(extname(file)))

for (const file of new Set(repositoryPriceFiles)) {
  const content = await readFile(file, 'utf8')
  if (file !== allowedPriceFile && !priceTestFiles.has(file) && /€\s?\d/.test(content)) {
    failures.push(`Price-like value outside pricing config: ${relative(root, file)}`)
  }
}

const pricingSource = await readFile(allowedPriceFile, 'utf8')
const expectedPrices = [
  ['landingPage', 'от €250', 'from €250'],
  ['businessWebsite', 'от €500', 'from €500'],
  ['premiumWebsite', 'от €750', 'from €750'],
  ['ecommerce', 'от €1,000', 'from €1,000'],
  ['telegramBasic', 'от €150', 'from €150'],
  ['telegramBusiness', 'от €300', 'from €300'],
  ['telegramAdvanced', 'от €500', 'from €500'],
  ['whatsappSetup', 'от €80', 'from €80'],
  ['whatsappAutomation', 'от €250', 'from €250'],
  ['aiFaq', 'от €300', 'from €300'],
  ['aiBusiness', 'от €500', 'from €500'],
  ['customAutomation', 'от €400', 'from €400'],
  ['api', 'от €100', 'from €100'],
  ['crm', 'от €150', 'from €150'],
  ['googleBusiness', 'от €80', 'from €80'],
  ['googleBusinessFull', 'от €120', 'from €120'],
  ['basicSeo', 'от €100', 'from €100'],
  ['localSeo', 'от €150 / месяц', 'from €150 / month'],
  ['metaSetup', 'от €150', 'from €150'],
  ['metaManagement', 'от €200 / месяц', 'from €200 / month'],
  ['googleAdsSetup', 'от €180', 'from €180'],
  ['googleAdsManagement', 'от €200 / месяц', 'from €200 / month'],
  ['creativeOne', 'от €25', 'from €25'],
  ['creativeFive', '€90', '€90'],
  ['creativeTen', '€160', '€160'],
  ['analyticsSetup', 'от €80', 'from €80'],
  ['funnelAudit', 'от €80', 'from €80'],
  ['technicalAudit', 'от €80', 'from €80'],
  ['packageStart', 'от €400', 'from €400'],
  ['packageBusiness', 'от €650', 'from €650'],
  ['packageLead', 'от €850 + рекламный бюджет', 'from €850 + ad budget'],
  ['packageAutomation', 'от €1,200', 'from €1,200'],
  ['packageFull', 'от €1,800 + рекламный бюджет', 'from €1,800 + ad budget'],
]

for (const [key, ru, en] of expectedPrices) {
  if (!pricingSource.includes(`${key}: { ru: '${ru}', en: '${en}' }`)) failures.push(`Incorrect final price: ${key}`)
}

for (const staleKey of ['metaLaunch', 'dashboardSetup', 'dashboardSupport', 'supportBasic', 'supportBusiness', 'supportPremium', 'digitalAudit']) {
  if (pricingSource.includes(`${staleKey}:`)) failures.push(`Stale pricing key remains: ${staleKey}`)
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
