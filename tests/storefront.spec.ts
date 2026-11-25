import { readFileSync } from 'node:fs'
import { expect, test, type Locator, type Page } from '@playwright/test'
import type { Product } from '../src/features/catalog/products'

const demoProducts = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url), 'utf8')) as Product[]
const allResults = `${demoProducts.length} productos`

function results(page: Page) {
  return page.getByRole('region', { name: 'Explora el catálogo' }).getByRole('status')
}

function detailURL(id: string) {
  return `/#producto/${id}`
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(dimensions.width).toBe(page.viewportSize()?.width)
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width)
}

async function contrast(text: Locator, surface: Locator) {
  function luminance(color: string) {
    const [r, g, b] = (color.match(/\d+/g) ?? []).slice(0, 3).map((value) => {
      const channel = Number(value) / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }

  const foreground = luminance(await text.evaluate((element) => getComputedStyle(element).color))
  const background = luminance(await surface.evaluate((element) => getComputedStyle(element).backgroundColor))
  return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05)
}

test('anuncia la carga del catálogo y la sustituye por los resultados', async ({ page }) => {
  // El catálogo local se resuelve enseguida. Observamos la primera actualización
  // del DOM desde antes del arranque, sin introducir una espera en la aplicación.
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const loading = Array.from(document.querySelectorAll('[role="status"]'))
        .find((element) => element.textContent === 'Cargando catálogo…')
      if (loading?.getClientRects().length && !document.getElementById('catalogo')) {
        document.documentElement.setAttribute('data-test-catalog-loading-observed', 'true')
      }
      if (document.getElementById('catalogo')) observer.disconnect()
    })
    observer.observe(document, { childList: true, subtree: true })
  })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-test-catalog-loading-observed', 'true')
  await expect(page.getByRole('heading', { name: 'Explora el catálogo' })).toBeVisible()
  await expect(results(page)).toHaveText(allResults)
  await expect(page.getByText('Cargando catálogo…', { exact: true })).toHaveCount(0)
})

test('catálogo adaptable y textos con contraste mínimo de 4,5:1', async ({ page }, info) => {
  await page.goto('/')
  const logo = page.getByRole('banner').getByRole('link', { name: /LA PREVIA/ })
  await expect(logo).toBeVisible()
  await expect(logo).toHaveCSS('background-color', 'rgb(255, 255, 255)')
  await expect(logo.getByRole('img')).toHaveCSS('mix-blend-mode', 'normal')
  await expect(page.getByText('Cervezas, vinos, destilados y opciones sin alcohol para compartir en tu próxima junta.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ver catálogo' })).toHaveAttribute('href', '#catalogo')
  await expect(page.getByRole('link', { name: 'Ver catálogo' })).toHaveCSS('background-color', 'rgb(255, 255, 255)')
  await expect(page.getByRole('group', { name: 'Evaluación A/B' })).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1, name: /Toda junta\s+parte en La Previa/ })).toBeVisible()
  await expect(results(page)).toHaveText(allResults)
  await expect(page.getByText('Catálogo de demostración. Productos, precios y stock ficticios.')).toBeVisible()
  await expectNoHorizontalOverflow(page)

  const cards = page.getByRole('article')
  await expect(cards).toHaveCount(demoProducts.length)
  const first = await cards.nth(0).boundingBox()
  const second = await cards.nth(1).boundingBox()
  expect(first).not.toBeNull()
  expect(second).not.toBeNull()
  if (!first || !second) throw new Error('No se encontraron las primeras tarjetas.')
  if (page.viewportSize()?.width === 390) {
    expect(second.x).toBe(first.x)
    expect(second.y).toBeGreaterThan(first.y + first.height)
  } else {
    const fourth = await cards.nth(3).boundingBox()
    expect(fourth?.y).toBe(first.y)
    expect(second.x).toBeGreaterThan(first.x)
  }

  const age = page.locator('.age-banner')
  await expect(age).toHaveCSS('background-color', 'rgb(23, 39, 28)')
  await expect(age).toHaveCSS('color', 'rgb(255, 255, 255)')
  const secondary = cards.first().getByText('Lata · 473 ml')
  const heroImage = await page.request.get('/images/previa.jpg')
  expect(heroImage.ok()).toBe(true)
  const ageRatio = await contrast(age, age)
  const secondaryRatio = await contrast(secondary, cards.first())
  expect(ageRatio).toBeGreaterThanOrEqual(4.5)
  expect(secondaryRatio).toBeGreaterThanOrEqual(4.5)
  await page.screenshot({ path: info.outputPath('portada.png') })

  await page.goto('/#catalogo')
  await expect(cards.first()).toBeInViewport()
  await expect(cards.first().locator('img')).toHaveJSProperty('naturalWidth', 320)
  await page.screenshot({ path: info.outputPath('catalogo.png') })

  await page.goto(detailURL('brava-lager'))
  const add = page.getByRole('button', { name: 'Agregar al carrito' })
  await expect(add).toBeEnabled()
  await expectNoHorizontalOverflow(page)
  const actionRatio = await contrast(add, add)
  expect(actionRatio).toBeGreaterThanOrEqual(4.5)
  console.log(`${info.project.name}: aviso ${ageRatio.toFixed(2)}, texto secundario ${secondaryRatio.toFixed(2)}, acción principal ${actionRatio.toFixed(2)}`)
  await page.screenshot({ path: info.outputPath('ficha.png') })
})

