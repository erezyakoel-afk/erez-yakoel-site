import { defineConfig, devices } from "@playwright/test";

// Quick checks against the real site. Kept apart from playwright.config.ts, so CI on PRs never runs them.
const baseURL = process.env.LIVE_URL;
if (!baseURL) {
  throw new Error("Set LIVE_URL to the address to check, e.g. https://...");
}

export default defineConfig({
  testDir: "tests/live",
  fullyParallel: true,
  forbidOnly: true,
  // No Playwright retry: it is immediate. The workflow waits a minute and runs everything again.
  retries: 0,
  expect: { timeout: 10_000 },
  reporter: "list",
  use: { baseURL },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
