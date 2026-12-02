import { test, expect } from '@playwright/test';
import { ProductsApi } from '../api/productsApi';

test.describe('Products REST API Tests', () => {
  test('should return a valid list of products with expected schema', async ({ request }) => {
    const productsApi = new ProductsApi(request);

    const response = await productsApi.getAllProducts();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    // Validate schema of the first product object
    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('category');
  });

  test('should search products via API and return matching items', async ({ request }) => {
    const productsApi = new ProductsApi(request);

    const response = await productsApi.searchProduct('Top');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('should return 400 error code when search_product parameter is missing', async ({ request }) => {
    const productsApi = new ProductsApi(request);

    const response = await productsApi.searchProductWithoutParam();
    const body = await response.json();

    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
  });
});
