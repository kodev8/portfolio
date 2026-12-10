import { expect, gotoHome, navigateTo, test } from "./fixtures";

test.describe("experience", () => {
  test("shows the first job's timeline on arrival", async ({ page }) => {
    await gotoHome(page);
    await navigateTo(page, "#experience");
    await expect(page.locator("#experience")).toBeInViewport();

    // Not only drawn, but drawn from the job's own icon downwards.
    await expect
      .poll(() =>
        page.evaluate(() => {
          const line = document.querySelector("#experience .gradient-line")!;
          const { top, height } = line.getBoundingClientRect();
          const jobTop = line.parentElement!.getBoundingClientRect().top;
          return height > 100 && Math.abs(top - jobTop) < 2;
        })
      )
      .toBe(true);
  });
});
