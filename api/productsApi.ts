import { APIRequestContext, APIResponse } from '@playwright/test';

export class ProductsApi {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // Retrieve the full catalog of products
  async getAllProducts(): Promise<APIResponse> {
    return await this.request.get('/api/productsList');
  }

  // Search for products via POST request
  async searchProduct(searchTerm: string): Promise<APIResponse> {
    return await this.request.post('/api/searchProduct', {
      form: {
        search_product: searchTerm,
      },
    });
  }

  // Negative test helper: send search request without the required parameter
  async searchProductWithoutParam(): Promise<APIResponse> {
    return await this.request.post('/api/searchProduct');
  }
}
