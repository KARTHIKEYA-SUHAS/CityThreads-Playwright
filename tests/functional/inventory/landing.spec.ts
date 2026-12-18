import { test, expect } from "@playwright/test";

test.use({
  storageState: "playwright/.auth/user.json",
});

test("INV-001: Verify Products page and layout", async ({ page }) => {
  await page.goto(
    "https://server.crita.in/city-threads/test/admin/inventory/product",
  );

  // Verify Main Navigation
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();

  // Verify User Profile
  await expect(
    page.locator("div").filter({
      hasText: /^SKSuhas KartikeyaAdministrator18 Dec 2026$/,
    }),
  ).toBeVisible();

  // Verify Main Content
  await expect(page.getByRole("main").nth(1)).toBeVisible();

  // Verify Close Sidebar Button
  await expect(
    page.getByRole("button", { name: "Close sidebar" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Close sidebar" }).click();
  await page.getByRole("button", { name: "Expand sidebar" }).click();
});
