import { test, expect } from '../fixtures/baseTest';
import { ProductsPage } from '../pages/productsPage';
import { ProductDetailsPage } from '../pages/productDetailsPage';

test.describe('Products Catalog, Filtering & Reviews', () => {
  test('should filter products by Women -> Dress category', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.goto();
    await productsPage.selectWomenDressCategory();

    await expect(productsPage.categoryTitleHeading).toHaveText('Women - Dress Products');
  });

  test('should filter products by Polo brand', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.goto();
    await productsPage.selectPoloBrand();

    await expect(productsPage.brandTitleHeading).toHaveText('Brand - Polo Products');
  });

  test('should submit a product review successfully', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await productsPage.goto();
    await productsPage.viewFirstProduct();

    await productDetailsPage.submitReview(
      'Israel Israeli',
      'israel.review@example.com',
      'Great quality product, fits perfectly!'
    );

    await expect(productDetailsPage.reviewSuccessAlert).toBeVisible();
    await expect(productDetailsPage.reviewSuccessAlert).toHaveText('Thank you for your review.');
  });
});
