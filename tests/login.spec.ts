import { test, expect } from '../fixtures/baseTest';
import { LoginPage } from '../pages/loginPage';
import { UserApi } from '../api/userApi';
import { generateRandomUser } from '../utils/dataGenerator';

test.describe('Authentication Tests', () => {
  test('should display an error message when logging in with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Navigate to the login page and attempt to log in with wrong details
    await loginPage.goto();
    await loginPage.login('invalid_user_999@test.com', 'WrongPass123');

    // Verify that the error message appears with the exact expected text
    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(loginPage.loginErrorMessage).toHaveText('Your email or password is incorrect!');
  });

  test('should logout successfully after logging in', async ({ page, request }) => {
    const userApi = new UserApi(request);
    const loginPage = new LoginPage(page);
    const user = generateRandomUser();

    await userApi.createUser(user);

    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await expect(page.locator(`text=Logged in as ${user.name}`)).toBeVisible();

    await loginPage.logout();
    await expect(page).toHaveURL(/.*\/(login|logout)/);
    await expect(loginPage.loginButton).toBeVisible();

    await userApi.deleteUser(user.email, user.password);
  });

  test('should display error message when signing up with an existing email', async ({ page, request }) => {
    const userApi = new UserApi(request);
    const loginPage = new LoginPage(page);
    const user = generateRandomUser();

    await userApi.createUser(user);

    await loginPage.goto();
    await loginPage.startSignup(user.name, user.email);

    await expect(loginPage.signupErrorMessage).toBeVisible();
    await expect(loginPage.signupErrorMessage).toHaveText('Email Address already exist!');

    await userApi.deleteUser(user.email, user.password);
  });
});
