import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Each row in the cart table represents a product
    this.cartItems = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a.check_out');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }

  // Remove the first item in the cart by clicking its 'X' delete button
  async removeFirstItem() {
    const deleteBtn = this.page.locator('.cart_quantity_delete').first();
    await deleteBtn.click();
  }

  // Remove all items from the cart until it is completely empty
  async clearCart() {
    while ((await this.cartItems.count()) > 0) {
      const currentCount = await this.cartItems.count();
      await this.removeFirstItem();
      // Wait for the item row to be removed from the DOM before checking the count again
      await this.cartItems.nth(currentCount - 1).waitFor({ state: 'detached' });
    }
  }
}
