import { expect, rawTest as test } from "./fixtures";

/**
 * The rest of the suite stubs `HTMLMediaElement.play()` so the writer intro can
 * get past it. That stub is a workaround for headless Chromium, but it also
 * conceals a real failure mode, so this file reproduces it instead.
 *
 * WriterIntro plays a click per typed character. It once awaited each one, so a
 * promise that never settled stopped the sequence and left the whole site at
 * opacity-0 forever. These pin that sound can fail any way it likes.
 */
test.describe("intro resilience", () => {
  test("reveals the page even when audio playback never settles", async ({ page }) => {
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = function play() {
        return new Promise<void>(() => {});
      };
    });

    await page.goto("/");

    await expect(page.locator("main")).toHaveClass(/opacity-100/, { timeout: 20_000 });
  });

  test("reveals the page when audio playback is rejected", async ({ page }) => {
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = function play() {
        return Promise.reject(new DOMException("NotAllowedError"));
      };
    });

    await page.goto("/");

    await expect(page.locator("main")).toHaveClass(/opacity-100/, { timeout: 30_000 });
  });

  test("reveals the page when the audio file itself 404s", async ({ page }) => {
    await page.route("**/sounds/**", (route) => route.fulfill({ status: 404 }));

    await page.goto("/");

    await expect(page.locator("main")).toHaveClass(/opacity-100/, { timeout: 30_000 });
  });
});
