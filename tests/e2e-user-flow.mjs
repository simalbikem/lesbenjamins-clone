/**
 * End to end test of the main user flow against the Firebase emulators:
 * register -> add to cart and wishlist -> checkout (address, shipping, payment)
 * -> order list and detail -> review -> logout -> login.
 *
 * Start first: npm run emulators, npm run api, and the app with
 * NUXT_PUBLIC_FIREBASE_EMULATOR=true (see README). Then: npm run test:e2e
 * Screenshots of every step are written to tests/screenshots/.
 */
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'
const base = process.env.BASE_URL ?? 'http://localhost:3000'
mkdirSync('tests/screenshots', { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
const logs = []
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(m.text().slice(0, 200)) })
page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`))
let failures = 0
const step = async (name) => {
  await page.waitForTimeout(700)
  await page.screenshot({ path: `tests/screenshots/${name}.png` })
  // A wrong password returns HTTP 400 from Firebase on purpose; everything else must be clean.
  const issues = logs.splice(0).filter((l) => !(name === 'login-wrong' && l.includes('400')))
  if (issues.length) failures++
  console.log(issues.length ? 'FAIL' : 'ok  ', name, page.url().replace(base, ''), issues.join(' | '))
}
const email = `test${Date.now()}@example.com`

// register (invalid first)
await page.goto(base + '/account/register', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await page.getByRole('button', { name: 'Hesap oluştur' }).click()
await step('register-errors')
await page.fill('#reg-first', 'Test'); await page.fill('#reg-last', 'User'); await page.fill('#reg-email', email)
await page.fill('#reg-password', 'password1'); await page.fill('#reg-confirm', 'password1')
await page.locator('.app-checkbox__box').click()
await page.getByRole('button', { name: 'Hesap oluştur' }).click()
await page.waitForURL('**/account', { timeout: 15000 })
await step('profile')

// add to cart + wishlist
await page.goto(base + '/products/rahat-pusula-tisort-p001', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await page.getByRole('button', { name: 'L', exact: true }).click()
await page.getByRole('button', { name: 'Sepete ekle' }).click()
await page.waitForTimeout(500)
await page.keyboard.press('Escape')
await page.locator('.info__fav').click()
await step('pdp')
await page.goto(base + '/cart', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await step('cart')
await page.getByRole('button', { name: 'Ödemeye geç' }).click()
await page.waitForURL('**/checkout/address')
await step('checkout-address-empty')
await page.getByRole('button', { name: 'Yeni adres ekle' }).click()
await page.getByRole('button', { name: 'Adresi kaydet' }).click()
await step('address-modal-errors')
await page.fill('#addr-name', 'Test User'); await page.fill('#addr-phone', '+905551112233'); await page.fill('#addr-line1', 'Örnek Sokak 1')
await page.fill('#addr-city', 'Istanbul'); await page.fill('#addr-district', 'Kadikoy'); await page.fill('#addr-zip', '34710')
await page.getByRole('button', { name: 'Adresi kaydet' }).click()
await page.waitForTimeout(1000)
await step('checkout-address')
await page.getByRole('button', { name: 'Kargoya devam et' }).click()
await page.waitForURL('**/checkout/shipping')
await page.locator('label.step__option').nth(1).click()
await step('checkout-shipping')
await page.getByRole('link', { name: 'Ödemeye devam et' }).click()
await page.waitForURL('**/checkout/payment')
await page.getByRole('button', { name: 'Şimdi öde' }).click()
await step('payment-errors')
await page.fill('#card-name', 'Test User'); await page.fill('#card-number', '4242424242424242'); await page.fill('#card-expiry', '1229'); await page.fill('#card-cvc', '123')
await page.getByRole('button', { name: 'Şimdi öde' }).click()
await page.waitForURL('**/checkout/success**', { timeout: 15000 })
await step('success')
await page.goto(base + '/account/orders', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await step('orders')
await page.getByRole('link', { name: 'Görüntüle', exact: true }).first().click()
await page.waitForURL('**/account/orders/**')
await step('order-detail')
await page.goto(base + '/account/wishlist', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await step('wishlist')
await page.goto(base + '/products/rahat-pusula-tisort-p001', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await page.getByRole('button', { name: 'Yorum yaz' }).click()
await page.getByRole('button', { name: '4 yıldız' }).click()
await page.fill('#review-title', 'Kalıbı çok iyi'); await page.fill('#review-body', 'Kumaşı yumuşak, beden tam beklediğim gibi geldi.')
await page.getByRole('button', { name: 'Yorumu gönder' }).click()
await page.waitForTimeout(1200)
await step('review')
await page.goto(base + '/account/reviews', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await step('my-reviews')
await page.goto(base + '/account/addresses', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await step('addresses')
await page.goto(base + '/account/login', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await step('login-while-logged-in')
await page.getByRole('button', { name: 'Çıkış yap' }).click()
await page.waitForTimeout(800)
await step('logout')
await page.goto(base + '/account/login', { waitUntil: 'load' }); await page.waitForTimeout(1200)
await page.fill('#login-email', email); await page.fill('#login-password', 'wrongpass1')
await page.getByRole('button', { name: 'Giriş yap' }).click()
await step('login-wrong')
await page.fill('#login-password', 'password1')
await page.getByRole('button', { name: 'Giriş yap' }).click()
await page.waitForURL('**/account')
await step('login-ok')
await browser.close()
console.log(failures ? `${failures} step(s) had console errors` : 'All steps passed')
process.exit(failures ? 1 : 0)
