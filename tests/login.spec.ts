import { LoginPage } from "../src/pages/login";
import { test } from "@playwright/test";

test.describe("Scenario Login", () => {
  let loginPage: LoginPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test("Login with valid credentials", async ({ page }) => {
    await loginPage.login("admin", "Admin123");
  });
});
