
import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.test' });

test('AUTH-002: User should be able to request password reset instructions', async ({ page }) => {

  // 1. Navigate to Login Page
  await page.goto('https://server.crita.in/city-threads/test/login');

  // 2. Navigate to Forgot Password
  await expect(page.getByRole('link', { name: 'Forgot Password?' })).toBeVisible();
  await page.getByRole('link', { name: 'Forgot Password?' }).click();

  // 3. Verify Forgot Password Page
  await expect(page.getByRole('textbox', { name: 'Work email' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Send Reset Instructions' })).toBeVisible();

  // 4. Enter Work Email
  await page.getByRole('textbox', { name: 'Work email' })
    .fill(process.env.CITYTHREADS_USERNAME!);

  // 5. Send Reset Instructions
  await page.getByRole('button', { name: 'Send Reset Instructions' }).click();

  // 6. Verify Confirmation Message
  await expect(page.getByRole('heading', { name: 'Check your email' })).toBeVisible();
  await expect(page.getByText('If an account exists for this')).toBeVisible();

  // 7. Verify Back to Sign In
  await expect(page.getByRole('link', { name: 'Back to Sign In' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to Sign In' }).click();

  // 8. Verify Login Page
  await expect(page.getByRole('textbox', { name: 'Work email / Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();

});
