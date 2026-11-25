import { expect, test, type Page } from '@playwright/test'

const cartLink = (page: Page) => page.getByRole('link', { name: /Unidades en el carrito de demostración/ })
const cartView = (page: Page) => page.getByRole('region', { name: 'Carrito de compras' })
const cardAdd = (page: Page, name: string) => page.getByRole('button', { name: `Agregar al carrito · ${name}` })

function amount(page: Page, label: string) {
  return page.getByRole('complementary', { name: 'Resumen del carrito' })
    .getByText(label, { exact: true }).locator('..').locator('dd')
}

test('agrega desde catálogo y ficha, agrupa repetidos y calcula F06 en ambos modos', async ({ page }, info) => {
  await page.goto('/#catalogo')
  await cardAdd(page, 'Brava Lager').click()
  await expect(cartLink(page)).toContainText('demostración: 1')
  await expect(page.getByText('En el carrito: 1', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Brava Lager', exact: true }).click()
  await page.getByRole('button', { name: 'Agregar al carrito', exact: true }).click()
  await expect(cartLink(page)).toContainText('demostración: 2')
  await cartLink(page).click()

  const cart = cartView(page)
  await expect(cart.getByRole('heading', { name: 'Carrito de compras' })).toBeFocused()
  await expect(cart.getByRole('listitem')).toHaveCount(1)
  await expect(cart.getByRole('heading', { name: '2 unidades en el carrito' })).toBeVisible()
  await expect(cart.getByText('Precio unitario').locator('..').locator('dd')).toHaveText('$2.190')
  await expect(cart.getByText('Subtotal', { exact: true }).locator('..').locator('dd')).toHaveText('$4.380')

  await expect(cart.getByRole('radio', { name: /Retiro en tienda/ })).toBeChecked()
  await expect(cart.getByText(/Listo en 30–60 minutos/)).toBeVisible()
  await expect(cart.getByText(/Entrega en 60–120 minutos/)).toBeVisible()
  await expect(amount(page, 'Subtotal de productos')).toHaveText('$4.380')
  await expect(amount(page, 'Costo de entrega')).toHaveText('$0')
  await expect(amount(page, 'Total final')).toHaveText('$4.380')

  await cart.getByRole('radio', { name: /Despacho local simulado/ }).check()
  await expect(amount(page, 'Costo de entrega')).toHaveText('$2.990')
  await expect(amount(page, 'Total final')).toHaveText('$7.370')

  await cart.getByRole('textbox', { name: 'Cantidad de Brava Lager' }).fill('3')
  await cart.getByRole('button', { name: 'Actualizar cantidad de Brava Lager' }).click()
  await expect(cart.getByRole('status')).toHaveText('Cantidad de Brava Lager actualizada a 3.')
  await expect(cartLink(page)).toContainText('demostración: 3')
  await expect(amount(page, 'Subtotal de productos')).toHaveText('$6.570')
  await expect(amount(page, 'Total final')).toHaveText('$9.560')

  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }))
  expect(widths.viewport).toBe(page.viewportSize()?.width)
  expect(widths.content).toBeLessThanOrEqual(widths.viewport)
  await page.screenshot({ path: info.outputPath('carrito.png'), fullPage: true })
})

test('rechaza cero, negativos, fracciones y cantidades sobre stock sin cambiar los importes', async ({ page }) => {
  await page.goto('/#catalogo')
  await cardAdd(page, 'Onda Tónica Original').click()
  await cartLink(page).click()
  const cart = cartView(page)
  const quantity = cart.getByRole('textbox', { name: 'Cantidad de Onda Tónica Original' })

  for (const input of ['-1', '0', '1.5', '3']) {
    await quantity.fill(input)
    await quantity.press('Enter')
    await expect(quantity).toHaveAttribute('aria-invalid', 'true')
    await expect(cart.getByRole('status')).toHaveText(input === '3'
      ? 'El stock de Onda Tónica Original permite hasta 2 unidades.'
      : 'Ingresa una cantidad entera mayor o igual a 1.')
    await expect(cartLink(page)).toContainText('demostración: 1')
    await expect(amount(page, 'Total final')).toHaveText('$1.190')
  }
  await quantity.fill('2')
  await quantity.press('Enter')
  await expect(quantity).toHaveAttribute('aria-invalid', 'false')
  await expect(cartLink(page)).toContainText('demostración: 2')
  await expect(amount(page, 'Total final')).toHaveText('$2.380')
})

