import { defineConfig } from "@playwright/test";

const prefix = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
const baseURL = `http://127.0.0.1:4817${prefix}/`;
export default defineConfig({
  testDir: "./e2e",
  workers: 2,
  fullyParallel: true,
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL || undefined,
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "node e2e/serve.mjs",
    url: baseURL,
    timeout: 10000,
  },
});
