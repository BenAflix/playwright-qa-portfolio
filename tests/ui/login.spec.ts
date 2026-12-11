
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login functionality', () => {

  test('successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
    await expect(
      page.getByText('Products', { exact: true })
    ).toBeVisible();
  });

  test('login fails with invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.errorMessage()).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('login fails with empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(loginPage.errorMessage()).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

});
