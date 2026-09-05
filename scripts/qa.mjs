import { readFile, readdir } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'

const root = process.cwd()
const sourceRoot = join(root, 'src')
const allowedPriceFile = join(sourceRoot, 'config', 'pricing.ts')
const priceTestFiles = new Set([join(root, 'scripts', 'qa.mjs'), join(root, 'scripts', 'browser-qa.mjs')])
const requiredFiles = [
  'AGENTS.md', 'README.md', 'index.html', 'public/robots.txt', 'public/sitemap.xml',
  'public/404.html', 'public/assets/logo/BlackVolt_Logo_Official_Transparent.webp',
  'src/config/pricing.ts', 'src/config/site.ts', 'src/pages/NotFound.tsx',
  'assets/logo/BlackVolt_Logo_Official.png', 'docs/DEPLOYMENT.md', 'docs/BRAND.md',
  'src/assets/portfolio/andrew-stone/desktop-homepage.jpg',
  'src/assets/portfolio/andrew-stone/desktop-services.jpg',
  'src/assets/portfolio/andrew-stone/desktop-gallery.jpg',
  'src/assets/portfolio/andrew-stone/mobile-homepage.jpg',
  'src/assets/portfolio/andrew-stone/desktop-homepage-480.webp',
  'src/assets/portfolio/andrew-stone/desktop-homepage-800.webp',
  'src/assets/portfolio/andrew-stone/desktop-homepage-1200.webp',
  'src/assets/portfolio/andrew-stone/mobile-homepage-250.webp',
  'src/assets/portfolio/andrew-stone/mobile-homepage-390.webp',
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
if (!index.includes('Vladislav Panchenko') || index.includes('Vladislav Tesla')) failures.push('Structured data identity does not match site config')
if (index.includes('<a class="skip-link"')) failures.push('Static RU-only skip link remains outside the language-aware app')

const logoComponent = await readFile(join(root, 'src', 'components', 'Logo.tsx'), 'utf8')
const styles = await readFile(join(root, 'src', 'styles', 'global.css'), 'utf8')
if (!logoComponent.includes('BlackVolt_Logo_Official_Transparent.webp')) failures.push('Transparent production logo is not connected')
if (styles.includes('mix-blend-mode')) failures.push('Logo still relies on mix-blend-mode masking')

const wrangler = await readFile(join(root, 'wrangler.jsonc'), 'utf8')
const static404 = await readFile(join(root, 'public', '404.html'), 'utf8')
if (!wrangler.includes('"not_found_handling": "404-page"')) failures.push('Cloudflare is not configured for real 404 responses')
if (!static404.includes('noindex, nofollow') || !static404.includes('Страница не найдена')) failures.push('Static 404 page is incomplete')

const appSource = sourceFiles.length ? (await Promise.all(sourceFiles.map((file) => readFile(file, 'utf8')))).join('\n') : ''
if (appSource.includes('mobile-sticky-cta')) failures.push('Obsolete fixed mobile CTA remains in source')
for (const marker of ["addEventListener('hashchange'", "addEventListener('popstate'", 'scrollIntoView']) {
  if (!appSource.includes(marker)) failures.push(`Hash navigation handler missing: ${marker}`)
}
for (const id of ['top', 'needs', 'journey', 'websites', 'automation', 'ads', 'portfolio', 'service-guide', 'packages', 'process', 'contact', 'main']) {
  if (!appSource.includes(`id="${id}"`)) failures.push(`Missing navigation target: #${id}`)
}

for (const phrase of [
  'Что нужно вашему бизнесу?',
  'Не просто сайт — понятный путь до заявки',
  'Что значит «автоматизация» на практике?',
  'Реклама должна приводить не просмотры, а обращения',
  'Полный план услуг: что мы делаем и что вы получаете',
  'Расскажите о задаче — предложим подходящее решение.',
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
