import { expect, test } from "@playwright/test";

const faultCookie = "playwright-catalog-fault";
const search = "/vakansii?occupation=frontend&format=remote";

test.beforeEach(async ({ context, baseURL }) => {
  await context.route("**/*", (route) => (
    new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort()
  ));
});

test.describe("streaming and error boundary", () => {
  test.use({ javaScriptEnabled: true });

  test("catalog loading gives way to fixture results", async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: faultCookie, value: "delay", url: baseURL! }]);

    const response = await page.goto(search, { waitUntil: "commit" });
    expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    const loading = page.getByRole("status").filter({ hasText: "Загружаем вакансии…" });
    await expect(loading).toBeVisible();
    await expect(page.getByRole("link", { name: "Фронтенд-разработчик" })).toBeVisible();
    await expect(loading).toHaveCount(0);
  });

  test("app error boundary retries the same filtered catalog after a server rendering error", async ({
    page, context, baseURL,
  }) => {
    await context.addCookies([{ name: faultCookie, value: "render", url: baseURL! }]);

    await page.goto(search);
    await expect(page.getByRole("heading", { name: "Не удалось загрузить страницу" })).toBeVisible();
    await context.clearCookies({ name: faultCookie });
    await page.getByRole("button", { name: "Повторить" }).click();

    await expect(page).toHaveURL(new URL(search, baseURL).href);
    await expect(page.getByRole("link", { name: "Фронтенд-разработчик" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Не удалось загрузить страницу" })).toHaveCount(0);
  });
});

test("fixture read failure renders an alert and retry preserves filters without JavaScript", async ({
  page, context, baseURL,
}) => {
  await context.addCookies([{ name: faultCookie, value: "unavailable", url: baseURL! }]);

  const response = await page.goto(search);
  expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  const alert = page.getByRole("alert").filter({ hasText: "Не удалось загрузить вакансии." });
  const retry = alert.getByRole("link", { name: "Повторить запрос" });
  await expect(retry).toHaveAttribute("href", search);
  await expect(retry).toBeVisible();
  await expect(page.getByRole("link", { name: "Фронтенд-разработчик" })).toHaveCount(0);

  await context.clearCookies({ name: faultCookie });
  await retry.click();
  await expect(page).toHaveURL(new URL(search, baseURL).href);
  await expect(page.getByRole("link", { name: "Фронтенд-разработчик" })).toBeVisible();
  await expect(alert).toHaveCount(0);
});
