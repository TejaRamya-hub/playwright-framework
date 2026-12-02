import { test, expect } from '../../fixtures';
import { PRODUCT_A, PRODUCT_B } from '../../test-data/products';

test('cart opens with seeded items', async ({ loggedInShop, cartPage, page }) => {
  
  const cartKey = `gf-cart:${process.env.SHOP_EMAIL}`;


  const cartData = JSON.stringify({ "1": 1, "6": 1 });

  
  await page.evaluate(
    ([key, value]) => localStorage.setItem(key, value),
    [cartKey, cartData]
  );

  
  await page.reload();

  await loggedInShop.openCart();

  await expect(cartPage.rows).toHaveCount(2);
  await expect(cartPage.quantity(PRODUCT_A)).toHaveText('1');
  await expect(cartPage.quantity(PRODUCT_B)).toHaveText('1');
});