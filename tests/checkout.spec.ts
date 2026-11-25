import { expect, test, type Page } from '@playwright/test'

const orderNumber = 'LP-12345678-1234-4234-8234-123456789abc'
const storageKey = `la-previa:pedido:v1:${orderNumber}`

async function openCheckout(page: Page) {
  await page.goto('/#producto/brava-lager')
  const add = page.getByRole('button', { name: 'Agregar al carrito' })
  await add.click()
  await add.click()
  await page.getByRole('link', { name: /Unidades en el carrito de demostración/ }).click()
  await page.getByRole('link', { name: 'Ir al checkout' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Checkout de demostración' })).toBeFocused()
}

function amount(page: Page, label: string) {
  return page.getByText(label, { exact: true }).locator('..').locator('dd')
}

async function verifyWidth(page: Page) {
  const width = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }))
  expect(width.viewport).toBe(page.viewportSize()?.width)
  expect(width.content).toBeLessThanOrEqual(width.viewport)
}

test('checkout por teclado, cálculo de entrega y recuperación íntegra del pedido', async ({ page }, info) => {
  await openCheckout(page)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('radio', { name: /Retiro en tienda/ })).toBeFocused()
  await expect(page.getByLabel('Dirección ficticia')).toHaveCount(0)
  await expect(amount(page, 'Total final')).toHaveText('$4.380')
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('radio', { name: /Despacho local simulado/ })).toBeChecked()
  await expect(amount(page, 'Costo de entrega')).toHaveText('$2.990')
  await expect(amount(page, 'Total final')).toHaveText('$7.370')

  await page.getByLabel('Nombre ficticio').fill('Cliente Demo')
  await page.getByLabel('Correo ficticio').fill('cliente@example.com')
  await page.getByLabel('Dirección ficticia').fill('Calle de prueba 123')
  await page.getByRole('checkbox', { name: /18 años/ }).check()
  await verifyWidth(page)
  await page.screenshot({ path: info.outputPath('checkout.png'), fullPage: true })
  await page.getByRole('button', { name: 'Confirmar compra simulada' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Confirmación del pedido' })).toBeFocused()
  const number = page.locator('[data-order-number]')
  await expect(number).toHaveText(/^LP-[0-9a-f-]{36}$/)
  const id = (await number.innerText()).trim()
  const confirmation = page.url()
  expect(confirmation).toContain(`#pedido/${id}`)

  const stored = await page.evaluate((id) => JSON.parse(localStorage.getItem(`la-previa:pedido:v1:${id}`)!), id)
  expect(stored).toEqual({
    version: 1, id, createdAt: expect.any(String), status: 'confirmado', simulated: true,
    items: [{ productId: 'brava-lager', name: 'Brava Lager', quantity: 2, unitPrice: 2190 }],
    delivery: { id: 'despacho', name: 'Despacho local simulado', estimate: 'Entrega en 60–120 minutos', cost: 2990 },
    subtotal: 4380, total: 7370,
  })
  expect(Date.parse(stored.createdAt)).not.toBeNaN()
  await expect(page.getByRole('link', { name: /Unidades en el carrito de demostración/ })).toContainText('demostración: 0')

  await page.reload()
  await expect(number).toHaveText(id)
  await expect(page.getByText('Pedido ficticio confirmado. No se realizó ningún cobro real.')).toBeVisible()
  await expect(page.getByText('Confirmado', { exact: true })).toBeVisible()
  await expect(page.getByText('Despacho local simulado', { exact: true })).toBeVisible()
  await expect(page.getByText('Entrega en 60–120 minutos', { exact: true })).toBeVisible()
  await expect(page.locator('time')).toHaveAttribute('datetime', stored.createdAt)
  await expect(page.getByRole('list', { name: 'Productos del pedido' })).toContainText('Brava Lager')
  await expect(page.getByRole('list', { name: 'Productos del pedido' })).toContainText('2 × $2.190')
  await expect(amount(page, 'Subtotal de productos')).toHaveText('$4.380')
  await expect(amount(page, 'Costo de entrega')).toHaveText('$2.990')
  await expect(amount(page, 'Total final')).toHaveText('$7.370')
  await verifyWidth(page)
  await page.screenshot({ path: info.outputPath('confirmacion.png'), fullPage: true })
  await page.getByRole('link', { name: 'Consultar otro pedido' }).click()
  await page.getByLabel('Número de pedido').fill(id.toUpperCase())
  await page.getByRole('button', { name: 'Buscar pedido' }).click()
  await expect(page).toHaveURL(confirmation)
  await expect(number).toHaveText(id)
  await page.screenshot({ path: info.outputPath('pedido-recuperado.png'), fullPage: true })
})

