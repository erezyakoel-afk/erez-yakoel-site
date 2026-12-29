import { defineConfig, devices } from "@playwright/test";

// Not Astro's default port, so the tests never run against a dev server.
const port = 4322;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  // A forgotten test.only would silently skip the other tests. To run one test, use -g "name".
  forbidOnly: true,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    // Recorded for every test, but kept only when a test fails.
    trace: "retain-on-failure",
    video: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Tests the built site, and always builds it first so the tests never see an old build.
  webServer: {
    command: `npm run build && npm run preview -- --port ${port} --ignore-lock`,
    url: `${baseURL}/he/`,
    reuseExistingServer: false,
    // Hidden by default, but astro check prints its errors here.
    stdout: "pipe",
    timeout: 120_000,
  },
});
