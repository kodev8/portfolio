import { expect, gotoHome, test } from "./fixtures";

test.describe("hero", () => {
  test("says the site's owner is open to work", async ({ page }) => {
    await gotoHome(page);
    await expect(page.locator("#about")).toContainText(
      "Open to software engineering roles"
    );
  });

  test("opens the Noways case study", async ({ page }) => {
    await gotoHome(page);
    await page.getByRole("link", { name: "See what I built at Noways" }).click();
    await expect(
      page.getByRole("dialog", { name: "Noways: Cloud Digital Twin" })
    ).toBeVisible();
  });
});
