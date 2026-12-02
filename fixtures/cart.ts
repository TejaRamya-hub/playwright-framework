import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ShopPage } from '../pages/ShopPage';
import { CartPage } from '../pages/CartPage';
import { PRODUCT_A, PRODUCT_B } from '../test-data/products';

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

  // registered, logged in, ready to shop
  loggedInShop: async ({ loginPage, shopPage }, use) => {
    await loginPage.register(process.env.SHOP_NAME!, process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
    await loginPage.login(process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
    await use(shopPage);
  },

  // logged in, two products added, cart open
  loggedInCart: async ({ loggedInShop, cartPage }, use) => {
    await loggedInShop.addToCart(PRODUCT_A);
    await loggedInShop.addToCart(PRODUCT_B);
    await loggedInShop.openCart();
    await use(cartPage);
  },
});

export { expect } from '@playwright/test';