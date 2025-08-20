import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';

test.describe('SauceDemo End-to-End Checkout Flow', () => {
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
  });

  test('@priority1 @smoke should complete full purchase flow', async ({ page }) => {
    // Login
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.inventory_list')).toBeVisible();
    // Add two products to cart
    await page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('button[data-test="add-to-cart-sauce-labs-bike-light"]');
    // Go to cart and verify items
    await cartPage.goto();
    await expect(page.locator('.cart_item')).toHaveCount(2);
    // Proceed to checkout
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one/);
    // Fill checkout info
    await checkoutPage.fillYourInformation('Jane', 'Smith', '54321');
    await expect(page).toHaveURL(/checkout-step-two/);
    // Finish checkout
    await checkoutPage.finishCheckout();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });
});
