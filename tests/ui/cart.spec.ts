
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Shopping cart functionality', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('user can add a product to the cart', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.addBackpackToCart();

    await expect(cart.cartBadge()).toHaveText('1');
  });

  test('user can remove a product from the cart', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.addBackpackToCart();
    await cart.removeBackpack();

    await expect(cart.cartBadge()).toHaveCount(0);
  });

  test('cart displays added product', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await products.addBackpackToCart();
    await cart.open();

    await expect(page).toHaveURL(/cart.html/);
    await expect(cart.backpack()).toBeVisible();
  });

});