test('valida obligatorios, formatos y edad y conserva los datos al corregir', async ({ page }, info) => {
  await openCheckout(page)
  await page.getByRole('radio', { name: /Despacho local simulado/ }).check()
  const submit = page.getByRole('button', { name: 'Confirmar compra simulada' })
  const name = page.getByLabel('Nombre ficticio')
  const email = page.getByLabel('Correo ficticio')
  const address = page.getByLabel('Dirección ficticia')
  await submit.click()
  await expect(name).toBeFocused()
  await expect(page.getByText('Escribe un nombre ficticio.')).toBeVisible()
  await expect(page.getByText('Escribe un correo ficticio.')).toBeVisible()
  await expect(page.getByText('Escribe una dirección ficticia para el despacho.')).toBeVisible()
  await expect(page.getByText('Confirma que tienes 18 años o más para esta simulación.')).toBeVisible()

  await name.fill('Demo123')
  await email.fill('sin-arroba')
  await address.fill('Calle sin número')
  await submit.click()
  await expect(page.getByText(/Empieza con una letra|empieza con una letra/)).toBeVisible()
  await expect(page.getByText('Usa un correo con formato nombre@ejemplo.cl.')).toBeVisible()
  await expect(page.getByText('Incluye una calle ficticia y su número.')).toBeVisible()
  await expect(name).toHaveValue('Demo123')
  await expect(email).toHaveValue('sin-arroba')
  await expect(address).toHaveValue('Calle sin número')
  await page.screenshot({ path: info.outputPath('checkout-validacion.png'), fullPage: true })

  await page.getByRole('radio', { name: /Retiro en tienda/ }).check()
  await expect(address).toHaveCount(0)
  await name.fill('Cliente Demo')
  await email.fill('cliente@example.com')
  await page.getByRole('checkbox', { name: /18 años/ }).check()
  await submit.click()
  await expect(page.getByText('Pedido ficticio confirmado. No se realizó ningún cobro real.')).toBeVisible()
  await expect(amount(page, 'Costo de entrega')).toHaveText('$0')
  await expect(amount(page, 'Total final')).toHaveText('$4.380')
})

