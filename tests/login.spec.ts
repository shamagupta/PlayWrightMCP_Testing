import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
test.describe('SauceDemo Auth Flow', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test('@priority1 @smoke should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('@priority1 should logout successfully', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.logout();
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('should show error for invalid username', async ({ page }) => {
    await loginPage.login('invalid_user', 'secret_sauce');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
  });

  test('should show error for invalid password', async ({ page }) => {
    await loginPage.login('standard_user', 'wrong_password');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
  });


  test('should show error for locked out user', async ({ page }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out.');
  });

  test('should login as problem user and inventory page should be visible', async ({ page }) => {
    await loginPage.login('problem_user', 'secret_sauce');
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('should login as performance glitch user and inventory page should be visible', async ({ page }) => {
    await loginPage.login('performance_glitch_user', 'secret_sauce');
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('should clear error message when error close button is clicked', async ({ page }) => {
    await loginPage.login('', '');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await page.click('.error-button');
    await expect(page.locator('[data-test="error"]')).not.toBeVisible();
  });
});

