import { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.click('.shopping_cart_link');
    await this.page.waitForURL('**/cart.html');
  }

  async getCartItemsCount() {
    return this.page.locator('.cart_item').count();
  }

  async removeItem(itemTestId: string) {
    const button = this.page.locator(`button[data-test="remove-${itemTestId}"]`);
    if (await button.count() > 0) {
      await button.click();
    }
  }

  async checkout() {
    await this.page.click('[data-test="checkout"]');
  }
}
