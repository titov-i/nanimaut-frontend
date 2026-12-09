import { expect, test } from "@playwright/test";

test.beforeEach(async ({ context, baseURL }) => {
  await context.route("**/*", (route) => (
    new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort()
  ));
});

for (const width of [320, 1280]) {
  test(`server-rendered search fits ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page).toHaveURL(/\/vakansii$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ru");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Поиск вакансий");
    await expect(page.getByText("Демонстрационные данные.", { exact: false })).toBeVisible();
    await expect(page.getByRole("link", { name: "Фронтенд-разработчик" })).toBeVisible();
    await expect(page.getByText("Не указана").first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("keyboard submits URL-backed filters, resets them, and shows an empty state", async ({ page }) => {
  await page.goto("/vakansii");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "К содержанию" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const query = page.getByRole("searchbox", { name: "Название вакансии" });
  await expect(query).toBeFocused();
  await page.keyboard.type("missing");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toContainText("Вакансии не найдены");
  await page.getByRole("link", { name: "Сбросить" }).click();
  await expect(query).toHaveValue("");
  await page.getByLabel("Профессия").selectOption("backend");
  await page.getByLabel("Формат работы").selectOption("remote");
  await page.getByRole("button", { name: "Найти" }).click();
  await expect(page).toHaveURL(/occupation=backend&format=remote/);
  await expect(page.getByRole("link", { name: "Разработчик платформы" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Бэкенд-разработчик" })).toHaveCount(0);
  await expect(page.getByLabel("Формат работы")).toHaveValue("remote");
});

test("pagination and employer, occupation and vacancy links work without JavaScript", async ({ page }) => {
  await page.goto("/vakansii");
  await page.getByRole("link", { name: "Далее" }).click();
  await expect(page).toHaveURL(/page=2$/);
  await expect(page.getByText("Страница 2 из 2")).toBeVisible();
  await page.getByRole("link", { name: "Разработчик интерфейсов" }).click();
  await expect(page.getByText("Актуальность не подтверждена")).toBeVisible();
  await expect(page.getByText("Не указан", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Оригинал вакансии/ })).toHaveCount(0);
  await page.getByRole("link", { name: "Лаборатория «Черновик»" }).click();
  await page.getByRole("link", { name: "Инженер данных" }).click();
  await expect(page.getByText("Вакансия закрыта")).toBeVisible();
  await expect(page.getByRole("link", { name: /Оригинал вакансии/ })).toHaveCount(0);
  await page.getByRole("link", { name: "Бэкенд-разработка" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Бэкенд-разработка");
  await expect(page.getByRole("link", { name: "Инженер данных" })).toHaveCount(0);
  await page.getByRole("link", { name: "Бэкенд-разработчик" }).click();
  await expect(page.getByText("Дата неизвестна")).toBeVisible();
  await expect(page.locator("time")).toHaveAttribute("datetime", "2026-11-30");
  await expect(page.getByRole("link", { name: /Оригинал вакансии/ })).toHaveAttribute(
    "href", "https://primer.example.invalid/jobs/backend",
  );
  await page.getByRole("link", { name: "Работодатели", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Работодатели");
  await expect(page.getByRole("link", { name: "Студия «Макет»" })).toBeVisible();
});

test("fixture routes and missing records are non-indexable", async ({ page, request }) => {
  for (const path of ["/vakansii?q=дизайнер", "/vakansii/backend", "/kompanii",
    "/kompanii/primer", "/vakansiya/fixture-001-frontend", "/vakansiya/missing",
    "/vakansii/missing", "/kompanii/missing", "/missing"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(path.endsWith("missing") ? 404 : 200);
    expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    if (path.endsWith("missing")) {
      await expect(page.getByRole("heading", { level: 1 }), path).toHaveText("Страница не найдена");
    }
  }
  expect((await request.get("/sitemap.xml")).status()).toBe(404);
});
