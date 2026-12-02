import { test, expect } from '../../fixtures';
import { PRODUCT_A } from '../../test-data/products';



test.describe('Cart page', () => {
  test('cart lists both products', async ({ loggedInCart }) => {
    await expect(loggedInCart.rows).toHaveCount(2);
    await expect(loggedInCart.removeButtons).toHaveCount(2);
  });

  test('increase quantity in cart', async ({ loggedInCart }) => {
    await loggedInCart.addOne(PRODUCT_A);
    await expect(loggedInCart.quantity(PRODUCT_A)).toHaveText('2');
  });

  test('free delivery message is shown', async ({ loggedInCart }) => {
    await expect(loggedInCart.freeDeliveryMessage).toBeVisible();
  });

  test('discount code lowers the total', async ({ loggedInCart }) => {
    const before = await loggedInCart.total.innerText();
    await loggedInCart.applyDiscount('FRESH10');
    await expect(loggedInCart.total).not.toHaveText(before);
  });

  test('place order shows a thank-you message', { tag: '@smoke' }, async ({ loggedInCart }) => {
    await loggedInCart.placeOrder();
    await expect(loggedInCart.orderThanksMessage).toBeVisible();
  });

  test('keep shopping returns to the shop', async ({ loggedInCart, shopPage }) => {
    await loggedInCart.placeOrder();
    await loggedInCart.keepShoppingButton.click();
    await expect(shopPage.productCard(PRODUCT_A)).toBeVisible();
  });
});