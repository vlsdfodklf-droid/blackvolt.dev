import { chromium } from 'playwright'

const baseUrl = process.env.BLACKVOLT_PREVIEW_URL || 'http://127.0.0.1:4173'
const hostIp = process.env.BLACKVOLT_HOST_IP
const browser = await chromium.launch({
  headless: true,
  args: hostIp ? [`--host-resolver-rules=MAP blackvolt.dev ${hostIp}`] : [],
})
const failures = []
const results = []

async function inspect(name, viewport, screenshot, fullChecks = false) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const errors = []
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('requestfailed', (request) => errors.push(`Request failed: ${request.url()}`))
  const response = await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 650) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 22))
    }
    window.scrollTo(0, 0)
  })
  const portfolioImages = page.locator('.case-media img')
  await portfolioImages.first().scrollIntoViewIfNeeded()
  await page.waitForFunction(() => Array.from(document.querySelectorAll('.case-media img')).every((image) => image.complete && image.naturalWidth > 0))
  await page.waitForTimeout(500)
  await page.locator('.reveal').evaluateAll((elements) => elements.forEach((element) => element.classList.add('is-visible')))
  await page.screenshot({ path: screenshot, fullPage: true, animations: 'disabled' })

  const dimensions = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  }))
  if (!response?.ok()) failures.push(`${name}: HTTP ${response?.status()}`)
  if (dimensions.width > dimensions.viewport + 1) failures.push(`${name}: horizontal overflow ${dimensions.width}px > ${dimensions.viewport}px`)
  if (errors.length) failures.push(`${name}: browser errors: ${errors.join(' | ')}`)
  if ((await page.locator('.need-card').count()) !== 4) failures.push(`${name}: expected 4 need cards`)
  if ((await page.locator('.website-card').count()) !== 3) failures.push(`${name}: expected 3 website options`)
  if ((await page.locator('.package-card').count()) !== 5) failures.push(`${name}: expected 5 packages`)
  if ((await page.locator('.contact-form [required]').count()) !== 3) failures.push(`${name}: expected 3 simple required fields`)
  if (viewport.width <= 800 && !(await page.locator('.mobile-sticky-cta').isVisible())) failures.push(`${name}: mobile sticky CTA missing`)

  if ((await portfolioImages.count()) !== 2) failures.push(`${name}: portfolio should contain exactly desktop and mobile screenshots`)
  for (let index = 0; index < await portfolioImages.count(); index += 1) {
    if (!(await portfolioImages.nth(index).evaluate((image) => image.complete && image.naturalWidth > 0))) failures.push(`${name}: portfolio image ${index + 1} did not load`)
  }

  const portfolioLayout = await page.evaluate(() => {
    const section = document.querySelector('#portfolio')
    const copy = document.querySelector('.case-copy')
    const desktop = document.querySelector('.portfolio-desktop-frame')
    const mobile = document.querySelector('.portfolio-mobile-frame')
    const images = Array.from(document.querySelectorAll('.case-media img'))
    if (!section || !copy || !desktop || !mobile) return null
    const sectionRect = section.getBoundingClientRect()
    const copyRect = copy.getBoundingClientRect()
    const desktopRect = desktop.getBoundingClientRect()
    const mobileRect = mobile.getBoundingClientRect()
    const overlapWidth = Math.max(0, Math.min(desktopRect.right, mobileRect.right) - Math.max(desktopRect.left, mobileRect.left))
    return {
      section: { top: sectionRect.top, bottom: sectionRect.bottom },
      copy: { top: copyRect.top, bottom: copyRect.bottom },
      desktop: { top: desktopRect.top, right: desktopRect.right, bottom: desktopRect.bottom, left: desktopRect.left, width: desktopRect.width },
      mobile: { top: mobileRect.top, right: mobileRect.right, bottom: mobileRect.bottom, left: mobileRect.left },
      overlapRatio: overlapWidth / desktopRect.width,
      aspectRatios: images.map((image) => ({ natural: image.naturalWidth / image.naturalHeight, rendered: image.clientWidth / image.clientHeight })),
    }
  })
  if (!portfolioLayout) failures.push(`${name}: portfolio layout missing`)
  else {
    if (portfolioLayout.copy.top < portfolioLayout.section.top - 1 || portfolioLayout.copy.bottom > portfolioLayout.section.bottom + 1) failures.push(`${name}: portfolio text is clipped`)
    if (portfolioLayout.desktop.top < portfolioLayout.section.top - 1 || portfolioLayout.desktop.bottom > portfolioLayout.section.bottom + 1) failures.push(`${name}: desktop screenshot is clipped`)
    if (portfolioLayout.mobile.top < portfolioLayout.section.top - 1 || portfolioLayout.mobile.bottom > portfolioLayout.section.bottom + 1) failures.push(`${name}: mobile screenshot is clipped`)
    if (portfolioLayout.aspectRatios.some(({ natural, rendered }) => Math.abs(natural - rendered) > 0.015)) failures.push(`${name}: portfolio image aspect ratio changed`)
    if (viewport.width > 800 && portfolioLayout.overlapRatio > 0.15) failures.push(`${name}: desktop overlap exceeds 15%`)
    if (viewport.width <= 800 && portfolioLayout.mobile.top < portfolioLayout.desktop.bottom) failures.push(`${name}: mobile portfolio screenshots overlap`)
  }

  if (fullChecks) {
    const expectedOrder = ['top', 'needs', 'journey', 'websites', 'automation', 'ads', 'portfolio', 'packages', 'extras', 'process', 'contact']
    const positions = await page.evaluate((ids) => ids.map((id) => document.getElementById(id)?.offsetTop ?? -1), expectedOrder)
    if (positions.some((position, index) => position < 0 || (index > 0 && position <= positions[index - 1]))) failures.push(`${name}: section order is incorrect`)
    await page.locator('.automation-option').first().locator('summary').click()
    if (!(await page.locator('.automation-option').first().locator('p').isVisible())) failures.push(`${name}: automation details did not open`)
    for (const selector of ['a[href^="https://wa.me/"]', 'a[href^="https://t.me/"]', 'a[href="https://andrystone.com"]']) {
      if (!(await page.locator(selector).count())) failures.push(`${name}: missing external link ${selector}`)
    }
    const ruText = await page.locator('body').textContent()
    for (const price of ['от €250', 'от €400', 'от €650', 'от €850 + рекламный бюджет', 'от €1,200', 'от €1,800 + рекламный бюджет']) {
      if (!ruText?.includes(price)) failures.push(`${name}: final RU price missing: ${price}`)
    }
    await page.evaluate(() => { window.open = (url) => { window.__blackvoltOpenedUrl = String(url); return null } })
    await page.locator('input[name="name"]').fill('QA Test')
    await page.locator('input[name="contact"]').fill('@qa_test')
    await page.locator('select[name="need"]').selectOption({ index: 1 })
    await page.locator('.contact-form button[type="submit"]').click()
    const openedUrl = await page.evaluate(() => window.__blackvoltOpenedUrl)
    if (!openedUrl?.startsWith('https://wa.me/') || !openedUrl.includes('QA%20Test') || !openedUrl.includes('%40qa_test')) failures.push(`${name}: WhatsApp form URL is incorrect`)
  }

  results.push({ name, viewport, pageHeight: dimensions.height, screenshot })
  if (viewport.width <= 800) await page.locator('.menu-toggle').click()
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await page.reload({ waitUntil: 'networkidle' })
  if ((await page.locator('html').getAttribute('lang')) !== 'en') failures.push(`${name}: language selection did not persist`)
  if (!(await page.locator('h1').first().textContent())?.includes('digital systems')) failures.push(`${name}: English hero content missing`)
  if (fullChecks) {
    const enText = await page.locator('body').textContent()
    for (const price of ['from €250', 'from €400', 'from €650', 'from €850 + ad budget', 'from €1,200', 'from €1,800 + ad budget']) {
      if (!enText?.includes(price)) failures.push(`${name}: final EN price missing: ${price}`)
    }
  }
  await context.close()
}

await inspect('desktop-1920x1080', { width: 1920, height: 1080 }, '/tmp/blackvolt-portfolio-1920.png')
await inspect('desktop-1440x900', { width: 1440, height: 900 }, '/tmp/blackvolt-portfolio-1440.png', true)
await inspect('desktop-1366x768', { width: 1366, height: 768 }, '/tmp/blackvolt-portfolio-1366.png')
await inspect('desktop-1280x720', { width: 1280, height: 720 }, '/tmp/blackvolt-portfolio-1280.png')
await inspect('mobile-430x932', { width: 430, height: 932 }, '/tmp/blackvolt-portfolio-430.png')
await inspect('mobile-390x844', { width: 390, height: 844 }, '/tmp/blackvolt-portfolio-390.png', true)
await inspect('mobile-375x812', { width: 375, height: 812 }, '/tmp/blackvolt-portfolio-375.png')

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
