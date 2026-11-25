import { expect, test, type Page } from '@playwright/test'
import { demoDeliveryOptions } from '../src/data/demoDelivery'

const navName = 'Información de La Previa'
const message = '¿Cómo puedo simular el retiro de un pedido de prueba?'
const storagePrefix = 'la-previa:consulta:v1:'

async function openFromFooter(page: Page, name: string) {
  await page.getByRole('navigation', { name: navName }).getByRole('link', { name, exact: true }).press('Enter')
  await expect(page.getByRole('heading', { name, exact: true, level: 1 })).toBeFocused()
}

async function expectResponsive(page: Page) {
  const { width, scrollWidth } = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(width).toBe(page.viewportSize()?.width)
  expect(scrollWidth).toBeLessThanOrEqual(width)
}

test('navega con teclado a políticas y a preguntas frecuentes', async ({ page }, info) => {
  await page.goto('/')
  await openFromFooter(page, 'Condiciones y privacidad')
  await expect(page.getByText(/El equipo académico del proyecto/)).toBeVisible()
  await expect(page.getByText(/1 de diciembre de 2026/)).toBeVisible()
  await expect(page.getByText(/15 de octubre de 2027/, { exact: true })).toBeVisible()
  await expect(page.getByText(/9 de diciembre de 2026 resulta aplicable la Ley 19.628/)).toBeVisible()
  await expect(page.getByRole('link', { name: /Ley 19.628/ })).toHaveAttribute('href', /idNorma=141599/)
  await expect(page.getByRole('link', { name: /Ley 21.719/ })).toHaveAttribute('href', /idNorma=1209272/)
  await expect(page.getByRole('link', { name: /Ley 21.855/ })).toHaveAttribute('href', /idNorma=1230520/)
  await expectResponsive(page)
  await page.screenshot({ path: info.outputPath('politicas.png'), fullPage: true })
  await openFromFooter(page, 'Ayuda y contacto')

  const faq = page.getByRole('region', { name: 'Preguntas frecuentes' })
  await faq.getByText('¿Dónde veo mi pedido de prueba?', { exact: true }).press('Enter')
  await expect(faq.getByRole('link', { name: 'Buscar un pedido simulado' })).toBeVisible()
  await faq.getByText('¿Qué diferencia hay entre retiro y despacho?', { exact: true }).press('Space')
  await expect(faq.getByRole('link', { name: 'Revisar modalidades de entrega' })).toBeVisible()
  await expectResponsive(page)
  await page.screenshot({ path: info.outputPath('ayuda.png'), fullPage: true })
})

