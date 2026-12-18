import { test, expect } from "@playwright/test";

test("SMOKE-001: CityThreads application is accessible", async ({ page }) => {
  const response = await page.goto("./");

  expect(response, "Application did not return a response").not.toBeNull();

  expect(
    response!.ok(),
    `Application returned HTTP ${response!.status()}`,
  ).toBeTruthy();

  await expect(page.locator("body")).not.toBeEmpty();
});
