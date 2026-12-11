
import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async removeBackpack() {
    await this.page
      .locator('[data-test="remove-sauce-labs-backpack"]')
      .click();
  }

  async checkout() {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  backpack() {
    return this.page.getByText('Sauce Labs Backpack', { exact: true });
  }
}