test('mantiene el contraste en navegación, enlaces y acción deshabilitada', async ({ page, isMobile }) => {
  const white = 'rgb(243, 246, 241)'
  const accent = 'rgb(255, 255, 255)'
  await page.goto('/#producto/brava-stout')
  const back = page.getByRole('link', { name: 'Volver al catálogo', exact: true })
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  const catalog = nav.getByRole('link', { name: 'Catálogo', exact: true })
  const unavailable = page.getByRole('button', { name: 'Agregar al carrito', exact: true })
  await expect(back).toHaveCSS('color', white)
  await expect(catalog).toHaveCSS('color', white)
  expect(await contrast(back, page.locator('html'))).toBeGreaterThanOrEqual(4.5)
  expect(await contrast(catalog, page.getByRole('banner'))).toBeGreaterThanOrEqual(4.5)
  await expect(unavailable).toBeDisabled()
  expect(await contrast(unavailable, unavailable)).toBeGreaterThanOrEqual(4.5)
  if (!isMobile) {
    await back.hover()
    await expect(back).toHaveCSS('color', white)
    await expect(back).toHaveCSS('text-decoration-color', accent)
  }
  await page.keyboard.press('Tab')
  await expect(unavailable).toBeFocused()
  await expect(unavailable).toHaveCSS('outline-color', accent)
  await expect(unavailable).toHaveCSS('outline-style', 'solid')
  const cart = nav.getByRole('link', { name: /Unidades en el carrito/ })
  await cart.press('Enter')
  await expect(cart).toHaveAttribute('aria-current', 'page')
  await expect(cart).toHaveCSS('color', white)
  await expect(cart).toHaveCSS('text-decoration-color', accent)
  await expect(cart).toHaveCSS('text-decoration-line', 'underline')
})

