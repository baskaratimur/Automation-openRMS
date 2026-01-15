import { Locator, Page, expect } from "@playwright/test";
import { table, time } from "node:console";

export class PatientPage {
  readonly page: Page;
  readonly searchbox: Locator;
  readonly tablerows: Locator;
  readonly menuFindPatient: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchbox = page.getByRole("textbox", {
      name: "Search by ID or Name",
    });
    this.tablerows = page.locator("//tr[@class='odd'][1]");
    this.menuFindPatient = page.getByRole("link", {
      name: " Find Patient Record",
    });
  }

  async navigateToMenuFindPatient() {
    await this.page.goto("");
    await this.page.waitForLoadState("domcontentloaded");
    await this.menuFindPatient.click();
    await expect(this.page).toHaveURL(/\/findPatient/);
  }

  async searchPatientByName(query: string) {
    await this.searchbox.waitFor({ state: "visible" });
    await this.searchbox.fill(query);
    await expect(this.page.getByRole("cell", { name: query })).toContainText(
      query
    );
    for (let i = 1; i < 6; i++) {
      const cell = this.tablerows.locator(`xpath=./td[${i}]`);
      await expect(cell).not.toBeEmpty();
    }
  }

  async searchPatientById(query: string) {
    await this.searchbox.waitFor({ state: "visible" });
    await this.searchbox.fill(query);
    await expect(this.page.getByRole("cell", { name: query })).toContainText(
      query
    );
    for (let i = 1; i < 6; i++) {
      const cell = this.tablerows.locator(`xpath=./td[${i}]`);
      await expect(cell).not.toBeEmpty();
    }
  }

  async searchPatientByInvalidName() {
    const searchBox = this.searchbox;
    await searchBox.fill("invalidname");
    await this.page.press("body", "Enter");
    await expect(
      this.page.getByRole("cell", { name: "No matching records found" })
    ).toBeVisible();
  }
}
