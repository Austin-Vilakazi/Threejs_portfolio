import { test, expect } from '@playwright/test'
import { env } from 'node:process'

test.use({
  launchOptions: {
    executablePath: env.CHROMIUM_PATH || undefined,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  },
})

// Compare the same view with and without the canvas. A mounted canvas can be blank.
async function expectScene(canvas) {
  await expect(canvas).toBeInViewport()
  await expect.poll(async () => {
    const shown = await canvas.screenshot()
    const hidden = await canvas.screenshot({ style: 'canvas { opacity: 0 !important; }' })
    return canvas.evaluate(async (el, images) => {
      const read = async (url) => {
        const img = new Image()
        img.src = 'data:image/png;base64,' + url
        await img.decode()
        const ctx = document.createElement('canvas').getContext('2d')
        ctx.drawImage(img, 0, 0, 160, 100)
        return ctx.getImageData(0, 0, 160, 100).data
      }
      const [a, b] = await Promise.all(images.map(read))
      let changed = 0
      for (let i = 0; i < a.length; i += 4) {
        if (Math.abs(a[i]-b[i]) + Math.abs(a[i+1]-b[i+1]) + Math.abs(a[i+2]-b[i+2]) > 45) changed++
      }
      return changed
    }, [shown.toString('base64'), hidden.toString('base64')])
  }, { timeout: 45000, message: 'Expected visible 3D content' }).toBeGreaterThan(250)
}

for (const [width, height] of [[1366, 768], [390, 844]]) {
  test(`portfolio at ${width}x${height}`, async ({ page }, info) => {
    test.setTimeout(180000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', r => {
      if (r.status() >= 400) errors.push(r.url())
    })
    await page.setViewportSize({ width, height })
    await page.goto('http://127.0.0.1:4173/')
    await expect(page.getByRole('heading', { name: /Austin/ })).toBeVisible()
    await page.addStyleTag({ content: '* { scroll-behavior: auto !important; }' })
    const pc = page.locator('.computer-stage canvas')
    await expectScene(pc)
    const first = await pc.elementHandle()
    await page.screenshot({ path: info.outputPath('home.png') })
    await page.getByRole('link', { name: 'View experience' }).click()
    await expect(page).toHaveURL(/#work$/)
    await expect(page.getByText(/JAMLEA \(Pty\)/)).toBeVisible()
    if (width < 640) await page.getByRole('button', { name: 'Menu' }).click()
    await page.getByRole('link', { name: 'Contact', exact: true }).click()
    await expect(page).toHaveURL(/#contact$/)
    await expect(page.locator('a[href^="mailto:"]')).toBeVisible()
    if (env.CHECK_FORM === 'yes') {
      await expect(page.getByRole('button', { name: 'Send' })).toBeVisible()
      await expect(page.locator('form:invalid')).toHaveCount(1)
    }
    await expectScene(page.locator('canvas').nth(1))
    await page.screenshot({ path: info.outputPath('contact.png') })
    await page.evaluate(() => window.scrollTo(0, 0))
    await expectScene(pc)
    expect(await first.evaluate(el => el.isConnected)).toBe(true)
    await expect(page.locator('canvas')).toHaveCount(2)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    expect(errors).toEqual([])
  })
}
