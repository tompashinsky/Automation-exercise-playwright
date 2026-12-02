import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly categoryTitleHeading: Locator;
  readonly brandTitleHeading: Locator;
  readonly productTitles: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.locator('h2:has-text("Searched Products")');
    this.categoryTitleHeading = page.locator('.features_items h2.title');
    this.brandTitleHeading = page.locator('h2:has-text("Brand Products")');
    this.productTitles = page.locator('.productinfo p');
    this.continueShoppingButton = page.locator('button:has-text("Continue Shopping")');
    this.viewCartLink = page.locator('.modal-body a[href="/view_cart"]');
  }

  async goto() {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
  }

  // Search for a product by name
  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  // Add a product to cart by its index (0 = first product, 1 = second product, etc.)
  async addProductToCartByIndex(index: number) {
    const addBtn = this.page.locator('.productinfo a.add-to-cart').nth(index);
    await addBtn.click();
  }

  // Keep the original method name so existing tests continue working seamlessly
  async addFirstProductToCart() {
    await this.addProductToCartByIndex(0);
  }

  async clickContinueShopping() {
    await this.continueShoppingButton.click();
  }

  // View the cart after adding a product
  async clickViewCart() {
    await this.viewCartLink.click();
  }

  // Filter products by Category -> Women -> Dress
  async selectWomenDressCategory() {
    await this.page.locator('a[href="#Women"]').click();
    await this.page.locator('#Women a:has-text("Dress")').click();
  }

  // Filter products by Brand -> Polo
  async selectPoloBrand() {
    await this.page.locator('a[href="/brand_products/Polo"]').click();
  }

  // Open the details page of the first product
  async viewFirstProduct() {
    await this.page.locator('a[href="/product_details/1"]').click();
  }
}
