import { defineConfig, devices } from "@playwright/test";
import { env } from "node:process";

export default defineConfig({
  // Location of all test files
  testDir: "./tests",

  // Run independent tests in parallel
  fullyParallel: false,

  // CI-specific settings
  forbidOnly: !!env.CI,
  retries: env.CI ? 1 : 0,
  workers: 1,

  // Test reporting
  reporter: [
    ["list"],
    [
      "html",
      {
        outputFolder: "playwright-report",
        open: "never",
      },
    ],
    ["allure-playwright"],
  ],

  // Test execution settings
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },

  // Browser and failure settings
  use: {
    baseURL: "https://server.crita.in/city-threads/test/",
    headless: false,
    launchOptions: {
      slowMo: 1000,
    },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  // Browser configurations
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],

  // Test result storage
  outputDir: "test-results",
});
