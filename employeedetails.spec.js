const { test, expect } = require('@playwright/test');

test('Extract employee data from OrangeHRM', async ({ page }) => {
  // 1. Go to OrangeHRM demo login page
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  // 2. Log in with default demo credentials
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3. Navigate to PIM (Employee List)
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.waitForSelector('.oxd-table-card');

  // 4. Get employee rows and print ID, First/Middle Name, and Last Name
  const rows = page.locator('.oxd-table-card');
  const count = await rows.count();

  console.log(`Found ${count} employees on this page:`);

  for (let i = 0; i < count; i++) {
    const cells = rows.nth(i).locator('.oxd-table-cell');
    const id = await cells.nth(1).innerText();
    const firstName = await cells.nth(2).innerText();
    const lastName = await cells.nth(3).innerText();

    console.log(`${id} | ${firstName} ${lastName}`);
  }
});