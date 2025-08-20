import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';

test.describe('SauceDemo Checkout Flow', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.inventory_list')).toBeVisible();
    await page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
    await cartPage.goto();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('@priority1 @smoke should complete checkout with valid information', async ({ page }) => {
    await checkoutPage.fillYourInformation('John', 'Doe', '12345');
    await expect(page).toHaveURL(/checkout-step-two/);
    await checkoutPage.finishCheckout();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('should show error if information is missing', async ({ page }) => {
    await checkoutPage.fillYourInformation('', 'Doe', '12345');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Error: First Name is required');
  });
});
