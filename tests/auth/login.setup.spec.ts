import { test as setup, expect } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config({ path: ".env.test" });

const authFile = "playwright/.auth/user.json";

setup("Authenticate CityThreads user", async ({ page }) => {
  const username = process.env.CITYTHREADS_USERNAME;
  const password = process.env.CITYTHREADS_PASSWORD;

  expect(username).toBeTruthy();
  expect(password).toBeTruthy();

  await page.goto("https://server.crita.in/city-threads/test/login");

  await page
    .getByRole("textbox", { name: "Work email / Username" })
    .fill(username!);
  await page.getByRole("textbox", { name: "Password" }).fill(password!);

  await page.getByRole("button", { name: "Sign in" }).click();

  // TODO: Add an assertion confirming successful login
  // before saving the authentication state.

  await page.context().storageState({ path: authFile });
});
