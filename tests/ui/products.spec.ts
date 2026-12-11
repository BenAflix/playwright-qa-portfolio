
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('Products functionality', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('products page displays products', async ({ page }) => {
    const products = new ProductsPage(page);

    await expect(products.productCount()).toHaveCount(6);
  });

  test('products can be sorted by price low to high', async ({ page }) => {
    const products = new ProductsPage(page);

    await products.sortBy('lohi');

    const prices = await products.productPrices();
    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    expect(numericPrices).toEqual(
      [...numericPrices].sort((a, b) => a - b)
    );
  });

  test('products can be sorted by name A to Z', async ({ page }) => {
    const products = new ProductsPage(page);

    await products.sortBy('az');

    const names = await products.productNames();

    expect(names).toEqual([...names].sort());
  });

});