test('muestra los datos confirmados del negocio y enlaces de contacto accesibles', async ({ page }) => {
  const address = 'Lautaro 982, Santa Juana, Región del Biobío, Chile'
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
  await page.goto('/')
  const footerBusiness = page.getByRole('contentinfo').getByRole('region', { name: 'Información comercial' })
  await expect(footerBusiness.getByRole('heading', { name: 'La Previa — Botillería' })).toBeVisible()
  await expect(footerBusiness.getByRole('link', { name: /Lautaro 982.*Google Maps/ })).toHaveAttribute('href', maps)
  await expect(footerBusiness.getByRole('link', { name: 'Llamar' })).toHaveAttribute('href', 'tel:+56977557599')
  await expect(footerBusiness.getByRole('link', { name: 'Abrir WhatsApp' })).toHaveAttribute('href', 'https://wa.me/56977557599')
  await expect(footerBusiness.getByRole('link', { name: 'Escribir por correo' })).toHaveAttribute('href', 'mailto:bossajuanjose@gmail.com')
  await expectResponsive(page)

  await openFromFooter(page, 'Ayuda y contacto')
  const contact = page.getByRole('region', { name: 'Contacto comercial' })
  await expect(contact.getByText(address, { exact: true })).toBeVisible()
  await expect(contact.getByText('Domingo a jueves', { exact: true }).locator('..')).toContainText('10:00 a 01:00 del día siguiente')
  await expect(contact.getByText('Viernes y sábado', { exact: true }).locator('..')).toContainText('10:00 a 02:00 del día siguiente')
  for (const [name, href] of [
    ['Ver ubicación en Google Maps', maps],
    ['Llamar al +56 9 7755 7599', 'tel:+56977557599'],
    ['Abrir WhatsApp', 'https://wa.me/56977557599'],
    ['bossajuanjose@gmail.com', 'mailto:bossajuanjose@gmail.com'],
  ]) {
    await page.keyboard.press('Tab')
    const link = contact.getByRole('link', { name, exact: true })
    await expect(link).toBeFocused()
    await expect(link).toHaveAttribute('href', href)
  }
  await expect(contact.getByText(/se abren en aplicaciones externas/)).toBeVisible()
  await expectResponsive(page)

  await openFromFooter(page, 'Entrega y postventa')
  const pickup = page.getByRole('region', { name: 'Retiro en tienda' })
  await expect(pickup.getByText('Lautaro 982, Santa Juana', { exact: true })).toBeVisible()
  await expect(pickup.getByRole('link', { name: 'Ver ubicación en Google Maps' })).toHaveAttribute('href', maps)
  await expect(pickup.getByText(/01:00 del día siguiente/)).toBeVisible()
  await expect(pickup.getByText(/02:00 del día siguiente/)).toBeVisible()
  await expect(page.getByText(/exclusivamente dentro de Santa Juana, Chile/)).toBeVisible()
  await expect(page.getByRole('heading', { name: /Propuesta comercial pendiente de revisión/ })).toBeVisible()
  await page.getByRole('link', { name: 'Registrar una consulta de postventa' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Ayuda y contacto', level: 1 })).toBeFocused()
})

test('valida consultas ficticias y confirma solo el registro persistido en el navegador', async ({ page }, info) => {
  await page.goto('/#ayuda')
  await expect(page.getByRole('form').getByText(/guarda la consulta solo en este navegador/)).toBeVisible()
  const topic = page.getByLabel('Motivo', { exact: true })
  const text = page.getByLabel('Consulta ficticia', { exact: true })
  const save = page.getByRole('button', { name: 'Guardar consulta local' })
  await save.click()
  await expect(topic).toBeFocused()
  await expect(page.getByText('Selecciona el motivo de la consulta.')).toBeVisible()
  await expect(page.getByText(/al menos 10 caracteres/)).toBeVisible()
  await topic.selectOption('Retiro')
  await text.fill('Prueba')
  await save.click()
  await expect(text).toBeFocused()
  await expect(topic).toHaveValue('Retiro')
  await expect(text).toHaveValue('Prueba')
  await text.fill(message)
  await save.press('Enter')
  const status = page.getByRole('form').getByRole('status')
  await expect(status).toContainText('registrada únicamente en este navegador')
  await expect(status).toContainText('No se envió a un equipo.')
  const id = await status.locator('strong').innerText()
  await page.getByRole('form').screenshot({ path: info.outputPath('consulta-registrada.png') })
  await page.reload()
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), storagePrefix + id)
  expect(saved).toEqual({ version: 1, id, topic: 'Retiro', message, createdAt: expect.any(String) })
})

test('si falla el almacenamiento mantiene los campos y permite volver a guardar', async ({ page }) => {
  await page.goto('/#ayuda')
  await page.evaluate((prefix) => {
    const originalSetItem = Storage.prototype.setItem
    let fail = true
    Storage.prototype.setItem = function (key, value) {
      if (fail && key.startsWith(prefix)) {
        fail = false
        throw new DOMException('Cuota de prueba', 'QuotaExceededError')
      }
      originalSetItem.call(this, key, value)
    }
  }, storagePrefix)
  const topic = page.getByLabel('Motivo', { exact: true })
  const text = page.getByLabel('Consulta ficticia', { exact: true })
  const save = page.getByRole('button', { name: 'Guardar consulta local' })
  await topic.selectOption('Retiro')
  await text.fill(message)
  await save.click()
  await expect(page.getByRole('alert')).toContainText('No se pudo guardar la consulta')
  await expect(topic).toHaveValue('Retiro')
  await expect(text).toHaveValue(message)
  await expect(page.getByRole('form').getByRole('status')).toBeEmpty()
  await save.click()
  await expect(page.getByRole('form').getByRole('status')).toContainText('registrada únicamente')
})

