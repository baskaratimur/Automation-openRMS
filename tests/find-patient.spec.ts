import { PatientPage } from "../src/pages/patient";
import { test } from "@playwright/test";

test.describe("Scenario Find Patient", () => {
  let patientPage: PatientPage;
  test.use({ storageState: "output/user.json" });

  test.beforeEach(async ({ page }) => {
    // already login by storage state in playwright.config.ts
    patientPage = new PatientPage(page);
    await patientPage.navigateToMenuFindPatient();
  });

  test("Search patient with valid name", async ({ page }) => {
    await patientPage.searchPatientByName("dicky adi pratama");
  });

  test("Search patient with valid id", async ({ page }) => {
    await patientPage.searchPatientById("100HXG");
  });

  test("Search patient with invalid data", async ({ page }) => {
    await patientPage.searchPatientByInvalidName();
  });
});
