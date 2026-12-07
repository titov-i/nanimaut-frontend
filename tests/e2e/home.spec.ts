import { expect, test } from "@playwright/test";

for (const width of [320, 1280]) {
  test(`the fixture home renders without JavaScript at ${width}px`, async ({ page, baseURL }) => {
    const externalRequests: string[] = [];
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin === baseURL) return route.continue();

      externalRequests.push(url.href);
      return route.abort();
    });
    await page.setViewportSize({ width, height: 800 });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    await expect(page.locator("html")).toHaveAttribute("lang", "ru");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");

    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);

    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText("Примеры вакансий");
    await expect(main.getByText("Демонстрационные данные. Все вакансии вымышлены.")).toBeVisible();
    await expect(main.getByRole("heading", { name: "Фронтенд-разработчик", level: 2 })).toBeVisible();
    await expect(main.getByText("Не указана")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect(externalRequests).toEqual([]);
  });
}

test("the fixture build has no sitemap", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(404);
});
