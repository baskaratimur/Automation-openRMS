import { Page, expect, Locator } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly departmentSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator("#username");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.getByRole("button", { name: "Log In" });
    this.errorMessage = page.locator("#error-message");
    this.departmentSelect = page.getByText("Isolation Ward");
  }

  async navigate() {
    await this.page.goto("");
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.page).toHaveURL(/\/login/);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.departmentSelect.click();
    await this.loginButton.click();
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.page).toHaveURL(/\/home/);
    await this.page.context().storageState({ path: "output/user.json" });
  }
}
