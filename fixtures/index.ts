import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ShopPage } from '../pages/ShopPage';
import { CartPage } from '../pages/CartPage';
import { PRODUCT_A, PRODUCT_B } from '../test-data/products';      // in fixtures/index.ts


type Fixtures = {
  loginPage: LoginPage;
  shopPage: ShopPage;
  cartPage: CartPage;
  loggedInShop: ShopPage;
  loggedInCart: CartPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  shopPage: async ({ page }, use) => {
    await use(new ShopPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  // already logged in, ready to shop
  loggedInShop: async ({ page, shopPage }, use) => {
    await page.goto('/');
    await use(shopPage);
   
  },

    loggedInCart: async ({ loggedInShop, cartPage }, use) => {
    await loggedInShop.addToCart(PRODUCT_A);
    await loggedInShop.addToCart(PRODUCT_B);
    await loggedInShop.openCart();
    await use(cartPage);
  },
});

export { expect } from '@playwright/test';