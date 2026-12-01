import { test, expect } from '../fixtures/baseTest';
import { ProductsPage } from '../pages/productsPage';
import { CartPage } from '../pages/cartPage';

test.describe('Shopping Cart Management Tests', () => {
  test('should add multiple products to cart and verify item count', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.goto();

    // Add first product and continue shopping
    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickContinueShopping();

    // Add second product and navigate to cart
    await productsPage.addProductToCartByIndex(1);
    await productsPage.clickViewCart();

    // Verify both distinct products appear in the cart table
    await expect(cartPage.cartItems).toHaveCount(2);
  });

  test('should remove all items from cart and display empty cart message', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.goto();

    // Add two products to the cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickContinueShopping();
    await productsPage.addProductToCartByIndex(1);
    await productsPage.clickViewCart();

    await expect(cartPage.cartItems).toHaveCount(2);

    // Clear all items using our reusable POM method
    await cartPage.clearCart();

    // Verify cart is completely empty
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