test('bloquea agotados, elimina una línea y vacía el carrito con regreso al catálogo', async ({ page }) => {
  await page.goto('/#carrito')
  const cart = cartView(page)
  await expect(cart.getByRole('heading', { name: 'Tu carrito está vacío' })).toBeVisible()
  await cart.getByRole('link', { name: 'Explorar catálogo' }).click()
  await expect(page.getByRole('heading', { name: 'Explora el catálogo' })).toBeFocused()
  const unavailable = page.getByRole('button', { name: 'No disponible · Brava Stout' })
  await expect(unavailable).toBeDisabled()
  await unavailable.evaluate((button) => (button as HTMLButtonElement).click())
  await expect(cartLink(page)).toContainText('demostración: 0')

  await cardAdd(page, 'Brava Lager').click()
  await cardAdd(page, 'Pisco Altoclaro 35°').click()
  await cartLink(page).click()
  await expect(cart.getByRole('listitem')).toHaveCount(2)
  await expect(amount(page, 'Subtotal de productos')).toHaveText('$11.180')
  await cart.getByRole('button', { name: 'Eliminar Brava Lager' }).click()
  await expect(cart.getByRole('heading', { name: 'Carrito de compras' })).toBeFocused()
  await expect(cart.getByRole('status')).toHaveText('Eliminaste Brava Lager del carrito.')
  await expect(cart.getByRole('listitem')).toHaveCount(1)
  await expect(cartLink(page)).toContainText('demostración: 1')
  await expect(amount(page, 'Total final')).toHaveText('$8.990')
  await cart.getByRole('button', { name: 'Vaciar carrito' }).click()
  await expect(cart.getByRole('status')).toHaveText('El carrito quedó vacío.')
  await expect(cartLink(page)).toContainText('demostración: 0')
  await expect(cart.getByRole('heading', { name: 'Tu carrito está vacío' })).toBeVisible()
  await cart.getByRole('link', { name: 'Explorar catálogo' }).click()
  await expect(page).toHaveURL(/#catalogo$/)
  await cardAdd(page, 'Brava Lager').click()
  await cartLink(page).click()
  await cart.getByRole('button', { name: 'Eliminar Brava Lager' }).click()
  await expect(cart.getByRole('heading', { name: 'Tu carrito está vacío' })).toBeVisible()
  await expect(cartLink(page)).toContainText('demostración: 0')
})

test('opera el carrito con teclado y conserva la modalidad al navegar', async ({ page }) => {
  await page.goto('/#catalogo')
  await cardAdd(page, 'Brava Lager').press('Enter')
  await cartLink(page).press('Enter')
  const cart = cartView(page)
  await expect(cart.getByRole('heading', { name: 'Carrito de compras' })).toBeFocused()
  await page.keyboard.press('Tab')
  const clear = cart.getByRole('button', { name: 'Vaciar carrito' })
  await expect(clear).toBeFocused()
  await expect(clear).toHaveCSS('outline-style', 'solid')

  const pickup = cart.getByRole('radio', { name: /Retiro en tienda/ })
  await pickup.press('ArrowDown')
  await expect(cart.getByRole('radio', { name: /Despacho local simulado/ })).toBeChecked()
  await cart.getByRole('link', { name: 'Brava Lager', exact: true }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Brava Lager', exact: true })).toBeFocused()
  await page.getByRole('button', { name: 'Agregar al carrito' }).press('Enter')
  await cartLink(page).press('Enter')
  await expect(cart.getByRole('radio', { name: /Despacho local simulado/ })).toBeChecked()
  await expect(cart.getByRole('textbox', { name: 'Cantidad de Brava Lager' })).toHaveValue('2')
  await expect(amount(page, 'Total final')).toHaveText('$7.370')

  await page.getByRole('link', { name: 'Saltar al contenido' }).press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await expect(page).toHaveURL(/#carrito$/)
})
