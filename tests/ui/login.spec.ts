import { test, expect } from '../../fixtures'

declare const process: { env: Record<string, string | undefined> };


test.describe('Login', () => {
    test('costomer can log in with valid creadentilas', async ({ page, loginPage, accountPage }) => {
        await loginPage.goto();
        await loginPage.login(process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!);

        await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
        await expect(accountPage.title).toHaveText('My account');
    });

    test('shows an error for a wrong password', async ({ loginPage }) => {
        await loginPage.goto();
        await loginPage.login(process.env.TEST_USER_EMAIL!, 'wrong-password');

        await expect(loginPage.error).toBeVisible();

    });
});