import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "node",
    // Several suites launch real Git and Node processes. Parallel Windows
    // workers can outlive the default 5s deadline and lock fixture directories.
    ...(process.platform === "win32" ? { maxWorkers: 3, testTimeout: 20_000 } : {}),
    include: ["tests/**/*.test.ts"],
  },
});