for (const version of ['A', 'B'] as const) {
  test(`versión ${version} del CTA conserva el acceso y la compra simulada`, async ({ page }, info) => {
    await page.goto('/?evaluacion=ab')
    const hero = page.getByRole('region', { name: /Toda junta/ })
    const action = hero.getByRole('link', { name: 'Ver catálogo', exact: true })
    const control = page.getByRole('group', { name: 'Evaluación A/B' })
    const a = control.getByRole('radio', { name: 'Versión A' })
    const b = control.getByRole('radio', { name: 'Versión B' })
    await expect(a).toBeChecked()
    const borderWidth = () => action.evaluate((element) => getComputedStyle(element, '::after').borderTopWidth)
    expect(await borderWidth()).toBe('1px')
    const initialSize = await action.boundingBox()
    expect(initialSize).not.toBeNull()
    await a.press('ArrowRight')
    await expect(b).toBeChecked()
    await expect(b).toBeFocused()
    expect(await borderWidth()).toBe('4px')
    if (version === 'A') {
      await b.press('ArrowLeft')
      await expect(a).toBeChecked()
      expect(await borderWidth()).toBe('1px')
    }
    await page.evaluate(() => window.scrollTo(0, 0))
    expect(await action.boundingBox()).toEqual(initialSize)
    await expect(action).toHaveAttribute('href', '#catalogo')
    await expect(action).toHaveCSS('color', 'rgb(23, 35, 14)')
    await expect(action).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    expect(await contrast(action, action)).toBeGreaterThanOrEqual(4.5)
    await expectNoHorizontalOverflow(page)
    await hero.screenshot({ path: info.outputPath(`portada-${version}.png`) })

    await hero.getByRole('heading', { level: 1 }).focus()
    await page.keyboard.press('Tab')
    await expect(action).toBeFocused()
    await expect(action).toHaveCSS('outline-style', 'solid')
    await action.press('Enter')
    await expect(page).toHaveURL(/#catalogo$/)
    await expect(page.getByRole('heading', { name: 'Explora el catálogo' })).toBeInViewport()

    await page.getByRole('searchbox', { name: 'Buscar productos por nombre' }).fill('Onda Tónica')
    await page.getByRole('link', { name: /Onda Tónica Original/ }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Onda Tónica Original', level: 1 })).toBeFocused()
    await expect(control).toHaveCount(0)
    await page.getByRole('button', { name: 'Agregar al carrito' }).click()
    await page.getByRole('link', { name: /Unidades en el carrito/ }).click()
    await page.getByRole('link', { name: 'Ir al checkout' }).click()
    await page.getByLabel('Nombre ficticio').fill('Cliente Demo')
    await page.getByLabel('Correo ficticio').fill('cliente@example.com')
    await page.getByRole('checkbox', { name: /18 años/ }).check()
    await page.getByRole('button', { name: 'Confirmar compra simulada' }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Confirmación del pedido' })).toBeFocused()
    await expect(page.getByText('Pedido ficticio confirmado. No se realizó ningún cobro real.')).toBeVisible()
  })
}

test('búsqueda insensible a tildes, filtro combinado, recuento y restablecimiento', async ({ page }) => {
  await page.goto('/#catalogo')
  const search = page.getByRole('searchbox', { name: 'Buscar productos por nombre' })
  await search.fill('  cArMeNeRe  ')
  await expect(results(page)).toHaveText('1 producto')
  await expect(page.getByRole('link', { name: 'Quebrada Carménère' })).toBeVisible()

  await page.getByRole('button', { name: 'Vinos' }).click()
  await expect(results(page)).toHaveText('1 producto')
  await expect(page.getByRole('button', { name: 'Vinos' })).toHaveAttribute('aria-pressed', 'true')

  await page.getByRole('button', { name: 'Cervezas' }).click()
  await expect(results(page)).toHaveText('0 productos · Sin coincidencias')
  await expect(page.getByText(/No encontramos productos/)).toBeVisible()

  await page.getByRole('button', { name: 'Limpiar búsqueda' }).click()
  await expect(search).toBeFocused()
  const beerCount = demoProducts.filter(({ category }) => category === 'cervezas').length
  await expect(results(page)).toHaveText(`${beerCount} productos`)
  await search.fill('brava')
  await page.getByRole('button', { name: 'Restablecer filtros' }).click()
  await expect(search).toBeFocused()
  await expect(search).toHaveValue('')
  await expect(page.getByRole('button', { name: 'Todo' })).toHaveAttribute('aria-pressed', 'true')
  await expect(results(page)).toHaveText(allResults)

  for (const [query, category, product] of [
    ['brava ambar', 'Cervezas', 'Brava Ámbar'],
    ['onda limon', 'Sin alcohol', 'Onda Limón'],
  ]) {
    await search.fill(query)
    await page.getByRole('button', { name: category, exact: true }).click()
    await expect(page.getByRole('link', { name: product, exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Restablecer filtros' }).click()
  }
})

test('navegación por teclado, foco visible y regreso al producto filtrado', async ({ page }) => {
  await page.goto('/')
  await expect(results(page)).toHaveText(allResults)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Ver catálogo' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#catalogo$/)

  await page.getByRole('searchbox').fill('pisco')
  const card = page.getByRole('link', { name: 'Pisco Altoclaro 35°' })
  await card.press('Enter')
  await expect(page.getByRole('heading', { name: 'Pisco Altoclaro 35°', level: 1 })).toBeFocused()
  await page.keyboard.press('Tab')
  const add = page.getByRole('button', { name: 'Agregar al carrito' })
  await expect(add).toBeFocused()
  await expect(add).toHaveCSS('outline-style', 'solid')
  await expect(add).toHaveCSS('outline-color', 'rgb(255, 255, 255)')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toContainText('1 unidad de Pisco Altoclaro')

  await page.goBack()
  await expect(card).toBeFocused()
  await expect(page.getByRole('searchbox')).toHaveValue('pisco')
  await expect(results(page)).toHaveText('1 producto')
})

test('las fichas tienen datos e imágenes propias y al menos doce permiten comprar', async ({ page }) => {
  const purchasable = demoProducts.filter(({ available, stock }) => available && stock > 0)
  expect(demoProducts.length).toBeGreaterThanOrEqual(14)
  expect(purchasable.length).toBeGreaterThanOrEqual(12)
  expect(new Set(demoProducts.map((product) => product.id)).size).toBe(demoProducts.length)
  expect(new Set(demoProducts.map((product) => product.image)).size).toBe(demoProducts.length)
  expect(new Set(purchasable.map((product) => product.category)).size).toBeGreaterThanOrEqual(3)
  const currency = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' })

  for (const product of demoProducts) {
    await page.goto(detailURL(product.id))
    const detail = page.getByRole('region', { name: product.name, exact: true })
    await expect(detail.getByRole('heading', { level: 1, name: product.name })).toBeVisible()
    await expect(detail.getByText(/Producto ficticio/)).toBeVisible()
    await expect(detail.getByText(product.description)).toBeVisible()
    await expect(detail.getByText(product.format)).toBeVisible()
    await expect(detail.getByText(product.conditions)).toBeVisible()
    await expect(detail.getByText(currency.format(product.price), { exact: false })).toBeVisible()
    await expect(detail.getByText(`Stock de demostración: ${product.stock}`, { exact: false })).toBeVisible()
    const image = detail.getByRole('img', { name: `Envase de ${product.name}` })
    await expect(image).toBeVisible()
    await expect(image).toHaveJSProperty('naturalWidth', 320)
    await expectNoHorizontalOverflow(page)

    const add = detail.getByRole('button', { name: 'Agregar al carrito' })
    if (product.available && product.stock > 0) {
      await expect(add).toBeEnabled()
      await add.click()
      await expect(detail.getByRole('status')).toContainText(`1 unidad de ${product.name}`)
    } else {
      await expect(add).toBeDisabled()
    }
  }
})

test('carrito compartido, confirmación y límites por stock o disponibilidad', async ({ page }) => {
  await page.goto(detailURL('onda-tonica'))
  const count = page.locator('.cart-count')
  const add = page.getByRole('button', { name: 'Agregar al carrito' })
  await expect(count).toContainText('carrito de demostración: 0')
  await add.click()
  await expect(count).toContainText('carrito de demostración: 1')
  await expect(page.getByRole('status')).toContainText('1 unidad de Onda Tónica Original')
  await add.click()
  await expect(count).toContainText('carrito de demostración: 2')
  await expect(page.getByRole('status')).toContainText('Alcanzaste el stock disponible.')
  await expect(add).toBeDisabled()
  await add.evaluate((element) => (element as HTMLButtonElement).click())
  await expect(count).toContainText('carrito de demostración: 2')

  await page.getByRole('link', { name: 'Volver al catálogo' }).click()
  await page.getByRole('link', { name: 'Brava Lager' }).click()
  await add.click()
  await expect(count).toContainText('carrito de demostración: 3')

  await page.getByRole('link', { name: 'Volver al catálogo' }).click()
  await page.getByRole('link', { name: 'Brava Stout' }).click()
  await expect(page.getByText('Agotado · Stock de demostración: 0')).toBeVisible()
  await expect(add).toBeDisabled()
  await page.getByRole('link', { name: 'Volver al catálogo' }).click()
  await page.getByRole('link', { name: 'Ron Altoclaro Dorado' }).click()
  await expect(page.getByText('No disponible · Stock de demostración: 3')).toBeVisible()
  await expect(add).toBeDisabled()
  await add.evaluate((element) => (element as HTMLButtonElement).click())
  await expect(count).toContainText('carrito de demostración: 3')

  await page.getByRole('link', { name: 'Volver al catálogo' }).click()
  await page.getByRole('link', { name: 'Gin Altoclaro Botánico' }).click()
  await add.evaluate((element) => {
    for (let attempt = 0; attempt < 10; attempt++) (element as HTMLButtonElement).click()
  })
  await expect(count).toContainText('carrito de demostración: 7')
  await expect(add).toBeDisabled()
})

test('una ficha inexistente ofrece volver a un catálogo operativo', async ({ page }) => {
  await page.goto(detailURL('no-existe'))
  await expect(page.getByRole('heading', { name: 'Producto no encontrado' })).toBeFocused()
  await expect(page.getByRole('button', { name: 'Agregar al carrito' })).toHaveCount(0)
  await page.getByRole('link', { name: 'Volver al catálogo' }).click()
  await expect(page.getByRole('heading', { name: 'Explora el catálogo' })).toBeFocused()
  await expect(results(page)).toHaveText(allResults)
})
