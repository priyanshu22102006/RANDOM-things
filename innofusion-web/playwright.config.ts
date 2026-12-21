import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 2,
  fullyParallel: true,
  timeout: 45000,
  use: {
    baseURL: "http://127.0.0.1:3212",
    channel: "chrome",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3212",
    url: "http://127.0.0.1:3212",
    reuseExistingServer: false,
  },
});
