import { test, expect } from "@playwright/test";

test.describe("Ecommerce login journey", () => {
  test("homepage loads successfully", async ({ page }) => {
    await page.goto("https://www.moncures.co.uk");

    await expect(page).toHaveTitle(/Moncures/i);
  });

  test("can navigate to account or sign in area", async ({ page }) => {
    await page.goto("https://www.moncures.co.uk");

    await page
      .getByRole("link", { name: /account|log in|login|sign in|dashboard/i })
      .first()
      .click();

    await expect(page).toHaveURL(/account|login|sign-in|dashboard/i);
  });
});
