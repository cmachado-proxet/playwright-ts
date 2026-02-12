import { expect, test } from "@playwright/test";
// import chromium from "@sparticuz/chromium";
// import { chromium as playwright } from "playwright-core";

test("should go to Facebook link", async ({ page, context }) => {
  // const browser = await playwright.launch({
  //   args: chromium.args,
  //   executablePath: await chromium.executablePath(),
  // });

  // const context = await browser.newContext();
  // const page = await context.newPage();

  await page.goto("https://www.proxet.com/contact-us");

  const newPagePromise = context.waitForEvent("page");

  await page
    .locator('.social-btns a[aria-label="Follow us on Facebook"]')
    .click();

  const newPage = await newPagePromise;

  await newPage.waitForURL("https://www.facebook.com/Proxet");

  await expect(newPage).toHaveTitle(/Proxet/);
});

test("should submit the form", async ({ page }) => {
  // const browser = await playwright.launch({
  //   args: chromium.args,
  //   executablePath: await chromium.executablePath(),
  // });

  // const context = await browser.newContext();
  // const page = await context.newPage();

  await page.goto("https://www.proxet.com/contact-us");

  await page.locator('input[name="firstname"]').click();
  await page.locator('input[name="firstname"]').fill("John");
  await page.locator('input[name="lastname"]').click();
  await page.locator('input[name="lastname"]').fill("Doe");
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill("john@test.com");
  await page.locator('input[name="phone"]').click();
  await page.locator('input[name="phone"]').fill("987654321987654321987");

  await page.locator('input[type="submit"]').click();

  const element = page.locator(".submitted-message");

  await expect(element).toHaveText("Thanks for submitting the form.");
});
