import { defineConfig } from 'playwright/test';

export default defineConfig({
<<<<<<< HEAD
<<<<<<< HEAD
  testDir: './tests/cv-visual',
  testMatch: ['**/*.spec.mjs', '**/*.test.mjs'],
  fullyParallel: false,
  workers: 1,
  retries: 0,
  // Missing baselines require an explicit, reviewed Linux update.
  updateSnapshots: 'none',
=======
  testDir: './test/cv-visual',
  testMatch: '**/*.spec.mjs',
  fullyParallel: false,
  workers: 1,
  retries: 0,
>>>>>>> 01b0f77d (chore: auto-update system files to v1.27.0)
=======
  testDir: './tests/cv-visual',
  testMatch: ['**/*.spec.mjs', '**/*.test.mjs'],
  fullyParallel: false,
  workers: 1,
  retries: 0,
  // Missing baselines require an explicit, reviewed Linux update.
  updateSnapshots: 'none',
>>>>>>> 0487963b (chore: auto-update system files to v1.38.0)
  timeout: 60_000,
  expect: { timeout: 10_000 },
  outputDir: 'test-results/cv-visual-results',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  use: {
    browserName: 'chromium',
    viewport: { width: 1050, height: 1485 },
    deviceScaleFactor: 1,
    locale: 'en-US',
    timezoneId: 'UTC',
    colorScheme: 'light',
  },
});
