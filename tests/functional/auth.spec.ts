import { test, expect } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config({ path: ".env.test" });

test("AUTH-001: User should be able to sign in", async ({ page }) => {
  // 1. Navigate to Login Page
  await page.goto("https://server.crita.in/city-threads/test/login");

  // 2. Verify Login Page Elements
  await expect(page.getByText("CITY THREADS", { exact: true })).toBeVisible();
  await expect(
    page.getByText("TEXTILE WAREHOUSE", { exact: true }),
  ).toBeVisible();
  await expect(page.locator('[data-slot="card-title"]')).toHaveText("Sign in");
  await expect(
    page.getByText("Use your City Threads work account."),
  ).toBeVisible();

  // 3. Verify Login Form Elements
  await expect(
    page.getByRole("textbox", { name: "Work email / Username" }),
  ).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Password" })).toBeVisible();
  await expect(page.getByText("Forgot Password?")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Show password" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();

  // 4. Enter Login Credentials
  await page
    .getByRole("textbox", { name: "Work email / Username" })
    .fill(process.env.CITYTHREADS_USERNAME!);

  await page
    .getByRole("textbox", { name: "Password" })
    .fill(process.env.CITYTHREADS_PASSWORD!);

  // 5. Show Password
  await page.getByRole("button", { name: "Show password" }).click();
  await page.getByRole("button", { name: "Hide password" }).click();

  // 6. Sign In
  await page.getByRole("button", { name: "Sign in" }).click();
});
