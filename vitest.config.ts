import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node", // or "jsdom" if required by tests
    setupFiles: ["./tests/setup.ts"],
  },
});
