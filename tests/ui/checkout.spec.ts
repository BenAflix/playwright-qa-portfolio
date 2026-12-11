
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('Checkout functionality', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);

    await products.addBackpackToCart();
    await cart.open();
    await cart.checkout();

    await expect(page).toHaveURL(/checkout-step-one.html/);
  });

  test('user can complete an order successfully', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillInformation('Alex', 'Tester', '1000');
    await checkout.continue();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await expect(
      page.getByText('Sauce Labs Backpack', { exact: true })
    ).toBeVisible();

    await checkout.finish();

    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(
      page.getByText('Thank you for your order!')
    ).toBeVisible();
  });

  test('checkout requires a first name', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillInformation('', 'Tester', '1000');
    await checkout.continue();

    await expect(checkout.errorMessage())
      .toContainText('First Name is required');
  });

  test('user can cancel checkout and return to cart', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.cancel();

    await expect(page).toHaveURL(/cart.html/);

    await expect(
      page.getByText('Sauce Labs Backpack', { exact: true })
    ).toBeVisible();
  });

});
