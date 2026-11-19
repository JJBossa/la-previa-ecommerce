import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/unit',
  reporter: 'list',
  outputDir: './test-results/unit',
})
