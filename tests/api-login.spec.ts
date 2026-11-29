import { test, expect } from '../fixtures/baseTest';
import { LoginPage } from '../pages/loginPage';
import { UserApi } from '../api/userApi';
import { generateRandomUser } from '../utils/dataGenerator';

test.describe('API + UI Hybrid Tests', () => {
  test('should create user via API, login via UI, and delete user via API', async ({ page, request }) => {
    const userApi = new UserApi(request);
    const loginPage = new LoginPage(page);
    const user = generateRandomUser();

    // Step 1: Create a new user directly via API (fast setup)
    const createResponse = await userApi.createUser(user);
    expect(createResponse.status()).toBe(200);
    const createBody = await createResponse.json();
    expect(createBody.responseCode).toBe(201);

    // Step 2: Log in through the UI using the newly created user
    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await expect(page.locator(`text=Logged in as ${user.name}`)).toBeVisible();

    // Step 3: Clean up by deleting the user via API (teardown)
    const deleteResponse = await userApi.deleteUser(user.email, user.password);
    expect(deleteResponse.status()).toBe(200);
    const deleteBody = await deleteResponse.json();
    expect(deleteBody.responseCode).toBe(200);
  });
});
