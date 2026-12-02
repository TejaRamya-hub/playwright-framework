import { Page, Locator } from '@playwright/test';


export class LoginPage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signIn: Locator;
    readonly errorMessage: Locator;

    constructor(private page: Page) {
        //const form = page.locator('form:visible');   // only the form currently shown
        this.emailInput = page.locator('#lemail');
        this.passwordInput = page.locator('#lpass');
        this.signIn = page.getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.locator('.err');
    }

    async register(name: string, email: string, password: string) {
        await this.page.goto(process.env.BASE_URL!);
        await this.page.getByText('Create account').first().click();
        await this.page.getByLabel('Full name').fill(name); // tab; adjust after Pick locator
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.page.getByRole('button', { name: 'Create account' }).click();
        await this.page.getByRole('button', { name: 'Sign out' }).click();
    }

    async login(email: string, password: string) {
        await this.page.goto(process.env.BASE_URL!);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signIn.click();
    }
}


