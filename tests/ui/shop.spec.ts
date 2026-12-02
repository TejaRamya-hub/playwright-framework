import { test, expect } from '../../fixtures';


const PRODUCT_A = 'Broccoli crowns';
const PRODUCT_B = 'Honeycrisp apples';


test.describe('Shop page', () => {
  test('product grid shows the product', async ({ loggedInShop }) => {
  
    await expect(loggedInShop.productCard(PRODUCT_A)).toBeVisible();
  });

 test('add product to cart', { tag: '@smoke' }, async ({ loggedInShop }) => {
  await loggedInShop.addToCart(PRODUCT_A);
  await expect(loggedInShop.quantity(PRODUCT_A)).toHaveText('1');
});

  test('increase quantity', async ({ loggedInShop }) => {
   
    await loggedInShop.addToCart(PRODUCT_A);
    await loggedInShop.addOne(PRODUCT_A);
    await expect(loggedInShop.quantity(PRODUCT_A)).toHaveText('2');
  });

  test('decrease quantity', async ({ loggedInShop }) => {
   
    await loggedInShop.addToCart(PRODUCT_A);
    await loggedInShop.addOne(PRODUCT_A);
    await loggedInShop.removeOne(PRODUCT_A);
    await expect(loggedInShop.quantity(PRODUCT_A)).toHaveText('1');
  });

  test('cart button appears after adding a product', async ({ loggedInShop }) => {
   
    await loggedInShop.addToCart(PRODUCT_B);
    await expect(loggedInShop.openCartButton).toBeVisible();
  });

  test('sign out returns to the login page', async ({ loggedInShop, loginPage }) => {
  await loggedInShop.signOutButton.click();
  await expect(loginPage.signIn).toBeVisible();
});
});