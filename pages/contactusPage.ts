import { Page, Locator } from '@playwright/test';

export class ContactUsPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly uploadFileInput: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.locator('[data-qa="subject"]');
    this.messageInput = page.locator('[data-qa="message"]');
    this.uploadFileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.successAlert = page.locator('.status.alert.alert-success');
  }

  async goto() {
    await this.page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
  }

  async submitContactForm(name: string, email: string, subject: string, message: string, filePath: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
    
    // Upload file from local disk
    await this.uploadFileInput.setInputFiles(filePath);

    // Handle the browser's native confirmation dialog ('Press OK to proceed!') before clicking submit
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });

    await this.submitButton.click();
  }
}
