import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('register, log in and save session', async ({ page }) => {
    const loginPage = new LoginPage(page);


    await loginPage.register(process.env.SHOP_NAME!, process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
    for (const k of ['SHOP_NAME', 'SHOP_EMAIL', 'SHOP_PASSWORD']) {
  if (!process.env[k]) throw new Error(`Missing env var: ${k}`);
}
    await loginPage.login(process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
    await expect(page.locator('div.grid:visible')).toBeVisible();
    await page.context().storageState({ path: authFile });

});