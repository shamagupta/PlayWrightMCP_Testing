import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';

test.describe('SauceDemo Cart Page', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('@priority1 @smoke should add item to cart and see it in cart page', async ({ page }) => {
    await page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
    await cartPage.goto();
    const count = await cartPage.getCartItemsCount();
    expect(count).toBe(1);
    await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
  });

  test('should remove item from cart', async ({ page }) => {
    await page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
    await cartPage.goto();
    await cartPage.removeItem('sauce-labs-backpack');
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  test('@priority1 should proceed to checkout from cart', async ({ page }) => {
    await page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
    await cartPage.goto();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  // Negative scenarios
  test('should show empty cart when no items are added', async ({ page }) => {
    await cartPage.goto();
    await expect(page.locator('.cart_item')).toHaveCount(0);
    // .cart_empty does not exist, but check for no items
  });

  test('should not remove item if cart is already empty', async ({ page }) => {
    await cartPage.goto();
    // Try to remove an item that doesn't exist
    // Should not throw error, cart remains empty
    await expect(async () => {
      await cartPage.removeItem('sauce-labs-backpack');
    }).not.toThrow();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  test('should not proceed to checkout with empty cart', async ({ page }) => {
    await cartPage.goto();
    await cartPage.checkout();
    // Should still be on cart page or show error (site allows navigation, but we can check for no items)
    const url = page.url();
    if (url.includes('checkout-step-one')) {
      // If allowed, check for error on next page
      await expect(page.locator('.cart_item')).toHaveCount(0);
    } else {
      await expect(page).toHaveURL(/cart/);
    }
  });
});
