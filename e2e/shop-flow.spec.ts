import { test, expect } from "@playwright/test";

test("catalog can be searched by name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Продукти" })).toBeVisible();

  await page.getByLabel("Търсене").fill("раница");
  await expect(page.getByText("Urban Commuter раница")).toBeVisible();
  await expect(page.getByText("AirSound ANC слушалки")).toHaveCount(0);
});

test("language switcher translates the UI", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Продукти" })).toBeVisible();

  await page.getByLabel("Language").selectOption("en");
  await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
  await expect(page.getByLabel("Search")).toBeVisible();

  await page.getByLabel("Language").selectOption("bg");
  await expect(page.getByRole("heading", { name: "Продукти" })).toBeVisible();
});

test("full purchase flow from catalog to order confirmation", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Търсене").fill("Urban Commuter");
  await page.getByRole("button", { name: "Добави" }).click();

  await expect(page.getByRole("link", { name: /количка, 1 артикула/i })).toBeVisible();

  await page.getByRole("link", { name: /количка, 1 артикула/i }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByText("Общо: $89")).toBeVisible();

  await page.getByRole("button", { name: /към плащане/i }).click();
  await expect(page).toHaveURL(/\/checkout$/);

  await page.getByLabel("Три имена").fill("Иван Иванов");
  await page.getByLabel("Имейл").fill("ivan@example.com");
  await page.getByLabel("Адрес").fill("ул. Тестова 1");
  await page.getByLabel("Град").fill("Варна");
  await page.getByLabel("Пощенски код").fill("9000");
  await page.getByLabel("Номер на карта").fill("4111 1111 1111 1111");
  await page.getByRole("button", { name: /завърши поръчката/i }).click();

  await expect(page).toHaveURL(/\/order-confirmation$/);
  await expect(page.getByText("Благодарим за поръчката!")).toBeVisible();
  await expect(page.getByText(/MS-\d+/)).toBeVisible();

  await page.goto("/cart");
  await expect(page.getByText("Количката е празна")).toBeVisible();
});
