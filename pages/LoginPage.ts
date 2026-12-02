import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signIn: Locator;
    readonly signOut: Locator;
    readonly createAccountLink: Locator;
    readonly createAccountButton: Locator;
    readonly fullNameInput: Locator;
    readonly errorMessage: Locator;

    constructor(private page: Page) {
        this.emailInput = page.locator('#lemail');
        this.passwordInput = page.locator('#lpass');
        this.signIn = page.getByRole('button', { name: 'Sign in' });
        this.signOut = page.getByRole('button', { name: 'Sign out' });
        this.createAccountLink = page.getByText('Create account').first();
        this.createAccountButton = page.getByRole('button', { name: 'Create account' });
        this.fullNameInput = page.getByLabel('Full name');
        this.errorMessage = page.locator('.err:not(:empty)').first();
    }

    async goto() {
        await this.page.goto('/');
    }

    /** Fills and submits the login form. No outcome assertion, so it works for negative tests. */
    async submitCredentials(email: string, password: string) {
        await this.goto();
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signIn.click();
    }

    /** Successful login: submits credentials and asserts the user is signed in. */
    async login(email: string, password: string) {
        await this.submitCredentials(email, password);
        await expect(this.signOut).toBeVisible({ timeout: 15000 });
    }

    /**
     * Registers a user, then signs out to return to the login form.
     * An error that looks like "already exists" is tolerated so reruns stay idempotent;
     * any other error fails fast instead of surfacing later as a confusing login failure.
     */
    async register(name: string, email: string, password: string) {
        await this.goto();
        await this.createAccountLink.click();
        await this.fullNameInput.fill(name);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.createAccountButton.click();

        // Wait for either outcome: signed in, or a non-empty error message
        await expect(this.signOut.or(this.errorMessage).first()).toBeVisible();

        if (await this.signOut.isVisible()) {
            await this.signOut.click(); // back to the login form
            return;
        }

        const error = await this.errorMessage.innerText();
        if (!/already|exists|registered/i.test(error)) {
            throw new Error(`Registration failed: ${error}`);
        }
        console.log('Register skipped (user exists):', error);
    }
}