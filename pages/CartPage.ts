import { Page, Locator } from '@playwright/test';


export class CartPage {
  readonly rows: Locator;
  readonly removeButtons: Locator;
  readonly discountInput: Locator;
  readonly applyButton: Locator;
  readonly total: Locator;
  readonly placeOrderButton: Locator;
  readonly freeDeliveryMessage: Locator;
  readonly orderThanksMessage: Locator;
  readonly keepShoppingButton: Locator;



  constructor(private page: Page) {
    this.rows = page.locator('div.it:visible');
    this.removeButtons = page.locator('button.rm:visible');
    this.discountInput = page.getByRole('textbox', { name: 'Discount code' });
    this.applyButton = page.getByRole('button', { name: 'Apply' });
    this.total = page.locator('div.tot:visible');
    this.placeOrderButton = page.locator('button.go:visible');
    this.freeDeliveryMessage = page.locator('div.df').locator('div').nth(0);
    this.orderThanksMessage = page.locator('button.go:visible');
    this.keepShoppingButton = page.getByRole('button', { name: 'Keep shopping' });
  }

  row(name: string): Locator {
    return this.rows.filter({ hasText: name });
  }

  quantity(name: string): Locator {
    return this.row(name).locator('span').first();
  }

  async addOne(name: string) {
    await this.row(name).getByRole('button', { name: 'Add one' }).click();
  }

  async applyDiscount(code: string) {
    await this.discountInput.fill(code);
    await this.applyButton.click();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}