test('conserva un pedido de tres categorías aunque cambie el catálogo', async ({ page }) => {
  const items = [
    { productId: 'brava-lager', name: 'Brava Lager', quantity: 2, unitPrice: 2190 },
    { productId: 'quebrada-carmenere', name: 'Quebrada Carménère', quantity: 1, unitPrice: 6490 },
    { productId: 'onda-tonica', name: 'Onda Tónica Original', quantity: 2, unitPrice: 1190 },
  ]
  await page.goto('/#catalogo')
  for (const item of items) {
    const add = page.getByRole('button', { name: `Agregar al carrito · ${item.name}`, exact: true })
    for (let unit = 0; unit < item.quantity; unit++) await add.click()
  }
  await page.getByRole('link', { name: /Unidades en el carrito de demostración/ }).click()
  await page.getByRole('link', { name: 'Ir al checkout' }).click()
  await page.getByRole('radio', { name: /Despacho local simulado/ }).check()
  await page.getByLabel('Nombre ficticio').fill('Cliente Demo')
  await page.getByLabel('Correo ficticio').fill('cliente@example.com')
  await page.getByLabel('Dirección ficticia').fill('Calle de prueba 123')
  await page.getByRole('checkbox', { name: /18 años/ }).check()
  await page.getByRole('button', { name: 'Confirmar compra simulada' }).click()

  const number = page.locator('[data-order-number]')
  await expect(number).toHaveText(/^LP-[0-9a-f-]{36}$/)
  const id = await number.innerText()
  const confirmation = page.url()
  const readOrder = () => page.evaluate((number) => {
    return JSON.parse(localStorage.getItem(`la-previa:pedido:v1:${number}`)!)
  }, id)
  const original = await readOrder()
  expect(original).toEqual({
    version: 1, id, createdAt: expect.any(String), status: 'confirmado', simulated: true, items,
    delivery: { id: 'despacho', name: 'Despacho local simulado', estimate: 'Entrega en 60–120 minutos', cost: 2990 },
    subtotal: 13250, total: 16240,
  })
  expect(original.items.map(({ quantity, unitPrice }: typeof items[number]) => quantity * unitPrice))
    .toEqual([4380, 6490, 2380])

  // Sirve solo a esta prueba una revisión del catálogo incluido en el bundle de producción.
  await page.route('**/assets/*.js', async (route) => {
    const response = await route.fetch()
    const bundle = await response.text()
    const updated = bundle.replace(
      /(Brava Lager)([^{}]*?\bprice["']?\s*:\s*)2190\b/,
      (_match, name, fields) => `${name} Edición 2${fields}9990`,
    )
    await route.fulfill({ response, body: updated })
  })
  await page.reload()
  await expect(number).toHaveText(id)
  expect(await readOrder()).toEqual(original)
  const lines = page.getByRole('list', { name: 'Productos del pedido' }).getByRole('listitem')
  await expect(lines).toHaveCount(items.length)
  const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' })
  for (const [index, item] of items.entries()) {
    await expect(lines.nth(index).getByText(item.name, { exact: true })).toBeVisible()
    await expect(lines.nth(index)).toContainText(`${item.quantity} × ${clp.format(item.unitPrice)}`)
  }
  await expect(amount(page, 'Subtotal de productos')).toHaveText('$13.250')
  await expect(amount(page, 'Costo de entrega')).toHaveText('$2.990')
  await expect(amount(page, 'Total final')).toHaveText('$16.240')
  await expect(page.getByText('Confirmado', { exact: true })).toBeVisible()
  await expect(page.getByText('Despacho local simulado', { exact: true })).toBeVisible()
  await expect(page.getByText('Entrega en 60–120 minutos', { exact: true })).toBeVisible()

  await page.getByRole('link', { name: 'Volver al catálogo' }).click()
  const changed = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Brava Lager Edición 2' }) })
  await expect(changed.getByText('$9.990', { exact: true })).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(confirmation)
  await expect(number).toHaveText(id)
  await expect(amount(page, 'Total final')).toHaveText('$16.240')
})

test('checkout directo con carrito vacío bloquea la compra y conduce al catálogo', async ({ page }) => {
  await page.goto('/#checkout')
  await expect(page.getByRole('heading', { name: 'Checkout no disponible' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Confirmar compra simulada' })).toHaveCount(0)
  await page.getByRole('link', { name: 'Explorar catálogo' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Explora el catálogo' })).toBeFocused()
})

test('la consulta maneja pedidos inexistentes, datos corruptos y números inválidos', async ({ page }) => {
  await page.goto(`/#pedido/${orderNumber}`)
  await expect(page.getByRole('alert')).toContainText('No encontramos el pedido')
  await page.evaluate((key) => localStorage.setItem(key, '{no es un JSON válido'), storageKey)
  await page.reload()
  await expect(page.getByRole('alert')).toContainText('El pedido guardado está dañado')
  await page.getByRole('link', { name: 'Consultar otro pedido' }).click()
  await page.getByLabel('Número de pedido').fill('LP-mal')
  await page.getByRole('button', { name: 'Buscar pedido' }).click()
  await expect(page.getByRole('alert')).toContainText('Escribe el número completo')
})

test('si falla el guardado se conservan el carrito y el formulario', async ({ page }) => {
  await openCheckout(page)
  await page.getByLabel('Nombre ficticio').fill('Cliente Demo')
  await page.getByLabel('Correo ficticio').fill('cliente@example.com')
  await page.getByRole('checkbox', { name: /18 años/ }).check()
  await page.evaluate(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Cuota de prueba', 'QuotaExceededError') }
  })
  await page.getByRole('button', { name: 'Confirmar compra simulada' }).click()
  await expect(page.getByRole('alert')).toContainText('No se guardó el pedido')
  await expect(page.getByLabel('Nombre ficticio')).toHaveValue('Cliente Demo')
  await expect(page.getByLabel('Correo ficticio')).toHaveValue('cliente@example.com')
  await expect(page.getByRole('link', { name: /Unidades en el carrito de demostración/ })).toContainText('demostración: 2')
  await expect(page).toHaveURL(/#checkout$/)
})

test('el logotipo oficial se carga en encabezado y pie', async ({ page }, info) => {
  await page.goto('/')
  for (const landmark of ['banner', 'contentinfo'] as const) {
    const region = page.getByRole(landmark)
    const logo = region.getByRole('img', { name: 'LA PREVIA BOTILLERÍA' })
    await expect(logo).toBeVisible()
    await expect(logo).toHaveJSProperty('naturalWidth', 1280)
    await expect(logo).toHaveJSProperty('naturalHeight', 1280)
    const box = await logo.boundingBox()
    expect(box?.width).toBe(box?.height)
    await region.screenshot({ path: info.outputPath(landmark === 'banner' ? 'encabezado.png' : 'pie.png') })
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await verifyWidth(page)
  await page.screenshot({ path: info.outputPath('logotipo.png') })
})
