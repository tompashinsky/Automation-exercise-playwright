import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly reviewNameInput: Locator;
  readonly reviewEmailInput: Locator;
  readonly reviewTextInput: Locator;
  readonly submitReviewButton: Locator;
  readonly reviewSuccessAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.reviewNameInput = page.locator('#name');
    this.reviewEmailInput = page.locator('#email');
    this.reviewTextInput = page.locator('#review');
    this.submitReviewButton = page.locator('#button-review');
    this.reviewSuccessAlert = page.locator('#review-section .alert-success span');
  }

  async submitReview(name: string, email: string, review: string) {
    await this.reviewNameInput.fill(name);
    await this.reviewEmailInput.fill(email);
    await this.reviewTextInput.fill(review);
    await this.submitReviewButton.click();
  }
}
