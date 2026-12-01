import path from 'path';
import { test, expect } from '../fixtures/baseTest';
import { ContactUsPage } from '../pages/contactusPage';

test.describe('Contact Us Form Tests', () => {
  test('should submit contact form with file attachment successfully', async ({ page }) => {
    const contactUsPage = new ContactUsPage(page);
    const filePath = path.resolve(__dirname, '../utils/sample.txt');

    await contactUsPage.goto();
    await contactUsPage.submitContactForm(
      'Israel Israeli',
      'israel.test@example.com',
      'Order Inquiry',
      'Testing contact us form with automated file upload.',
      filePath
    );

    await expect(contactUsPage.successAlert).toBeVisible();
    await expect(contactUsPage.successAlert).toHaveText(
      'Success! Your details have been submitted successfully.'
    );
  });
});
