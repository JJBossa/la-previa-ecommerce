import { readFileSync } from 'node:fs'
import { expect, test, type Locator, type Page } from '@playwright/test'
import type { Product } from '../src/features/catalog/products'

const products = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url), 'utf8')) as Product[]
const output = JSON.parse(readFileSync(new URL('../src/data/recommendations.json', import.meta.url), 'utf8')) as {
  profiles: { id: string; productIds: string[] }[]
  clusters: { products: Record<string, { group: number; relatedProductIds: string[] }> }
}

async function expectSuggestions(region: Locator, ids: string[]) {
  const expected = ids.map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product?.available && product.stock > 0)).slice(0, 3)
  const list = region.getByRole('list', { name: 'Productos recomendados' })
  await expect(list.getByRole('heading')).toHaveText(expected.map(({ name }) => name))
  await expect(list.getByRole('link', { name: 'Brava Stout' })).toHaveCount(0)
  await expect(list.getByRole('link', { name: 'Ron Altoclaro Dorado' })).toHaveCount(0)
  for (const { name, id } of expected) {
    await expect(list.getByRole('link', { name, exact: true })).toHaveAttribute('href', `#producto/${id}`)
  }
  const first = expected[0]
  if (!first) throw new Error('La prueba requiere una recomendación comprable.')
  return first
}

async function expectResponsive(page: Page) {
  const { width, scrollWidth } = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(width).toBe(page.viewportSize()?.width)
  expect(scrollWidth).toBeLessThanOrEqual(width)
}

test('los perfiles muestran resultados supervisados distintos y abren fichas', async ({ page }, info) => {
  await page.goto('/#catalogo')
  await page.getByRole('link', { name: 'Ver recomendaciones por perfil' }).press('Enter')
  const region = page.getByRole('region', { name: 'Recomendaciones por perfil' })
  await expect(region.getByRole('heading', { level: 1 })).toBeFocused()
  await expect(region.getByText(/preferencias ficticias/)).toBeVisible()
  const select = region.getByRole('combobox', { name: 'Perfil ficticio' })
  const [one, two] = output.profiles
  await expect(select).toHaveValue(one.id)
  const first = await expectSuggestions(region, one.productIds)
  await expectResponsive(page)
  await page.screenshot({ path: info.outputPath('perfil-inicial.png'), fullPage: true })
  await select.selectOption(two.id)
  const second = await expectSuggestions(region, two.productIds)
  expect(first.id).not.toBe(second.id)
  await expectResponsive(page)
  await page.screenshot({ path: info.outputPath('perfil-alternativo.png'), fullPage: true })
  await region.getByRole('link', { name: second.name, exact: true }).press('Enter')
  await expect(page.getByRole('heading', { name: second.name, level: 1 })).toBeFocused()
})

test('las fichas enlazan a productos comprables de su grupo no supervisado', async ({ page }, info) => {
  const id = 'brava-lager'
  await page.goto(`/#producto/${id}`)
  const region = page.getByRole('region', { name: 'Productos relacionados' })
  await expect(region.getByText(/Agrupamiento no supervisado/)).toBeVisible()
  const first = await expectSuggestions(region, output.clusters.products[id].relatedProductIds)
  expect(first.id).not.toBe(id)
  expect(output.clusters.products[first.id].group).toBe(output.clusters.products[id].group)
  await expectResponsive(page)
  await region.screenshot({ path: info.outputPath('relacionados.png') })
  await region.getByRole('link', { name: first.name, exact: true }).click()
  await expect(page.getByRole('heading', { name: first.name, level: 1 })).toBeFocused()
})
