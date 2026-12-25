import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? 'github' : 'line',
  use: { baseURL: 'http://localhost:4173' },
  webServer: { command: 'node scripts/preview.mjs 4173', url: 'http://localhost:4173', reuseExistingServer: !process.env.CI },
})
