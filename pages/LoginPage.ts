import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signIn: Locator;
    readonly errorMessage: Locator;

    constructor(private page: Page) {
        this.emailInput = page.locator('#lemail');
        this.passwordInput = page.locator('#lpass');
        this.signIn = page.getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.locator('.err:not(:empty)').first();
    }

    async register(name: string, email: string, password: string) {
        await this.page.goto('/');
        await this.page.getByText('Create account').first().click();
        await this.page.getByLabel('Full name').fill(name);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.page.getByRole('button', { name: 'Create account' }).click();

        // Wait for either outcome: signed in, or a non-empty error message
        const signOut = this.page.getByRole('button', { name: 'Sign out' });
        await expect(signOut.or(this.errorMessage).first()).toBeVisible();

        if (await signOut.isVisible()) {
            await signOut.click();   // back to the login form
        } else {
            console.log('Register error:', await this.errorMessage.innerText());
        }
    }

    async login(email: string, password: string) {
        await this.page.goto('/');
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signIn.click();
        await expect(this.page.getByRole('button', { name: 'Sign out' })).toBeVisible({ timeout: 15000 });
    }
}