test('los costos y plazos de ambas modalidades coinciden hasta recuperar el pedido', async ({ page }, info) => {
  const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' })
  await page.goto('/')
  await openFromFooter(page, 'Entrega y postventa')
  for (const option of demoDeliveryOptions) {
    const card = page.getByRole('region', { name: option.name, exact: true })
    await expect(card.getByText(clp.format(option.cost), { exact: true })).toBeVisible()
    await expect(card.getByText(option.estimate, { exact: true })).toBeVisible()
  }
  await expect(page.getByRole('link', { name: 'Registrar una consulta de postventa' })).toHaveAttribute('href', '#ayuda')
  await expectResponsive(page)
  await page.screenshot({ path: info.outputPath('entrega.png'), fullPage: true })

  for (const option of demoDeliveryOptions) {
    await page.goto('/#producto/brava-lager')
    await page.getByRole('button', { name: 'Agregar al carrito', exact: true }).click()
    await page.getByRole('link', { name: /Unidades en el carrito/ }).click()
    await expect(page.getByRole('link', { name: 'Ver condiciones de entrega' })).toHaveAttribute('href', '#entrega')

    const cost = page.getByText('Costo de entrega', { exact: true }).locator('..').locator('dd')
    const radio = page.getByRole('radio', { name: `${option.name} ${option.estimate} · ${clp.format(option.cost)}`, exact: true })
    await radio.check()
    await expect(cost).toHaveText(clp.format(option.cost))

    await page.getByRole('link', { name: 'Ir al checkout' }).click()
    await expect(radio).toBeChecked()
    await expect(cost).toHaveText(clp.format(option.cost))
    await expect(page.getByText(`${option.name} · ${option.estimate}`, { exact: true })).toBeVisible()
    await page.getByLabel('Nombre ficticio').fill('Cliente Demo')
    await page.getByLabel('Correo ficticio').fill('cliente@example.com')
    if (option.id === 'despacho') {
      await expect(page.getByLabel('Dirección ficticia')).toHaveAccessibleDescription(/simula un pedido dentro de Santa Juana/)
      await page.getByLabel('Dirección ficticia').fill('Calle de prueba 123')
    } else {
      await expect(page.getByLabel('Dirección ficticia')).toHaveCount(0)
    }
    await page.getByRole('checkbox', { name: /18 años/ }).check()
    await page.getByRole('button', { name: 'Confirmar compra simulada' }).click()
    await expect(page.getByRole('heading', { name: 'Confirmación del pedido' })).toBeVisible()
    await expect(cost).toHaveText(clp.format(option.cost))

    await page.reload()
    await expect(page.getByText(option.name, { exact: true })).toBeVisible()
    await expect(page.getByText(option.estimate, { exact: true })).toBeVisible()
    await expect(cost).toHaveText(clp.format(option.cost))
  }
})

test('captura las dos campañas y verifica sus destinos reales dentro del sitio', async ({ page }, info) => {
  await page.goto('/')
  await openFromFooter(page, 'Campañas de La Previa')
  await expectResponsive(page)
  const attraction = page.getByRole('article', { name: 'Campaña A de atracción' })
  const guidance = page.getByRole('article', { name: 'Campaña B de orientación de compra' })
  await expect(page.getByText(/no ofrecen promociones reales/)).toBeVisible()
  await expect(attraction.getByText(/Pieza académica · \+18/)).toBeVisible()
  await expect(guidance.getByText(/Pieza académica · Producto de demostración/)).toBeVisible()
  await expect(attraction.getByRole('heading', { name: /Toda junta parte en La Previa/ })).toBeVisible()
  await expect(guidance.getByRole('heading', { name: '¿Buscas algo sin alcohol?' })).toBeVisible()
  await expect(guidance.getByRole('img', { name: 'Envase de Onda Tónica Original' })).toHaveJSProperty('complete', true)
  await attraction.screenshot({ path: info.outputPath('campana-a.png') })
  await guidance.screenshot({ path: info.outputPath('campana-b.png') })
  await attraction.getByRole('link', { name: 'Explorar el catálogo', exact: true }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Explora el catálogo' })).toBeFocused()
  await openFromFooter(page, 'Campañas de La Previa')
  await guidance.getByRole('link', { name: 'Ver ficha de Onda Tónica Original' }).press('Enter')
  await expect(page).toHaveURL(/#producto\/onda-tonica$/)
  await expect(page.getByRole('heading', { name: 'Onda Tónica Original', level: 1 })).toBeFocused()
})
