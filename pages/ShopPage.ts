import { Page, Locator } from '@playwright/test';

export class ShopPage {
  readonly openCartButton: Locator;
  readonly signOutButton: Locator;

  constructor(private page: Page) {
    this.openCartButton = page.getByRole('button', { name: 'Open cart' });
    this.signOutButton = page.getByRole('button', { name: 'Sign out' });

  }

  productCard(name: string): Locator {
    return this.page
      .locator('div.grid:visible')
      .locator('article')
      .filter({ hasText: name });
  }

  quantity(name: string): Locator {
    return this.productCard(name).locator('span').last();
  }

  async addToCart(name: string) {
    await this.productCard(name).locator('button.add').click();
  }

  async addOne(name: string) {
    await this.productCard(name).getByRole('button', { name: 'Add one' }).click();
  }

  async removeOne(name: string) {
    await this.productCard(name).getByRole('button', { name: 'Remove one' }).click();
  }

  async openCart() {
    await this.openCartButton.click();
  }
}