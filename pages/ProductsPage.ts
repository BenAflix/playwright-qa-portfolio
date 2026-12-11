
import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async addBackpackToCart() {
    await this.page
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.page
      .locator('[data-test="product-sort-container"]')
      .selectOption(value);
  }

  productCount() {
    return this.page.locator('.inventory_item');
  }

  productNames() {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  productPrices() {
    return this.page.locator('.inventory_item_price').allTextContents();
  }
}
