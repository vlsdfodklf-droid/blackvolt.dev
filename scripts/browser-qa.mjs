import { chromium } from 'playwright'

const baseUrl = process.env.BLACKVOLT_PREVIEW_URL || 'http://127.0.0.1:4173'
const hostIp = process.env.BLACKVOLT_HOST_IP
const browser = await chromium.launch({
  headless: true,
  args: hostIp ? [`--host-resolver-rules=MAP blackvolt.dev ${hostIp}`] : [],
})
const failures = []
const results = []

async function inspect(name, viewport, screenshot) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const errors = []
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('requestfailed', (request) => errors.push(`Request failed: ${request.url()}`))
  const response = await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 24))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(900)
  await page.locator('.package-card').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  const revealOpacity = await page.locator('.package-card').first().evaluate((element) => getComputedStyle(element).opacity)
  if (revealOpacity !== '1') failures.push(`${name}: reveal animation did not complete after scrolling`)
  await page.locator('.reveal').evaluateAll((elements) => elements.forEach((element) => element.classList.add('is-visible')))
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({ path: screenshot, fullPage: true })
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }))
  const heading = await page.locator('h1').first().textContent()
  const services = await page.locator('.service-item').count()
  const links = await page.locator('a[href]').count()
  const logoLoaded = await page.locator('.hero-logo-panel img').evaluate((image) => image.complete && image.naturalWidth > 0)
  if (!response?.ok()) failures.push(`${name}: HTTP ${response?.status()}`)
  if (dimensions.width > dimensions.viewport + 1) failures.push(`${name}: horizontal overflow ${dimensions.width}px > ${dimensions.viewport}px`)
  if (errors.length) failures.push(`${name}: browser errors: ${errors.join(' | ')}`)
  if (!logoLoaded) failures.push(`${name}: hero logo did not load`)
  if (services < 25) failures.push(`${name}: expected full service catalogue, found ${services}`)
  await page.locator('.service-item').first().locator('summary').click()
  if (!(await page.locator('.service-detail').first().isVisible())) failures.push(`${name}: service details did not open`)
  if ((await page.locator('.contact-form [required]').count()) < 5) failures.push(`${name}: required form fields missing`)
  results.push({ name, heading, services, links, width: dimensions.width, viewport: dimensions.viewport, screenshot })

  if (viewport.width <= 800) await page.getByRole('button', { name: 'Open menu', exact: true }).click()
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await page.reload({ waitUntil: 'networkidle' })
  if ((await page.locator('html').getAttribute('lang')) !== 'en') failures.push(`${name}: language selection did not persist`)
  if (!(await page.locator('h1').first().textContent())?.includes('digital')) failures.push(`${name}: English hero content missing`)
  await context.close()
}

await inspect('desktop', { width: 1440, height: 1000 }, '/tmp/blackvolt-desktop.png')
await inspect('mobile', { width: 390, height: 844 }, '/tmp/blackvolt-mobile.png')

const context404 = await browser.newContext({ viewport: { width: 1024, height: 768 } })
const page404 = await context404.newPage()
await page404.goto(`${baseUrl}/missing-page`, { waitUntil: 'networkidle' })
if (!(await page404.locator('main.not-found').isVisible())) failures.push('404: custom not-found view missing')
await context404.close()
await browser.close()

console.log(JSON.stringify(results, null, 2))
if (failures.length) {
  console.error(failures.map((failure) => `✗ ${failure}`).join('\n'))
  process.exit(1)
}
console.log('✓ Browser QA passed')
