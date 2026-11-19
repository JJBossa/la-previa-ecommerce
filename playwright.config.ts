import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/unit/**',
  reporter: 'list',
  workers: 2,
  use: { baseURL, channel: 'chrome' },
  projects: [
    { name: 'escritorio-1366', use: { viewport: { width: 1366, height: 900 } } },
    {
      name: 'movil-390',
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
  },
})
