import { test, expect } from '../../fixtures';
import { LoginPage } from '../../pages/LoginPage';

let loginPage: LoginPage;
test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto(process.env.BASE_URL!);
});

test('Create account form toggles password visibility', async ({ page }) => {
    await page.locator('#tab-up').click();
    await page.getByLabel('Full name').fill('Test Dummy');
    await page.locator('#lemail').clear();
    await page.locator('#lemail').fill(process.env.SHOP_EMAIL!);
    await page.locator('#lpass').fill(process.env.SHOP_PASSWORD!);
    await page.getByRole('button', { name: 'Show' }).click();
    await expect(page.locator('#lpass').last()).toHaveValue('Dummy@test123!');
});

test('Continue as guest', async ({ page }) => {
    await page.getByRole('button', { name: 'Continue as guest' }).click();
    await expect(page.locator('span.hi:visible')).toContainText('Browsing');
});

test('Valid user login',{ tag: '@smoke' }, async ({ page }) => {
    await loginPage.register(process.env.SHOP_NAME!,process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
    await loginPage.login(process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
    await expect(page.locator('span.hi:visible')).toContainText(/Hi, TestDummy/);
});

test('Forgot password', async ({ page }) => {
    await page.getByRole('button', { name: 'Forgot password?' }).click();
    await expect(page.locator('#ltitle')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Save new password' })).toBeVisible();
});

 test('Wrong password shows an error', async () => {
    await loginPage.register(process.env.SHOP_NAME!,process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
    await loginPage.submitCredentials(process.env.SHOP_EMAIL!, 'Dummy@test123');
    await expect(loginPage.errorMessage).not.toBeEmpty();
    await expect(loginPage.errorMessage).toBeVisible();
    

});