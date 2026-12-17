const { test, expect } = require('@playwright/test');

test('OrangeHRM demo login', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  // Wait for username field to be visible
  await page.waitForSelector('input[name="username"]', { timeout: 10000 });

  // Fill credentials
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');

  // Click submit button
  const submitButton = page.locator('button[type="submit"]');
  await submitButton.click();

  // Wait for navigation to dashboard - with extended timeout
  await page.waitForURL(/dashboard/, { timeout: 15000 });

  // Verify dashboard is loaded
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toBeVisible({ timeout: 10000 });
});
