import { LoginPage } from "../pages/LoginPage";
import { AccountPage } from "../pages/AccountPage";
import { test as base, expect } from "@playwright/test";

type Fixtures = {
    loginPage: LoginPage;
    accountPage: AccountPage;
};

export const test = base.extend<Fixtures>({
    loginPage: async ({ page }, use) => {

        await use(new LoginPage(page));
    },
    accountPage: async ({ page }, use) => {

        await use(new AccountPage(page));
    },
});

export { expect } from "@playwright/test";