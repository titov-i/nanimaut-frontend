import { defineConfig } from "@playwright/test";

const faultCatalogURL = "http://127.0.0.1:3101";
const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    browserName: "chromium",
    javaScriptEnabled: false,
  },
  projects: [
    { name: "production", testIgnore: "catalog-faults.spec.ts" },
    { name: "catalog-faults", testMatch: "catalog-faults.spec.ts", use: { baseURL: faultCatalogURL } },
  ],
  webServer: [
    {
      command: "corepack pnpm start --port 3100",
      url: baseURL,
      reuseExistingServer: false,
    },
    {
      command: "node tests/support/start-fault-catalog.mjs",
      url: `${faultCatalogURL}/kompanii`,
      timeout: 120_000,
      gracefulShutdown: { signal: "SIGTERM", timeout: 5_000 },
      reuseExistingServer: false,
    },
  ],
});
